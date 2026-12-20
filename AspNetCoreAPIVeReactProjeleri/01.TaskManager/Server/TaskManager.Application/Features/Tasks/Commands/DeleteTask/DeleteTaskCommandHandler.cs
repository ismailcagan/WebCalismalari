using TaskManager.Application.Interfaces;
using TaskManager.Infrastructure.Persistence;

namespace TaskManager.Application.Features.Tasks.Commands.DeleteTask;

public class DeleteTaskCommandHandler : ICommendHandler<DeleteTaskCommand, bool>
{
    private readonly AppDbContext _context;

    public DeleteTaskCommandHandler(AppDbContext context)
    {
        _context = context;
    }

    public async Task<bool> HandleAsync(DeleteTaskCommand command)
    {
        var task = await _context.Tasks.FindAsync(command.Id);
        if (task == null)
            return false;

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();
        return true;
    }
}
