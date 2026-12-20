using AutoMapper;
using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interfaces;
using TaskManager.Infrastructure.Persistence;

namespace TaskManager.Application.Features.Tasks.Commands.UpdateTask;

public class UpdateTaskCommandHadler : ICommendHandler<UpdateTaskCommand, TaskDto>
{
    private readonly AppDbContext _context;
    private readonly IMapper _mapper;

    public UpdateTaskCommandHadler(AppDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public async Task<TaskDto?> HandleAsync(UpdateTaskCommand command)
    {
        var task = await _context.Tasks.FindAsync(command.Id);
        if (task == null)
            return null;

        _mapper.Map(command, task);
        task.UpdateTime = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return _mapper.Map<TaskDto>(task);
    }
}
