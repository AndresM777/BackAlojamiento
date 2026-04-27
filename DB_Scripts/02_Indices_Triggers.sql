-- =====================================================
-- SCRIPT 2: ÍNDICES Y TRIGGERS
-- Sistema de Reservas tipo Booking
-- Ejecutar DESPUÉS de 01_CrearBaseDatos_Tablas.sql
-- =====================================================

USE BookingDB_V2;
GO

-- =====================================================
-- ÍNDICES PARA RENDIMIENTO
-- =====================================================

-- Búsquedas de propiedades por ciudad y tipo
CREATE NONCLUSTERED INDEX IX_Propiedades_Ciudad ON Propiedades(CiudadId) WHERE EliminadoLogico = 0;
CREATE NONCLUSTERED INDEX IX_Propiedades_Tipo ON Propiedades(TipoAlojamientoId) WHERE EliminadoLogico = 0;
CREATE NONCLUSTERED INDEX IX_Propiedades_Colaborador ON Propiedades(ColaboradorId) WHERE EliminadoLogico = 0;
CREATE NONCLUSTERED INDEX IX_Propiedades_Estado ON Propiedades(Estado) WHERE EliminadoLogico = 0;

-- Búsquedas de disponibilidad
CREATE NONCLUSTERED INDEX IX_Disponibilidad_Fecha ON Disponibilidad(Fecha, Disponible);

-- Reservas por cliente y propiedad
CREATE NONCLUSTERED INDEX IX_Reservas_Cliente ON Reservas(ClienteId) WHERE EliminadoLogico = 0;
CREATE NONCLUSTERED INDEX IX_Reservas_Propiedad ON Reservas(PropiedadId) WHERE EliminadoLogico = 0;
CREATE NONCLUSTERED INDEX IX_Reservas_Estado ON Reservas(Estado) WHERE EliminadoLogico = 0;
CREATE NONCLUSTERED INDEX IX_Reservas_Fechas ON Reservas(FechaCheckIn, FechaCheckOut);

-- Usuarios por email
CREATE NONCLUSTERED INDEX IX_Usuarios_Email ON Usuarios(Email) WHERE EliminadoLogico = 0;

-- Habitaciones por propiedad
CREATE NONCLUSTERED INDEX IX_Habitaciones_Propiedad ON Habitaciones(PropiedadId) WHERE EliminadoLogico = 0;

-- Tarifas por habitación y fecha
CREATE NONCLUSTERED INDEX IX_Tarifas_Habitacion_Fecha ON Tarifas(HabitacionId, FechaInicio, FechaFin) WHERE EliminadoLogico = 0;

PRINT '✅ Índices creados correctamente';
GO

-- =====================================================
-- TRIGGERS DE LÓGICA DE NEGOCIO
-- =====================================================

-- Trigger: Al confirmar reserva, marcar disponibilidad como ocupada
CREATE OR ALTER TRIGGER trg_Disponibilidad_ReservaConfirmada
ON Reservas
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    -- Solo actuar cuando el estado cambia a 'Confirmada'
    IF EXISTS (
        SELECT 1 FROM inserted i 
        INNER JOIN deleted d ON i.ReservaId = d.ReservaId 
        WHERE i.Estado = 'Confirmada' AND d.Estado <> 'Confirmada'
    )
    BEGIN
        ;WITH FechasReserva AS (
            SELECT rdh.HabitacionId, 
                   DATEADD(DAY, n.Number, i.FechaCheckIn) AS Fecha
            FROM inserted i
            INNER JOIN deleted d ON i.ReservaId = d.ReservaId
            INNER JOIN ReservaDetalleHabitacion rdh ON rdh.ReservaId = i.ReservaId
            CROSS APPLY (
                SELECT TOP (DATEDIFF(DAY, i.FechaCheckIn, i.FechaCheckOut))
                    ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) - 1 AS Number
                FROM sys.objects a CROSS JOIN sys.objects b
            ) n
            WHERE i.Estado = 'Confirmada' AND d.Estado <> 'Confirmada'
        )
        MERGE Disponibilidad AS target
        USING FechasReserva AS source
        ON target.HabitacionId = source.HabitacionId AND target.Fecha = source.Fecha
        WHEN MATCHED THEN
            UPDATE SET Disponible = 0, FechaModificacion = GETDATE()
        WHEN NOT MATCHED THEN
            INSERT (HabitacionId, Fecha, Disponible)
            VALUES (source.HabitacionId, source.Fecha, 0);
    END
END;
GO



PRINT '✅ Índices y Triggers creados correctamente';
GO
