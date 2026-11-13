Stop-Process -Id 20812 -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
if (Get-Process -Id 20812 -ErrorAction SilentlyContinue) {
	Write-Host 'STILL_RUNNING'
} else {
	Write-Host 'IMPORT_STOPPED'
}
$imported = @(Select-String -Path se-import-local.log -Pattern 'imported \(').Count
$ebooks = @(Get-ChildItem .storage-se-import\ebooks -File).Count
$covers = @(Get-ChildItem .storage-se-import\booksCovers -File).Count
$images = @(Get-ChildItem .storage-se-import\imagesInBook -File -ErrorAction SilentlyContinue).Count
Write-Host "imported_lines=$imported"
Write-Host "ebooks=$ebooks"
Write-Host "covers=$covers"
Write-Host "images=$images"
