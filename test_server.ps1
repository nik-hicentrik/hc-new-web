$log = 'C:\Users\seo\ps_server_test.txt'
try {
    $l = New-Object System.Net.HttpListener
    $l.Prefixes.Add('http://localhost:3001/')
    $l.Start()
    Add-Content $log 'STARTED OK'
    $l.Stop()
} catch {
    Add-Content $log ("ERROR: " + $_.Exception.Message)
}
Add-Content $log 'DONE'
