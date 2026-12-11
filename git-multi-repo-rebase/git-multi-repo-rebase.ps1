# PowerShell script: git-multi-repo-rebase.ps1
# Global Git Multi‑Repo Rebase & Merge Skill (corrected)

function Check-UncommittedChanges {
    param([string]$RepoPath)
    Push-Location $RepoPath
    $status = git status --porcelain
    Pop-Location
    return -not [string]::IsNullOrWhiteSpace($status)
}

function Execute-Command {
    param([string]$Cmd, [string]$WorkingDir)
    Write-Host "Executing: $Cmd in $WorkingDir"
    Push-Location $WorkingDir
    $output = Invoke-Expression $Cmd 2>&1
    $exit = $LASTEXITCODE
    Pop-Location
    if ($exit -ne 0) {
        Write-Error "Command failed (exit code $exit): $Cmd`nOutput:`n$output"
        exit $exit
    }
    return $output
}

# Repository paths (override via env vars if needed)
$NEAMBC_ROOT = $Env:NEAMBC_ROOT
if (-not $NEAMBC_ROOT) { $NEAMBC_ROOT = "C:/projects/NEAMBC" }
$NEAMB_STATIC_ROOT = $Env:NEAMB_STATIC_ROOT
if (-not $NEAMB_STATIC_ROOT) { $NEAMB_STATIC_ROOT = "C:/projects/neambc_static_web" }
$SEIUMB_STATIC_ROOT = $Env:SEIUMB_STATIC_ROOT
if (-not $SEIUMB_STATIC_ROOT) { $SEIUMB_STATIC_ROOT = "C:/projects/seiumb_static_web" }

# Abort if any repo has uncommitted changes
foreach ($repo in @($NEAMBC_ROOT, $NEAMB_STATIC_ROOT, $SEIUMB_STATIC_ROOT)) {
    if (Check-UncommittedChanges -RepoPath $repo) {
        Write-Error "Uncommitted changes detected in $repo. Please commit or stash before running the skill."
        exit 1
    }
}

# 1. NEAMBC: fetch and rebase onto development, resolve conflicts with ours
Write-Host "--- NEAMBC: Rebase onto development ---"
Execute-Command "git fetch origin development" $NEAMBC_ROOT
# Attempt rebase; if conflicts, resolve with ours and continue
try {
    Execute-Command "git rebase origin/development" $NEAMBC_ROOT
} catch {
    Write-Host "Conflicts detected in NEAMBC. Resolving with \"ours\" strategy..."
    $conflictFiles = @(
        "src/Project/Neamb/code/assets/neamb/styles/main.css",
        "src/Project/Neamb/code/assets/neamb/styles/maps/main.css.map"
    )
    foreach ($file in $conflictFiles) {
        Execute-Command "git checkout --ours $file" $NEAMBC_ROOT
    }
    Execute-Command "git add $($conflictFiles -join ' ')" $NEAMBC_ROOT
    Execute-Command "git rebase --continue" $NEAMBC_ROOT
}

# 2. neambc_static_web: fetch and rebase onto master
Write-Host "--- neambc_static_web: Rebase onto master ---"
Execute-Command "git fetch origin master" $NEAMB_STATIC_ROOT
Execute-Command "git rebase origin/master" $NEAMB_STATIC_ROOT

# 3. seiumb_static_web: fetch and rebase onto master, resolve conflicts with ours if any
Write-Host "--- seiumb_static_web: Rebase onto master ---"
Execute-Command "git fetch origin master" $SEIUMB_STATIC_ROOT
try {
    Execute-Command "git rebase origin/master" $SEIUMB_STATIC_ROOT
} catch {
    Write-Host "Conflicts detected in SEIUMB. Resolving with \"ours\" strategy..."
    # Adjust paths if they differ; attempt to resolve any conflicted files automatically
    $conflicts = git -C $SEIUMB_STATIC_ROOT diff --name-only --diff-filter=U
    foreach ($file in $conflicts) {
        Execute-Command "git checkout --ours $file" $SEIUMB_STATIC_ROOT
    }
    Execute-Command "git add ." $SEIUMB_STATIC_ROOT
    Execute-Command "git rebase --continue" $SEIUMB_STATIC_ROOT
}

# 4. neambc_static_web: merge current branch into master and return
Write-Host "--- neambc_static_web: Merge current branch into master ---"
Push-Location $NEAMB_STATIC_ROOT
$currentBranch = git rev-parse --abbrev-ref HEAD
Pop-Location
Write-Host "Current branch: $currentBranch"
Execute-Command "git checkout master" $NEAMB_STATIC_ROOT
Execute-Command "git merge --no-ff $currentBranch" $NEAMB_STATIC_ROOT
Execute-Command "git push origin master" $NEAMB_STATIC_ROOT
Execute-Command "git checkout $currentBranch" $NEAMB_STATIC_ROOT

Write-Host "All operations completed successfully."
