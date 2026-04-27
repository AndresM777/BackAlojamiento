using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microservicio.Cliente.DatAccess.Entities.Core;

namespace Microservicio.Cliente.DatAccess.Configurations
{
    public class ClienteConfiguration : IEntityTypeConfiguration<ClienteEntity>
    {
        public void Configure(EntityTypeBuilder<ClienteEntity> builder)
        {

            // La auditoría se hereda automáticamente de BaseEntity
            builder.Property(c => c.FechaCreacion)
                   .HasDefaultValueSql("GETDATE()");
        }
    }
}
