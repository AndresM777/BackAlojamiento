# Script para generar la estructura del Microservicio de Alojamientos
$basePath = "C:\Users\Caro\Videos\Alojamientos"

Write-Host "Creando directorio base en $basePath..." -ForegroundColor Cyan
if (!(Test-Path $basePath)) {
    New-Item -ItemType Directory -Path $basePath | Out-Null
}
Set-Location $basePath

Write-Host "Creando Solución..." -ForegroundColor Green
dotnet new sln -n Alojamientos

Write-Host "Creando Proyecto API..." -ForegroundColor Green
dotnet new webapi -n Microservicio.Alojamientos.Api -f net10.0
dotnet sln add Microservicio.Alojamientos.Api/Microservicio.Alojamientos.Api.csproj

Write-Host "Creando Proyecto Business (Lógica)..." -ForegroundColor Green
dotnet new classlib -n Microservicio.Alojamientos.Business -f net10.0
dotnet sln add Microservicio.Alojamientos.Business/Microservicio.Alojamientos.Business.csproj

Write-Host "Creando Proyecto DataManagement (Repositorios)..." -ForegroundColor Green
dotnet new classlib -n Microservicio.Alojamientos.DataManagement -f net10.0
dotnet sln add Microservicio.Alojamientos.DataManagement/Microservicio.Alojamientos.DataManagement.csproj

Write-Host "Creando Proyecto DataAccess (Entity Framework)..." -ForegroundColor Green
dotnet new classlib -n Microservicio.Alojamientos.DataAccess -f net10.0
dotnet sln add Microservicio.Alojamientos.DataAccess/Microservicio.Alojamientos.DataAccess.csproj

Write-Host "Agregando referencias entre proyectos..." -ForegroundColor Yellow
# API -> Business, DataManagement, DataAccess
dotnet add Microservicio.Alojamientos.Api/Microservicio.Alojamientos.Api.csproj reference Microservicio.Alojamientos.Business/Microservicio.Alojamientos.Business.csproj
dotnet add Microservicio.Alojamientos.Api/Microservicio.Alojamientos.Api.csproj reference Microservicio.Alojamientos.DataManagement/Microservicio.Alojamientos.DataManagement.csproj
dotnet add Microservicio.Alojamientos.Api/Microservicio.Alojamientos.Api.csproj reference Microservicio.Alojamientos.DataAccess/Microservicio.Alojamientos.DataAccess.csproj

# Business -> DataManagement
dotnet add Microservicio.Alojamientos.Business/Microservicio.Alojamientos.Business.csproj reference Microservicio.Alojamientos.DataManagement/Microservicio.Alojamientos.DataManagement.csproj

# DataManagement -> DataAccess
dotnet add Microservicio.Alojamientos.DataManagement/Microservicio.Alojamientos.DataManagement.csproj reference Microservicio.Alojamientos.DataAccess/Microservicio.Alojamientos.DataAccess.csproj

Write-Host "Instalando paquetes NuGet necesarios (Entity Framework, SQL Server, etc)..." -ForegroundColor Yellow
dotnet add Microservicio.Alojamientos.DataAccess/Microservicio.Alojamientos.DataAccess.csproj package Microsoft.EntityFrameworkCore.SqlServer -v 8.0.0
dotnet add Microservicio.Alojamientos.Api/Microservicio.Alojamientos.Api.csproj package Microsoft.EntityFrameworkCore.Design -v 8.0.0
dotnet add Microservicio.Alojamientos.Api/Microservicio.Alojamientos.Api.csproj package Microsoft.AspNetCore.Authentication.JwtBearer -v 8.0.0

Write-Host "¡Estructura generada exitosamente en $basePath!" -ForegroundColor Green
Write-Host "Tu estructura base para las tablas de Propiedades, Habitaciones, etc., está lista." -ForegroundColor Cyan
