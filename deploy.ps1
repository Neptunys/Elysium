cd $PSScriptRoot
git add .
git commit -m "update $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
git push
Write-Host "`nDone! Live at https://neptunys.github.io/Elysium/ in ~30 seconds." -ForegroundColor Green
