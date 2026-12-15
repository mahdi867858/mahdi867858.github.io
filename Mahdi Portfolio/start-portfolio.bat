@echo off
title Mumshad Chowdhury Mahdi - Portfolio Server
cd /d "%~dp03d-portfolio-main"

if not exist "out\index.html" (
  echo Building static portfolio first...
  call corepack pnpm build
)

node scripts/serve-out.mjs --open
pause
