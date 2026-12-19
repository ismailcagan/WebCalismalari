using Microsoft.Extensions.DependencyInjection;
using TaskManager.Application.Applications.TaskServices;
using TaskManager.Application.Interface.ITaskServices;
using TaskManager.Application.Mappings;

namespace TaskManager.Application.DependencyInjections;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddAutoMapper(cfg => { }, typeof(MappingProfile).Assembly);
        services.AddScoped<ITaskService, TaskService>();
        return services;
    }
}
