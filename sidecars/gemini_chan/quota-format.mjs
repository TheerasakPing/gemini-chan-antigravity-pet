import { t } from './i18n.mjs';

export function formatPercent(fraction) {
  return Math.round((fraction + Number.EPSILON) * 100) + '%';
}

export function formatCountdown(resetTime, now = Date.now(), language = 'en') {
  const target = Date.parse(resetTime);
  if (!Number.isFinite(target)) return null;
  const remaining = target - now;
  if (remaining <= 0) return t(language, 'Reset due');
  const minutes = Math.floor(remaining / 60_000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const units = {
    en: ['d', 'h', 'm'],
    zh: [' \u5929', ' \u5C0F\u65F6', ' \u5206\u949F'],
    ja: ['\u65E5', '\u6642\u9593', '\u5206'],
    th: [' \u0E27\u0E31\u0E19', ' \u0E0A\u0E21.', ' \u0E19\u0E32\u0E17\u0E35']
  }[language] ?? ['d', 'h', 'm'];
  const separator = language === 'ja' ? '' : ' ';
  const parts = days ? [days + units[0], hours % 24 + units[1]]
    : [...(hours ? [hours + units[1]] : []), minutes % 60 + units[2]];
  const short = {
    en: '<1m', zh: '\u4E0D\u5230 1 \u5206\u949F', ja: '1\u5206\u672A\u6E80',
    th: '\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32 1 \u0E19\u0E32\u0E17\u0E35'
  }[language] ?? '<1m';
  return t(language, 'Resets in {time}', { time: minutes ? parts.join(separator) : short });
}
