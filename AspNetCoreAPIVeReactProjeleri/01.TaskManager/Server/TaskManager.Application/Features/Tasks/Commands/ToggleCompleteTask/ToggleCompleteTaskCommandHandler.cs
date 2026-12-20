using AutoMapper;
using TaskManager.Application.DTOs.Task;
using TaskManager.Infrastructure.Persistence;
using TaskManager.Application.Interfaces;

namespace TaskManager.Application.Features.Tasks.Commands.ToggleCompleteTask;

public class ToggleCompleteTaskCommandHandler : ICommendHandler<TogleCompleteTaskCommand, TaskDto?>
{
    private readonly AppDbContext _context;
    private readonly IMapper _mapper;

    public ToggleCompleteTaskCommandHandler(AppDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public async Task<TaskDto?> HandleAsync(TogleCompleteTaskCommand command)
    {
        var task = await _context.Tasks.FindAsync(command.Id);
        if (task == null)
            return null;

        task.IsCompleted = !task.IsCompleted;
        task.CompletedAt = task.IsCompleted ? DateTime.UtcNow : null;
        task.UpdateTime = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return _mapper.Map<TaskDto>(task);
    }
}
