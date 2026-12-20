using Microsoft.AspNetCore.Mvc;
using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Features.Tasks.Commands.CreateTask;
using TaskManager.Application.Features.Tasks.Commands.DeleteTask;
using TaskManager.Application.Features.Tasks.Commands.ToggleCompleteTask;
using TaskManager.Application.Features.Tasks.Commands.UpdateTask;
using TaskManager.Application.Features.Tasks.Queries.GetAllTasks;
using TaskManager.Application.Features.Tasks.Queries.GetTaskById;
using TaskManager.Application.Interfaces;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly ICommendHandler<CreateTaskCommand, TaskDto> _createHandler;
    private readonly ICommendHandler<UpdateTaskCommand, TaskDto?> _updateHandler;
    private readonly ICommendHandler<DeleteTaskCommand, bool> _deleteHandler;
    private readonly ICommendHandler<TogleCompleteTaskCommand, TaskDto?> _toggleHandler;
    private readonly IQueryHandler<GetAllTaskQuery, List<TaskDto>> _getAllHandler;
    private readonly IQueryHandler<GetTaskByIdQuery, TaskDto?> _getByIdHandler;

    public TasksController(
        ICommendHandler<CreateTaskCommand, TaskDto> createHandler,
        ICommendHandler<UpdateTaskCommand, TaskDto?> updateHandler,
        ICommendHandler<DeleteTaskCommand, bool> deleteHandler,
        ICommendHandler<TogleCompleteTaskCommand, TaskDto?> toggleHandler,
        IQueryHandler<GetAllTaskQuery, List<TaskDto>> getAllHandler,
        IQueryHandler<GetTaskByIdQuery, TaskDto?> getByIdHandler
    )
    {
        _createHandler = createHandler;
        _updateHandler = updateHandler;
        _deleteHandler = deleteHandler;
        _toggleHandler = toggleHandler;
        _getAllHandler = getAllHandler;
        _getByIdHandler = getByIdHandler;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var tasks = await _getAllHandler.HandleAsync(new GetAllTaskQuery());
        return Ok(tasks);
    }

    [HttpGet("id")]
    public async Task<IActionResult> GetById(int id)
    {
        var task = await _getByIdHandler.HandleAsync(new GetTaskByIdQuery { Id = id });
        return task == null ? NotFound() : Ok(task);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateTaskCommand command)
    {
        var created = await _createHandler.HandleAsync(command);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut]
    public async Task<IActionResult> Update([FromBody] UpdateTaskCommand command)
    {
        var updated = await _updateHandler.HandleAsync(command);
        return updated == null ? NotFound() : Ok(updated);
    }

    [HttpDelete("id")]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await _deleteHandler.HandleAsync(new DeleteTaskCommand { Id = id });
        return success ? NoContent() : NotFound();
    }

    [HttpPatch("{id}/toggle")]
    public async Task<IActionResult> ToggleComplete(int id)
    {
        var task = await _toggleHandler.HandleAsync(new TogleCompleteTaskCommand { Id = id });
        return task == null ? NotFound() : Ok(task);
    }
}
