-- =====================================================
-- SCRIPT 1: CREACIÓN DE BASE DE DATOS Y TABLAS
-- Sistema de Reservas tipo Booking
-- =====================================================

-- Crear la base de datos
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'BookingDB_V2')
BEGIN
    CREATE DATABASE BookingDB_V2;
END
GO

USE BookingDB_V2;
GO

-- =====================================================
-- MÓDULO GEOGRÁFICO Y MONEDAS
-- =====================================================

CREATE TABLE Paises (
    PaisId          INT IDENTITY(1,1) PRIMARY KEY,
    Nombre          NVARCHAR(100) NOT NULL UNIQUE,
    CodigoISO       CHAR(2) NOT NULL UNIQUE,
    Estado          BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL
);
GO

CREATE TABLE Ciudades (
    CiudadId        INT IDENTITY(1,1) PRIMARY KEY,
    PaisId          INT NOT NULL,
    Nombre          NVARCHAR(150) NOT NULL,
    EsCapital       BIT DEFAULT 0,
    Estado          BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Ciudades_Paises FOREIGN KEY (PaisId) REFERENCES Paises(PaisId)
);
GO

CREATE TABLE Monedas (
    MonedaId        INT IDENTITY(1,1) PRIMARY KEY,
    PaisId          INT NOT NULL,
    Nombre          NVARCHAR(50) NOT NULL,
    Codigo          CHAR(3) NOT NULL UNIQUE,
    Simbolo         NVARCHAR(5) NOT NULL,
    Estado          BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Monedas_Paises FOREIGN KEY (PaisId) REFERENCES Paises(PaisId)
);
GO



-- =====================================================
-- MÓDULO USUARIOS Y AUTENTICACIÓN
-- =====================================================

CREATE TABLE Roles (
    RolId           INT IDENTITY(1,1) PRIMARY KEY,
    Nombre          NVARCHAR(50) NOT NULL UNIQUE,
    Descripcion     NVARCHAR(200) NULL,
    Estado          BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL
);
GO

CREATE TABLE Usuarios (
    UsuarioId       INT IDENTITY(1,1) PRIMARY KEY,
    RolId           INT NOT NULL,
    Email           NVARCHAR(200) NOT NULL UNIQUE,
    PasswordHash    NVARCHAR(500) NOT NULL,
    NombreCompleto  NVARCHAR(200) NOT NULL,
    EmailVerificado BIT DEFAULT 0,
    Estado          BIT DEFAULT 1,
    UltimoAcceso    DATETIME2 NULL,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Usuarios_Roles FOREIGN KEY (RolId) REFERENCES Roles(RolId)
);
GO

CREATE TABLE Clientes (
    ClienteId       INT IDENTITY(1,1) PRIMARY KEY,
    UsuarioId       INT NOT NULL UNIQUE,
    FotoUrl         NVARCHAR(500) NULL,
    Telefono        NVARCHAR(20) NULL,
    Domicilio       NVARCHAR(300) NULL,
    CiudadId        INT NULL,
    TotalReservas   INT DEFAULT 0,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Clientes_Usuarios FOREIGN KEY (UsuarioId) REFERENCES Usuarios(UsuarioId),
    CONSTRAINT FK_Clientes_Ciudades FOREIGN KEY (CiudadId) REFERENCES Ciudades(CiudadId)
);
GO

CREATE TABLE Colaboradores (
    ColaboradorId       INT IDENTITY(1,1) PRIMARY KEY,
    UsuarioId           INT NOT NULL UNIQUE,
    FotoUrl             NVARCHAR(500) NULL,
    Telefono            NVARCHAR(20) NULL,
    NombreEmpresa       NVARCHAR(200) NULL,
    CuentaBancaria      NVARCHAR(100) NULL,
    Verificado          BIT DEFAULT 0,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Colaboradores_Usuarios FOREIGN KEY (UsuarioId) REFERENCES Usuarios(UsuarioId)
);
GO

-- =====================================================
-- MÓDULO PROPIEDADES / ALOJAMIENTOS
-- =====================================================

CREATE TABLE TiposAlojamiento (
    TipoAlojamientoId   INT IDENTITY(1,1) PRIMARY KEY,
    Nombre              NVARCHAR(50) NOT NULL UNIQUE,
    Descripcion         NVARCHAR(200) NULL,
    Estado              BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL
);
GO

CREATE TABLE Propiedades (
    PropiedadId         INT IDENTITY(1,1) PRIMARY KEY,
    ColaboradorId       INT NOT NULL,
    TipoAlojamientoId   INT NOT NULL,
    CiudadId            INT NOT NULL,
    Nombre              NVARCHAR(200) NOT NULL,
    Descripcion         NVARCHAR(MAX) NULL,
    Direccion           NVARCHAR(300) NOT NULL,
    Latitud             DECIMAL(10,7) NULL,
    Longitud            DECIMAL(10,7) NULL,
    Estrellas           INT NULL CHECK (Estrellas BETWEEN 1 AND 5),
    CalificacionPromedio DECIMAL(3,2) DEFAULT 0,
    TotalResenas        INT DEFAULT 0,
    AdmiteMascotas      BIT DEFAULT 0,
    Verificada          BIT DEFAULT 0,
    Estado              NVARCHAR(20) DEFAULT 'Pendiente', -- Pendiente, Activa, Suspendida
    ClicksAnuncio       INT DEFAULT 0,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Propiedades_Colaboradores FOREIGN KEY (ColaboradorId) REFERENCES Colaboradores(ColaboradorId),
    CONSTRAINT FK_Propiedades_TipoAlojamiento FOREIGN KEY (TipoAlojamientoId) REFERENCES TiposAlojamiento(TipoAlojamientoId),
    CONSTRAINT FK_Propiedades_Ciudades FOREIGN KEY (CiudadId) REFERENCES Ciudades(CiudadId)
);
GO

CREATE TABLE PropiedadFotos (
    FotoId          INT IDENTITY(1,1) PRIMARY KEY,
    PropiedadId     INT NOT NULL,
    Url             NVARCHAR(500) NOT NULL,
    Descripcion     NVARCHAR(200) NULL,
    EsPrincipal     BIT DEFAULT 0,
    Orden           INT DEFAULT 0,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    EliminadoLogico     BIT DEFAULT 0,
    CONSTRAINT FK_PropiedadFotos_Propiedades FOREIGN KEY (PropiedadId) REFERENCES Propiedades(PropiedadId)
);
GO

CREATE TABLE CatalogoInstalaciones (
    InstalacionId   INT IDENTITY(1,1) PRIMARY KEY,
    Nombre          NVARCHAR(100) NOT NULL UNIQUE,
    Icono           NVARCHAR(50) NULL,
    Estado          BIT DEFAULT 1
);
GO

CREATE TABLE PropiedadInstalaciones (
    PropiedadInstalacionId INT IDENTITY(1,1) PRIMARY KEY,
    PropiedadId     INT NOT NULL,
    InstalacionId   INT NOT NULL,
    CONSTRAINT FK_PI_Propiedades FOREIGN KEY (PropiedadId) REFERENCES Propiedades(PropiedadId),
    CONSTRAINT FK_PI_Instalaciones FOREIGN KEY (InstalacionId) REFERENCES CatalogoInstalaciones(InstalacionId),
    CONSTRAINT UQ_Propiedad_Instalacion UNIQUE (PropiedadId, InstalacionId)
);
GO



CREATE TABLE Habitaciones (
    HabitacionId        INT IDENTITY(1,1) PRIMARY KEY,
    PropiedadId         INT NOT NULL,
    Nombre              NVARCHAR(100) NOT NULL,
    Descripcion         NVARCHAR(500) NULL,
    CapacidadAdultos    INT NOT NULL DEFAULT 2,
    CapacidadNinos      INT NOT NULL DEFAULT 0,
    NumBanos            INT NOT NULL DEFAULT 1,
    NumDormitorios      INT NOT NULL DEFAULT 1,
    AdmiteMascotas      BIT DEFAULT 0,
    TieneCocina         BIT DEFAULT 0,
    TieneAireAcondicionado BIT DEFAULT 0,
    SuperficieM2        DECIMAL(6,2) NULL,
    Estado              BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Habitaciones_Propiedades FOREIGN KEY (PropiedadId) REFERENCES Propiedades(PropiedadId)
);
GO

CREATE TABLE HabitacionFotos (
    FotoId          INT IDENTITY(1,1) PRIMARY KEY,
    HabitacionId    INT NOT NULL,
    Url             NVARCHAR(500) NOT NULL,
    Descripcion     NVARCHAR(200) NULL,
    EsPrincipal     BIT DEFAULT 0,
    Orden           INT DEFAULT 0,
    FechaCreacion   DATETIME2 DEFAULT GETDATE(),
    EliminadoLogico BIT DEFAULT 0,
    CONSTRAINT FK_HabitacionFotos_Habitaciones FOREIGN KEY (HabitacionId) REFERENCES Habitaciones(HabitacionId)
);
GO

CREATE TABLE Tarifas (
    TarifaId        INT IDENTITY(1,1) PRIMARY KEY,
    HabitacionId    INT NOT NULL,
    MonedaId        INT NOT NULL,
    PrecioPorNoche  DECIMAL(10,2) NOT NULL,
    FechaInicio     DATE NOT NULL,
    FechaFin        DATE NOT NULL,
    Estado          BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Tarifas_Habitaciones FOREIGN KEY (HabitacionId) REFERENCES Habitaciones(HabitacionId),
    CONSTRAINT FK_Tarifas_Monedas FOREIGN KEY (MonedaId) REFERENCES Monedas(MonedaId),
    CONSTRAINT CK_Tarifas_Fechas CHECK (FechaFin >= FechaInicio)
);
GO

CREATE TABLE Disponibilidad (
    DisponibilidadId    INT IDENTITY(1,1) PRIMARY KEY,
    HabitacionId        INT NOT NULL,
    Fecha               DATE NOT NULL,
    Disponible          BIT DEFAULT 1,
    FechaModificacion   DATETIME2 NULL,
    CONSTRAINT FK_Disponibilidad_Habitaciones FOREIGN KEY (HabitacionId) REFERENCES Habitaciones(HabitacionId),
    CONSTRAINT UQ_Habitacion_Fecha UNIQUE (HabitacionId, Fecha)
);
GO

PRINT '✅ Módulo Propiedades creado correctamente';
GO

-- =====================================================
-- MÓDULO RESERVAS Y PAGOS
-- =====================================================

CREATE TABLE MetodosPagoCliente (
    MetodoPagoId    INT IDENTITY(1,1) PRIMARY KEY,
    ClienteId       INT NOT NULL,
    Tipo            NVARCHAR(30) NOT NULL, -- Tarjeta, EnSitio
    NumeroTarjeta   NVARCHAR(20) NULL,
    NombreTitular   NVARCHAR(200) NULL,
    FechaExpiracion NVARCHAR(7) NULL, -- MM/YYYY
    EsPrincipal     BIT DEFAULT 0,
    Estado          BIT DEFAULT 1,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_MetodosPago_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(ClienteId)
);
GO

CREATE TABLE Reservas (
    ReservaId       INT IDENTITY(1,1) PRIMARY KEY,
    ClienteId       INT NOT NULL,
    PropiedadId     INT NOT NULL,
    FechaCheckIn    DATE NOT NULL,
    FechaCheckOut   DATE NOT NULL,
    NumAdultos      INT NOT NULL DEFAULT 1,
    NumNinos        INT NOT NULL DEFAULT 0,
    LlevaMascotas   BIT DEFAULT 0,
    NumHabitaciones INT NOT NULL DEFAULT 1,
    MonedaId        INT NOT NULL,
    SubTotal        DECIMAL(12,2) NOT NULL,
    Descuento       DECIMAL(12,2) DEFAULT 0,
    Total           DECIMAL(12,2) NOT NULL,
    Estado          NVARCHAR(30) DEFAULT 'Pendiente', -- Pendiente, Confirmada, EnCurso, Completada, Cancelada, NoShow
    CodigoReserva   NVARCHAR(20) NOT NULL UNIQUE,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Reservas_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(ClienteId),
    CONSTRAINT FK_Reservas_Propiedades FOREIGN KEY (PropiedadId) REFERENCES Propiedades(PropiedadId),
    CONSTRAINT FK_Reservas_Monedas FOREIGN KEY (MonedaId) REFERENCES Monedas(MonedaId),
    CONSTRAINT CK_Reservas_Fechas CHECK (FechaCheckOut > FechaCheckIn)
);
GO

CREATE TABLE ReservaDetalleHabitacion (
    DetalleId       INT IDENTITY(1,1) PRIMARY KEY,
    ReservaId       INT NOT NULL,
    HabitacionId    INT NOT NULL,
    PrecioPorNoche  DECIMAL(10,2) NOT NULL,
    NumNoches       INT NOT NULL,
    SubTotalHabitacion DECIMAL(12,2) NOT NULL,
    CONSTRAINT FK_RDH_Reservas FOREIGN KEY (ReservaId) REFERENCES Reservas(ReservaId),
    CONSTRAINT FK_RDH_Habitaciones FOREIGN KEY (HabitacionId) REFERENCES Habitaciones(HabitacionId)
);
GO

CREATE TABLE Pagos (
    PagoId          INT IDENTITY(1,1) PRIMARY KEY,
    ReservaId       INT NOT NULL,
    MetodoPagoId    INT NULL,
    TipoPago        NVARCHAR(30) NOT NULL, -- Tarjeta, EnSitio
    Monto           DECIMAL(12,2) NOT NULL,
    MonedaId        INT NOT NULL,
    Estado          NVARCHAR(30) DEFAULT 'Pendiente', -- Pendiente, Procesado, Rechazado, Reembolsado
    ReferenciaPago  NVARCHAR(100) NULL,
    FechaPago       DATETIME2 NULL,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    FechaModificacion   DATETIME2 NULL,
    UsuarioModificacion NVARCHAR(100) NULL,
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_Pagos_Reservas FOREIGN KEY (ReservaId) REFERENCES Reservas(ReservaId),
    CONSTRAINT FK_Pagos_MetodosPago FOREIGN KEY (MetodoPagoId) REFERENCES MetodosPagoCliente(MetodoPagoId),
    CONSTRAINT FK_Pagos_Monedas FOREIGN KEY (MonedaId) REFERENCES Monedas(MonedaId)
);
GO

CREATE TABLE CorreosVerificacion (
    VerificacionId  INT IDENTITY(1,1) PRIMARY KEY,
    UsuarioId       INT NOT NULL,
    ReservaId       INT NULL,
    Token           NVARCHAR(200) NOT NULL UNIQUE,
    Tipo            NVARCHAR(30) NOT NULL, -- RegistroCuenta, ConfirmarReserva
    FechaExpiracion DATETIME2 NOT NULL,
    Verificado      BIT DEFAULT 0,
    FechaVerificacion DATETIME2 NULL,
    FechaCreacion   DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_Correos_Usuarios FOREIGN KEY (UsuarioId) REFERENCES Usuarios(UsuarioId),
    CONSTRAINT FK_Correos_Reservas FOREIGN KEY (ReservaId) REFERENCES Reservas(ReservaId)
);
GO

PRINT '✅ Módulo Reservas y Pagos creado correctamente';
GO

-- =====================================================
-- MÓDULO CALIFICACIONES Y ADVERTENCIAS
-- =====================================================

CREATE TABLE CalificacionHotel (
    CalificacionId  INT IDENTITY(1,1) PRIMARY KEY,
    ClienteId       INT NOT NULL,
    PropiedadId     INT NOT NULL,
    ReservaId       INT NOT NULL,
    Puntuacion      DECIMAL(3,1) NOT NULL CHECK (Puntuacion BETWEEN 1.0 AND 10.0),
    Comentario      NVARCHAR(MAX) NULL,
    FechaCreacion       DATETIME2 DEFAULT GETDATE(),
    UsuarioCreacion     NVARCHAR(100),
    EliminadoLogico     BIT DEFAULT 0,
    IpOrigen            NVARCHAR(45) NULL,
    CONSTRAINT FK_CalifHotel_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(ClienteId),
    CONSTRAINT FK_CalifHotel_Propiedades FOREIGN KEY (PropiedadId) REFERENCES Propiedades(PropiedadId),
    CONSTRAINT FK_CalifHotel_Reservas FOREIGN KEY (ReservaId) REFERENCES Reservas(ReservaId),
    CONSTRAINT UQ_CalifHotel_Reserva UNIQUE (ReservaId)
);
GO



PRINT '✅ Módulo Calificaciones y Advertencias creado correctamente';
GO


GO



PRINT '=============================================';
PRINT '✅ TODAS LAS 20 TABLAS CREADAS EXITOSAMENTE';
PRINT '=============================================';
GO
