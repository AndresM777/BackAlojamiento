using Microservicio.Clientes.Business.DTOs.Pagos;
using Microservicio.Clientes.Business.Exceptions;
using Microservicio.Clientes.Business.Interfaces;
using Microservicio.Clientes.Business.Mappers;
using Microservicio.Clientes.DataManagement.Interfaces;

namespace Microservicio.Clientes.Business.Services;

public class PagosService : IPagosService
{
    private readonly IUnitOfWork _unitOfWork;

    public PagosService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IEnumerable<PagoDto>> ObtenerPagosPorReservaAsync(int reservaId)
    {
        var pagos = await _unitOfWork.Pagos.GetAllAsync();
        var pagosDeReserva = pagos.Where(p => p.ReservaId == reservaId);

        return pagosDeReserva.Select(PagosBusinessMapper.ToResponse).ToList();
    }

    public async Task<PagoDto> ProcesarPagoAsync(ProcesarPagoDto dto)
    {
        // 1. Validar que la Reserva Exista
        var reserva = await _unitOfWork.Reservas.GetByIdAsync(dto.ReservaId)
            ?? throw new NotFoundException("Reserva", dto.ReservaId);

        if (reserva.Estado == "Cancelada" || reserva.Estado == "Rechazada")
            throw new BusinessException($"No se puede procesar el pago para una reserva con estado {reserva.Estado}.");

        // 2. Ejecutar inserción de log/pago
        var pagoEntity = PagosBusinessMapper.ToDataModel(dto);
        await _unitOfWork.Pagos.AddAsync(pagoEntity);

        // Opcional: Actualizar estado de la reserva si el pago es exitoso
        if (string.IsNullOrEmpty(reserva.Estado) || reserva.Estado == "Pendiente")
        {
            reserva.Estado = "Confirmada";
            reserva.FechaModificacion = DateTime.UtcNow;
            await _unitOfWork.Reservas.UpdateAsync(reserva);
        }

        await _unitOfWork.SaveChangesAsync();

        return PagosBusinessMapper.ToResponse(pagoEntity);
    }
}
