using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interfaces;
using TaskManager.Infrastructure.Persistence;

namespace TaskManager.Application.Features.Tasks.Queries.GetTaskById;

public class GetTaskByIdQueryHandler : IQueryHandler<GetTaskByIdQuery, TaskDto?>
{
    private readonly AppDbContext _context;
    private readonly IMapper _mapper;

    public GetTaskByIdQueryHandler(AppDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public async Task<TaskDto?> HandleAsync(GetTaskByIdQuery query)
    {
        var task = await _context
            .Tasks.Include(t => t.Category)
            .FirstOrDefaultAsync(t => t.Id == query.Id);

        return task == null ? null : _mapper.Map<TaskDto>(task);
    }
}
