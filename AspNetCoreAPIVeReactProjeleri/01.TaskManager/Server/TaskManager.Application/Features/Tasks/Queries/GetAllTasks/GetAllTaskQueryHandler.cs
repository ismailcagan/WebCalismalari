using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interfaces;
using TaskManager.Infrastructure.Persistence;

namespace TaskManager.Application.Features.Tasks.Queries.GetAllTasks;

public class GetAllTaskQueryHandler : IQueryHandler<GetAllTaskQuery, List<TaskDto>>
{
     private readonly AppDbContext _context;
    private readonly IMapper _mapper;

    public GetAllTaskQueryHandler(AppDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public async Task<List<TaskDto>> HandleAsync(GetAllTaskQuery query)
    {
        var tasks = await _context.Tasks.Include(t => t.Category).ToListAsync();
        return _mapper.Map<List<TaskDto>>(tasks);
    }
}