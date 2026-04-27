using Microservicio.Cliente.DatAccess.Entities.Core;
using Microservicio.Clientes.DataManagement.Interfaces;
using Microservicio.Clientes.DataManagement.Mappers;
using Microservicio.Clientes.DataManagement.Models;

namespace Microservicio.Clientes.DataManagement.Services;

/// <summary>
/// Servicio de datos de Propiedad: búsqueda y consulta de alojamientos.
/// </summary>
public class PropiedadDataService : IPropiedadDataService
{
    private readonly IUnitOfWork _unitOfWork;

    public PropiedadDataService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<PropiedadDataModel?> ObtenerPorIdAsync(int propiedadId)
    {
        var entity = await _unitOfWork.Propiedades.GetByIdAsync(propiedadId);
        return entity == null ? null : PropiedadDataMapper.ToDataModel(entity);
    }

    public async Task<DataPagedResult<PropiedadDataModel>> BuscarAsync(PropiedadFiltroDataModel filtro)
    {
        // Obtenemos todos los activos y filtramos en memoria (en Reto 2 se optimizará con Dapper + SP)
        var todos = await _unitOfWork.Propiedades.GetAllAsync();

        var filtrados = todos
            .Where(p => p.Estado == "Activa" && !p.EliminadoLogico)
            .Where(p => !filtro.CiudadId.HasValue || p.CiudadId == filtro.CiudadId)
            .Where(p => !filtro.AdmiteMascotas.HasValue || p.AdmiteMascotas == filtro.AdmiteMascotas)
            .Where(p => !filtro.EstrellasMinimas.HasValue || p.Estrellas >= filtro.EstrellasMinimas)
            .OrderByDescending(p => p.CalificacionPromedio)
            .ToList();

        var totalRecords = filtrados.Count;
        var items = filtrados
            .Skip((filtro.PageNumber - 1) * filtro.PageSize)
            .Take(filtro.PageSize)
            .Select(PropiedadDataMapper.ToDataModel)
            .ToList();

        return new DataPagedResult<PropiedadDataModel>
        {
            Items        = items.AsReadOnly(),
            PageNumber   = filtro.PageNumber,
            PageSize     = filtro.PageSize,
            TotalRecords = totalRecords
        };
    }

    public async Task<IReadOnlyCollection<PropiedadDataModel>> ObtenerPorColaboradorAsync(int colaboradorId)
    {
        var todos = await _unitOfWork.Propiedades.GetAllAsync();
        return todos
            .Where(p => p.ColaboradorId == colaboradorId && !p.EliminadoLogico)
            .Select(PropiedadDataMapper.ToDataModel)
            .ToList()
            .AsReadOnly();
    }
}
