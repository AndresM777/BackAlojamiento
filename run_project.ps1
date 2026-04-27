# Script para levantar el Backend y el Frontend

Write-Host "Iniciando despliegue local..." -ForegroundColor Cyan

# Variables de ruta
$backendPath = ".\Microservicio.Clientes.Api"
$frontendPath = ".\frontend-reservas"

# 1. Levantar el Backend (API en .NET)
Write-Host "Iniciando el Backend (.NET API)..." -ForegroundColor Green
Start-Process -FilePath "dotnet" -ArgumentList "run --project $backendPath" -NoNewWindow -PassThru

# Esperamos unos segundos para asegurar que la API levanta
Start-Sleep -Seconds 5

# 2. Levantar el Frontend (React + Vite)
Write-Host "Iniciando el Frontend (React + Vite)..." -ForegroundColor Green
Set-Location -Path $frontendPath

# Si node_modules no existe, instalamos dependencias
if (!(Test-Path "node_modules")) {
    Write-Host "Instalando dependencias de npm (esto puede tardar unos minutos)..." -ForegroundColor Yellow
    npm install
}

npm run dev
