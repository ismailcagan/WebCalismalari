using ETicaretApi.DataAccess.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace ETicaretApi.DataAccess.DependencyInjections;

public static class DependencyInjection
{
    public static IServiceCollection AddDataAccess(
        this IServiceCollection services,
        IConfiguration configuration
    )
    {
        // appsettings.json içindeki bağlantı cümlesini okur
        var connectionString = configuration.GetConnectionString("DefaultConnection");

        // DbContext kaydı burada yapılır
        services.AddDbContext<AppDbContext>(options => options.UseNpgsql(connectionString));

        // İleride Repository kayıtlarını da buraya ekleyebilirsiniz:
        // services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));

        return services;
    }
}
