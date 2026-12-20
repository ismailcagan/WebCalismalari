using AutoMapper;
using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Features.Tasks.Commands.CreateTask;
using TaskManager.Application.Features.Tasks.Commands.UpdateTask;
using TaskManager.Domain.Entities;

namespace TaskManager.Application.Mappings;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        // TaskItem → TaskDto (okuma)
        CreateMap<TaskItem, TaskDto>()
            .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => src.Priority.ToString()))
            .ForMember(
                dest => dest.CategoryName,
                opt => opt.MapFrom(src => src.Category != null ? src.Category.Name : null)
            );

        // CreateTaskCommand → TaskItem (yazma)
        CreateMap<CreateTaskCommand, TaskItem>();

        // UpdateTaskCommand → TaskItem (güncelleme)
        CreateMap<UpdateTaskCommand, TaskItem>();
    }
}
