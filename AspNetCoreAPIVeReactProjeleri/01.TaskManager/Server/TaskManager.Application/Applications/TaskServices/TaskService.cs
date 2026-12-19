using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interface.ITaskServices;
using TaskManager.Domain.Entities;
using TaskManager.Infrastructure.Persistence;

namespace TaskManager.Application.Applications.TaskServices;

public class TaskService : ITaskService
{
    private readonly AppDbContext _context;
    private readonly IMapper _mapper;

    public TaskService(AppDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public async Task<List<TaskDto>> GetAllTaskAsync()
    {
        var tasks = await _context.Tasks.Include(t => t.Category).ToListAsync();
        return _mapper.Map<List<TaskDto>>(tasks);
    }

    public async Task<TaskDto?> GetByIdTaskAsync(int id)
    {
        var task = await _context
            .Tasks.Include(t => t.Category)
            .FirstOrDefaultAsync(t => t.Id == id);
        return task == null ? null : _mapper.Map<TaskDto>(task);
    }

    public async Task<TaskDto> CreateTaskAsync(CreateTaskDto dto)
    {
        var task = _mapper.Map<TaskItem>(dto);
        task.CreatedDate = DateTime.UtcNow;
        task.UpdateTime = DateTime.UtcNow;

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return _mapper.Map<TaskDto>(task);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var task = await _context.Tasks.FindAsync(id);
        if (task == null)
            return false;

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<TaskDto?> ToogleCompleteTaskAsync(int id)
    {
        var task = await _context.Tasks.FindAsync(id);
        if (task == null)
            return null;

        task.IsCompleted = !task.IsCompleted;
        task.CompletedAt = task.IsCompleted ? DateTime.UtcNow : null;
        task.UpdateTime = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return _mapper.Map<TaskDto>(task);
    }

    public async Task<TaskDto?> UpdateAsync(UpdateTaskDto dto)
    {
        var task = await _context.Tasks.FindAsync(dto.Id);
        if (task == null)
            return null;

        _mapper.Map(dto, task);
        task.UpdateTime = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return _mapper.Map<TaskDto>(task);
    }
}
