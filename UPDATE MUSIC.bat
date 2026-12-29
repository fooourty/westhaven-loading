@echo off
chcp 65001 >nul
cd /d "%~dp0music"
setlocal DisableDelayedExpansion
set count=0
>..\music.js echo var MUSIC = [
for %%f in (*.ogg) do (
  >>..\music.js echo   ["%%~nxf", "%%~nf"],
  echo   + %%~nf
  set /a count+=1 >nul
)
>>..\music.js echo ];
echo.
echo %count% songs are on the radio now.
for %%f in (*.mp3 *.wav *.m4a *.flac) do echo   ! %%~nxf cannot be played in Garry's Mod. It has to be an .ogg file.
echo.
echo Upload the music folder and music.js to your website again.
pause
