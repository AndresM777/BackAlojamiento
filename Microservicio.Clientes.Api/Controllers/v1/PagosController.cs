using Microservicio.Clientes.Business.DTOs.Pagos;
using Microservicio.Clientes.Business.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Microservicio.Clientes.Api.Controllers.V1;

[ApiController]
[Route("api/v1/[controller]")]
[Authorize]
public class PagosController : ControllerBase
{
    private readonly IPagosService _service;

    public PagosController(IPagosService service)
    {
        _service = service;
    }

    [HttpGet("por-reserva/{reservaId}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> ObtenerPorReserva(int reservaId)
    {
        var result = await _service.ObtenerPagosPorReservaAsync(reservaId);
        return Ok(new { exitoso = true, datos = result });
    }

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> ProcesarPago([FromBody] ProcesarPagoDto dto)
    {
        var result = await _service.ProcesarPagoAsync(dto);
        return CreatedAtAction(nameof(ObtenerPorReserva), new { reservaId = result.ReservaId }, new { exitoso = true, mensaje = "Pago procesado existosamente.", datos = result });
    }
}
