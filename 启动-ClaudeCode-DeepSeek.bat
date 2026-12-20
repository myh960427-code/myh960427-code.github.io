@echo off
chcp 936 >nul
title Claude Code - DeepSeek
set "CFG=%USERPROFILE%\.claude-configs\deepseek.json"
if not exist "%CFG%" ( echo 找不到配置文件: %CFG% & pause & exit /b 1 )
echo ==================================================
echo   Claude Code  x  DeepSeek  (官方直连)
echo   模型: deepseek-flash / deepseek-v4-pro
echo   ^>^> 如果窗口标题不是 DeepSeek，说明你点错了 ^<^<
echo ==================================================
echo.
set "TARGET="
set /p TARGET=请输入项目目录，也可直接把文件夹拖进来（回车=当前目录）: 
if not defined TARGET set "TARGET=%CD%"
if not exist "%TARGET%" ( echo 目录不存在: %TARGET% & pause & exit /b 1 )
cd /d "%TARGET%"
echo 工作目录: %CD%
echo 正在启动 Claude Code ...
echo.
call claude --settings "%CFG%"
echo.
echo Claude Code 已退出。
pause