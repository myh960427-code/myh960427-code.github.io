@echo off
chcp 936 >nul
title Claude Code - FreeLLMAPI
set "CFG=%USERPROFILE%\.claude-configs\freellmapi.json"
if not exist "%CFG%" ( echo 找不到配置文件: %CFG% & pause & exit /b 1 )
echo 正在检查 FreeLLMAPI 代理 127.0.0.1:31415 ...
powershell -NoProfile -Command "if (Test-NetConnection -ComputerName 127.0.0.1 -Port 31415 -InformationLevel Quiet -WarningAction SilentlyContinue) { exit 0 } else { exit 1 }"
if errorlevel 1 ( echo & echo [警告] 31415 端口没有服务在监听，请先启动 FreeLLMAPI。 & echo & pause )
set "TARGET="
set /p TARGET=请输入项目目录，也可直接把文件夹拖进来（回车=当前目录）: 
if not defined TARGET set "TARGET=%CD%"
if not exist "%TARGET%" ( echo 目录不存在: %TARGET% & pause & exit /b 1 )
cd /d "%TARGET%"
echo 工作目录: %CD%
echo 正在启动 Claude Code（免费模型池，可能遇到 429 限流）...
echo.
call claude --settings "%CFG%"
echo.
echo Claude Code 已退出。
pause