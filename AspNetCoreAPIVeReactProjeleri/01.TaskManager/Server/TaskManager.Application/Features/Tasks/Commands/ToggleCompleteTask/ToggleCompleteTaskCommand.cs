using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interfaces;

namespace TaskManager.Application.Features.Tasks.Commands.ToggleCompleteTask;

public class TogleCompleteTaskCommand : ICommend<TaskDto>
{
    public int Id { get; set; }
}
