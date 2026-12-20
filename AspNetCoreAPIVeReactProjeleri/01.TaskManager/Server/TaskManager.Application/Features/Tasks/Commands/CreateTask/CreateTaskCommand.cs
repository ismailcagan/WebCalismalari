using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interfaces;

namespace TaskManager.Application.Features.Tasks.Commands.CreateTask;

public class CreateTaskCommand : ICommend<TaskDto>
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime? DueDate { get; set; }
    public DateTime? ReminderDate { get; set; }
    public int Priority { get; set; } = 1;
    public int? CategoryId { get; set; }
}
