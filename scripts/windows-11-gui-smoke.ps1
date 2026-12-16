$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

function Assert-LastExitCode([string]$Message) {
    if ($LASTEXITCODE -ne 0) { throw $Message }
}

$build = [Environment]::OSVersion.Version.Build
if ([Environment]::OSVersion.Platform -ne [PlatformID]::Win32NT -or $build -lt 22000) {
    throw "This smoke test must run in an interactive Windows 11 session (build 22000 or newer). Detected build: $build"
}

$node = node --version
Assert-LastExitCode "Node.js is not available."
if ($node -notmatch '^v(2[2-9]|[3-9]\d)\.') {
    throw "Node.js 22 or newer is required. Detected: $node"
}

$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$runtime = Join-Path $env:TEMP ("gemini-chan-win11-smoke-" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Force -Path $runtime | Out-Null
$previousDataDir = $env:GEMINI_CHAN_DATA_DIR
$env:GEMINI_CHAN_DATA_DIR = $runtime

Add-Type -TypeDefinition @"
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

public static class WindowProbe {
    public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);
    [DllImport("user32.dll")] public static extern bool EnumWindows(EnumWindowsProc callback, IntPtr extra);
    [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
    [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint processId);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowText(IntPtr hWnd, StringBuilder text, int count);

    public static string[] VisibleWindowsForProcess(int expectedPid) {
        var found = new List<string>();
        EnumWindows(delegate(IntPtr hWnd, IntPtr extra) {
            uint pid;
            GetWindowThreadProcessId(hWnd, out pid);
            if (pid == (uint)expectedPid && IsWindowVisible(hWnd)) {
                var title = new StringBuilder(512);
                GetWindowText(hWnd, title, title.Capacity);
                found.Add(title.ToString());
            }
            return true;
        }, IntPtr.Zero);
        return found.ToArray();
    }
}
"@

$started = $false
try {
    Push-Location $root
    try {
        Write-Host "[1/6] Install Electron dependencies"
        npm --prefix desktop ci
        Assert-LastExitCode "Electron dependency installation failed."

        Write-Host "[2/6] Verify Electron binary"
        npx --prefix desktop electron --version
        Assert-LastExitCode "Electron binary could not start."

        Write-Host "[3/6] Start the real desktop application"
        node scripts/start-desktop.mjs start
        Assert-LastExitCode "Desktop Pet failed to start."
        $started = $true

        Write-Host "[4/6] Wait for a visible native Windows window"
        $pidFile = Join-Path $runtime "desktop-pet.pid"
        $deadline = [DateTime]::UtcNow.AddSeconds(30)
        $instance = $null
        $visibleWindows = @()
        while ([DateTime]::UtcNow -lt $deadline) {
            if (Test-Path $pidFile) {
                try { $instance = Get-Content $pidFile -Raw | ConvertFrom-Json } catch { $instance = $null }
            }
            if ($instance -and $instance.pid) {
                $process = Get-Process -Id ([int]$instance.pid) -ErrorAction SilentlyContinue
                if (-not $process) { throw "Electron main process exited before a visible window was created." }
                $visibleWindows = [WindowProbe]::VisibleWindowsForProcess([int]$instance.pid)
                if ($visibleWindows.Count -gt 0) { break }
            }
            Start-Sleep -Milliseconds 500
        }
        if ($visibleWindows.Count -eq 0) {
            $logFile = Join-Path $runtime "desktop.log"
            if (Test-Path $logFile) { Get-Content $logFile | Write-Host }
            throw "No visible native Electron window was found. Run this script from the signed-in Windows 11 desktop, not a non-interactive service session."
        }
        Write-Host ("Visible Electron window(s): " + ($visibleWindows -join ", "))

        Write-Host "[5/6] Check renderer and startup logs"
        $logFile = Join-Path $runtime "desktop.log"
        if (-not (Test-Path $logFile)) { throw "Desktop startup log was not created." }
        $log = Get-Content $logFile -Raw
        if ($log -notmatch "Desktop pet started") { throw "Desktop main process did not complete initialization." }
        if ($log -match "Could not load desktop renderer|render-process-gone") {
            throw "Renderer startup/recovery error found in desktop.log."
        }

        Write-Host "[6/6] Stop and verify clean shutdown"
        node scripts/start-desktop.mjs stop
        Assert-LastExitCode "Desktop CLI failed to stop Electron."
        $started = $false
        Start-Sleep -Seconds 2
        $status = node scripts/start-desktop.mjs status --json | ConvertFrom-Json
        Assert-LastExitCode "Could not read desktop status after shutdown."
        if ($status.running) { throw "Electron is still running after the stop command." }

        Write-Host "PASS: Windows 11 native GUI startup, visible window, renderer initialization, and clean shutdown."
    }
    finally {
        Pop-Location
    }
}
finally {
    if ($started) {
        Push-Location $root
        try { node scripts/start-desktop.mjs stop | Out-Host } catch {}
        Pop-Location
    }
    $env:GEMINI_CHAN_DATA_DIR = $previousDataDir
}
