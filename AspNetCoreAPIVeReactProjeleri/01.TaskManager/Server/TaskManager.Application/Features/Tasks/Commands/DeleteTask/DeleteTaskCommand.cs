using TaskManager.Application.Interfaces;

namespace TaskManager.Application.Features.Tasks.Commands.DeleteTask;

public class DeleteTaskCommand : ICommend<bool>
{
    public int Id { get; set; }
}
