using AutoMapper;
using TaskManager.Application.DTOs.Task;
using TaskManager.Domain.Entities;
using TaskManager.Infrastructure.Persistence;
using TaskManager.Application.Interfaces;

namespace TaskManager.Application.Features.Tasks.Commands.CreateTask;

public class CreateTaskCommandHandler : ICommendHandler<CreateTaskCommand, TaskDto>
{
    private readonly AppDbContext _context;
    private readonly IMapper _mapper;

    public CreateTaskCommandHandler(AppDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }
    public async Task<TaskDto> HandleAsync(CreateTaskCommand command)
    {
        var task = _mapper.Map<TaskItem>(command);
        task.CreatedDate = DateTime.UtcNow;
        task.UpdateTime = DateTime.UtcNow;

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return _mapper.Map<TaskDto>(task);
    }
}
