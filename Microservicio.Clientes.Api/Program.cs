using Microservicio.Clientes.Api.Extensions;
using Microservicio.Clientes.Api.Middleware;

var builder = WebApplication.CreateBuilder(args);

// ── Servicios (capas 1-3 + infraestructura) ────────────────────────────────
builder.Services.AddBookingServices(builder.Configuration);
builder.Services.AddJwtAuthentication(builder.Configuration);
builder.Services.AddBookingCors();
builder.Services.AddBookingApiVersioning();
builder.Services.AddBookingSwagger();
builder.Services.AddControllers();

var app = builder.Build();

// ── Pipeline de la aplicación ──────────────────────────────────────────────
app.UseMiddleware<ExceptionHandlingMiddleware>();   // Primero: captura todos los errores
app.UseBookingSwagger();                           // Swagger en la raíz (/)
app.UseHttpsRedirection();
app.UseCors(CorsExtensions.PolicyName);
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();

public partial class Program { }
