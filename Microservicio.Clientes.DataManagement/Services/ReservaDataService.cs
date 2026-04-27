using Microservicio.Clientes.DataManagement.Interfaces;
using Microservicio.Clientes.DataManagement.Mappers;
using Microservicio.Clientes.DataManagement.Models;

namespace Microservicio.Clientes.DataManagement.Services;

/// <summary>
/// Servicio de datos de Reservas: consulta, creación y cambio de estado.
/// </summary>
public class ReservaDataService : IReservaDataService
{
    private readonly IUnitOfWork _unitOfWork;

    public ReservaDataService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<ReservaDataModel?> ObtenerPorCodigoAsync(string codigo)
    {
        var todos = await _unitOfWork.Reservas.GetAllAsync();
        var entity = todos.FirstOrDefault(r => r.CodigoReserva == codigo && !r.EliminadoLogico);
        return entity == null ? null : ReservaDataMapper.ToDataModel(entity);
    }

    public async Task<IReadOnlyCollection<ReservaDataModel>> ObtenerPorClienteAsync(int clienteId)
    {
        var todos = await _unitOfWork.Reservas.GetAllAsync();
        return todos
            .Where(r => r.ClienteId == clienteId && !r.EliminadoLogico)
            .OrderByDescending(r => r.FechaCreacion)
            .Select(ReservaDataMapper.ToDataModel)
            .ToList()
            .AsReadOnly();
    }

    public async Task<ReservaDataModel> CrearReservaAsync(CrearReservaDataModel modelo)
    {
        // 1. Construir la entidad desde el mapper
        var entity = ReservaDataMapper.ToEntity(modelo);

        // 2. Calcular el total (base: precio * noches, el SP de BD hará el cálculo exacto)
        int noches = (entity.FechaCheckOut - entity.FechaCheckIn).Days;
        entity.NumHabitaciones = modelo.HabitacionIds.Count;

        // 3. Persistir
        await _unitOfWork.Reservas.AddAsync(entity);
        await _unitOfWork.SaveChangesAsync();

        return ReservaDataMapper.ToDataModel(entity);
    }

    public async Task CambiarEstadoAsync(int reservaId, string nuevoEstado)
    {
        var entity = await _unitOfWork.Reservas.GetByIdAsync(reservaId)
            ?? throw new KeyNotFoundException($"Reserva {reservaId} no encontrada.");

        entity.Estado             = nuevoEstado;
        entity.FechaModificacion  = DateTime.UtcNow;
        await _unitOfWork.Reservas.UpdateAsync(entity);
        await _unitOfWork.SaveChangesAsync();
    }
}
