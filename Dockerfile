# Etapa 1: Construcción (Build)
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copiar archivos de solución y proyectos para restaurar dependencias
COPY ["Clientes.sln", "./"]
COPY ["Microservicio.Clientes.Api/Microservicio.Clientes.Api.csproj", "Microservicio.Clientes.Api/"]
COPY ["Microservicio.Clientes.Business/Microservicio.Clientes.Business.csproj", "Microservicio.Clientes.Business/"]
COPY ["Microservicio.Clientes.DataManagement/Microservicio.Clientes.DataManagement.csproj", "Microservicio.Clientes.DataManagement/"]
COPY ["Microservicio.Cliente.DatAccess/Microservicio.Cliente.DatAccess.csproj", "Microservicio.Cliente.DatAccess/"]
COPY ["Microservicio.Clientes.Tests/Microservicio.Clientes.Tests.csproj", "Microservicio.Clientes.Tests/"]

RUN dotnet restore

# Copiar todo el código fuente y compilar
COPY . .
WORKDIR "/src/Microservicio.Clientes.Api"
RUN dotnet build "Microservicio.Clientes.Api.csproj" -c Release -o /app/build

# Etapa 2: Publicación (Publish)
FROM build AS publish
RUN dotnet publish "Microservicio.Clientes.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Etapa 3: Imagen Final (Runtime)
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .

# Exponer el puerto que Render usará (por defecto 80 o 8080 en contenedores modernos de .NET)
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080

ENTRYPOINT ["dotnet", "Microservicio.Clientes.Api.dll"]
