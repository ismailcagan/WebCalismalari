using Microsoft.Extensions.DependencyInjection;
using TaskManager.Application.Features.Tasks.Commands.CreateTask;
using TaskManager.Application.Features.Tasks.Commands.DeleteTask;
using TaskManager.Application.Features.Tasks.Commands.ToggleCompleteTask;
using TaskManager.Application.Features.Tasks.Commands.UpdateTask;
using TaskManager.Application.Features.Tasks.Queries.GetAllTasks;
using TaskManager.Application.Features.Tasks.Queries.GetTaskById;
using TaskManager.Application.Interfaces;
using TaskManager.Application.Mappings;

namespace TaskManager.Application.DependencyInjections;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddAutoMapper(cfg => { }, typeof(MappingProfile).Assembly);
        // Commands
        services.AddScoped<
            ICommendHandler<CreateTaskCommand, DTOs.Task.TaskDto>,
            CreateTaskCommandHandler
        >();

        services.AddScoped<
            ICommendHandler<UpdateTaskCommand, DTOs.Task.TaskDto?>,
            UpdateTaskCommandHadler
        >();

        services.AddScoped<ICommendHandler<DeleteTaskCommand, bool>, DeleteTaskCommandHandler>();

        services.AddScoped<
            ICommendHandler<TogleCompleteTaskCommand, DTOs.Task.TaskDto?>,
            ToggleCompleteTaskCommandHandler
        >();

        // Queries
        services.AddScoped<
            IQueryHandler<GetAllTaskQuery, List<DTOs.Task.TaskDto>>,
            GetAllTaskQueryHandler
        >();
        services.AddScoped<
            IQueryHandler<GetTaskByIdQuery, DTOs.Task.TaskDto?>,
            GetTaskByIdQueryHandler
        >();

        return services;
    }
}
