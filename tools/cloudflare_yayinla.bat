@echo off
rem Labirent: Cloudflare aktaricisini (online/cf_worker.js) ve Pages sitesini (docs/) yayinlar.
rem Kullanim: bu dosyaya cift tikla. Ilk seferde tarayicida Cloudflare izin sayfasi acilir: "Allow" ile onayla.
rem wrangler gecici klasore temiz kurulur (npx onbellegi bozuk olabiliyor). Sonuc: tools\cloudflare_yayinla_sonuc.txt
chcp 65001 >nul
set "WR=%TEMP%\kl-wrangler"
set "W=%WR%\node_modules\.bin\wrangler.cmd"
cd /d "%~dp0.." || goto :son
set "LOG=%~dp0cloudflare_yayinla_sonuc.txt"
echo === BASLA %date% %time% > "%LOG%"
echo GitHub ile esitleniyor...
rem Elle kopyalanmis betik pull'u durdurmasin: once GitHub'daki ayni betik yerine konur
git fetch origin main >> "%LOG%" 2>&1
git checkout origin/main -- tools/cloudflare_yayinla.bat >> "%LOG%" 2>&1
git pull --ff-only origin main >> "%LOG%" 2>&1 || (echo Uyari: git pull yapilamadi, yereldeki surum yayinlanacak. & echo === GIT_PULL_UYARI >> "%LOG%")
git log --oneline -1 >> "%LOG%" 2>&1
if not exist "%W%" (echo wrangler kuruluyor... & call npm install --prefix "%WR%" wrangler@4 --no-audit --no-fund >> "%LOG%" 2>&1)
:giris
call "%W%" whoami 2>nul | find /i "You are logged in" >nul
if not errorlevel 1 goto :girildi
echo.
echo Tarayicida Cloudflare izin sayfasi acilacak: hesabina gir ve "Allow" ile onayla.
call "%W%" login
call "%W%" whoami 2>nul | find /i "You are logged in" >nul
if not errorlevel 1 goto :girildi
echo.
echo Giris onaylanmadi ya da sure doldu. Tekrar denemek icin bir tusa bas (kapatmak icin pencereyi kapat).
pause >nul
goto :giris
:girildi
call "%W%" whoami >> "%LOG%" 2>&1
echo Aktarici yayinlaniyor...
pushd online
call "%W%" deploy >> "%LOG%" 2>&1 && (echo Aktarici: TAMAM & echo === WORKER_OK >> "%LOG%") || (echo Aktarici: HATA, ayrinti %LOG% & echo === WORKER_HATA >> "%LOG%")
popd
echo Pages sitesi yayinlaniyor...
call "%W%" pages deploy docs --project-name labirent --branch main --commit-dirty=true >> "%LOG%" 2>&1 && (echo Pages: TAMAM & echo === PAGES_OK >> "%LOG%") || (echo Pages: HATA, ayrinti %LOG% & echo === PAGES_HATA >> "%LOG%")
echo === BITTI %date% %time% >> "%LOG%"
:son
echo.
pause
