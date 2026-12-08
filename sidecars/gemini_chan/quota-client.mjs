import { execFile } from 'node:child_process';
import { accessSync, constants, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, parse } from 'node:path';
import { promisify } from 'node:util';
import { emptyQuota, parseQuota } from './quota.mjs';

const execFileAsync = promisify(execFile);

/**
 * Returns a one-way fingerprint of the account currently selected in the
 * Antigravity desktop host. Never returns or persists the email or credential
 * scope itself. An empty string means the host exposes no readable identity.
 */
export function readAntigravityAccountFingerprint({
  env = process.env, home = homedir(), platform = process.platform, appDataDir
} = {}) {
  const directory = appDataDir ?? (platform === 'darwin'
    ? join(home, 'Library', 'Application Support', 'Antigravity')
    : platform === 'win32'
      ? join(env.APPDATA || join(home, 'AppData', 'Roaming'), 'Antigravity')
      : join(env.XDG_CONFIG_HOME || join(home, '.config'), 'Antigravity'));
  let username = '';
  let credentialScope = '';
  try {
    const storage = JSON.parse(readFileSync(join(directory, 'app_storage.json'), 'utf8'));
    if (typeof storage?.['agy.onboarding.lastLoginUsername'] === 'string') {
      username = storage['agy.onboarding.lastLoginUsername'].trim().toLowerCase();
    }
  } catch {}
  try {
    credentialScope = readFileSync(join(directory, 'credential-user-scope'), 'utf8').trim();
  } catch {}
  if (!username && !credentialScope) return '';
  return createHash('sha256').update(`${username}\0${credentialScope}`).digest('hex');
}

const childEnvKeys = new Set([
  'HOME', 'USER', 'LOGNAME', 'USERPROFILE', 'USERNAME', 'HOMEDRIVE', 'HOMEPATH',
  'APPDATA', 'LOCALAPPDATA', 'SYSTEMROOT', 'WINDIR', 'PROGRAMDATA',
  'TMPDIR', 'TMP', 'TEMP',
  'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_CACHE_HOME', 'XDG_STATE_HOME', 'XDG_RUNTIME_DIR',
  'DBUS_SESSION_BUS_ADDRESS',
  'LANG', 'LANGUAGE', 'LC_ALL', 'LC_CTYPE', 'LC_COLLATE', 'LC_MESSAGES', 'LC_MONETARY',
  'LC_NUMERIC', 'LC_TIME', 'LC_ADDRESS', 'LC_IDENTIFICATION', 'LC_MEASUREMENT',
  'LC_NAME', 'LC_PAPER', 'LC_TELEPHONE', 'TZ',
  'HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'NO_PROXY',
  'http_proxy', 'https_proxy', 'all_proxy', 'no_proxy', 'SSL_CERT_FILE', 'SSL_CERT_DIR'
]);

function isAbsolutePath(path) {
  return typeof path === 'string' && isAbsolute(path) &&
    (process.platform !== 'win32' || parse(path).root.length > 1);
}

function absolutePathEntries(path, separator) {
  return (path ?? '').split(separator).map(dir => dir.trim().replace(/^"+|"+$/g, ''))
    .filter(isAbsolutePath);
}

export function resolveAgyExecutable({
  env = process.env, home = homedir(), platform = process.platform
} = {}) {
  const windows = platform === 'win32';
  const name = windows ? 'agy.exe' : 'agy';
  const pathDirs = absolutePathEntries(env.PATH ?? (windows ? env.Path : undefined), windows ? ';' : ':');
  const defaults = windows
    ? [
      isAbsolutePath(env.LOCALAPPDATA) && join(env.LOCALAPPDATA, 'agy', 'bin'),
      isAbsolutePath(home) && join(home, 'AppData', 'Local', 'agy', 'bin')
    ].filter(Boolean)
    : isAbsolutePath(home) ? [join(home, '.local', 'bin')] : [];
  const fallbacks = platform === 'darwin' ? ['/opt/homebrew/bin', '/usr/local/bin']
    : platform === 'linux' ? ['/usr/local/bin'] : [];
  for (const directory of new Set([...defaults, ...pathDirs, ...fallbacks])) {
    const candidate = join(directory, name);
    try {
      if (statSync(candidate).isFile()) {
        accessSync(candidate, platform === 'win32' ? constants.F_OK : constants.X_OK);
        return candidate;
      }
    } catch {}
  }
}

export async function fetchAgyQuota({
  executable, runFile = execFileAsync, timeoutMs = 15_000, env = process.env, home = homedir(), platform = process.platform
} = {}) {
  const command = executable ?? resolveAgyExecutable({ env, home, platform });
  if (!isAbsolutePath(command)) return emptyQuota;
  const windows = platform === 'win32';
  const separator = windows ? ';' : ':';
  const childEnv = Object.fromEntries(Object.entries(env).filter(([key]) =>
    childEnvKeys.has(windows ? key.toUpperCase() : key)));
  const pathDirs = absolutePathEntries(env.PATH ?? (windows ? env.Path : undefined), separator);
  const commandDir = dirname(command);
  if (isAbsolutePath(commandDir) && !pathDirs.includes(commandDir)) pathDirs.push(commandDir);
  childEnv.PATH = pathDirs.join(separator);
  try {
    const { stdout } = await runFile(command, ['usage', '--json'], {
      env: childEnv, timeout: timeoutMs, maxBuffer: 256 * 1024, windowsHide: true
    });
    return parseQuota(JSON.parse(stdout));
  } catch {
    return emptyQuota;
  }
}
