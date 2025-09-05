# 스크립트가 있는 폴더의 경로를 가져옵니다.
$scriptPath = $PSScriptRoot

# Python이 설치되어 있는지 확인합니다.
$pythonExists = Get-Command python -ErrorAction SilentlyContinue
if (-not $pythonExists) {
    Write-Host "이 스크립트를 실행하려면 Python이 필요합니다. https://www.python.org/ 에서 설치해주세요." -ForegroundColor Red
    Read-Host "엔터 키를 누르면 종료됩니다."
    exit
}

# 웹 서버를 실행할 포트 번호를 지정합니다.
$port = 8000

Write-Host "웹 서버를 시작합니다. 주소: http://localhost:$port" -ForegroundColor Green
Write-Host "서버를 중지하려면 PowerShell 창에서 Ctrl + C 를 누르세요."

# 현재 폴더를 기준으로 웹 서버를 실행합니다.
Push-Location $scriptPath
python -m http.server $port
Pop-Location