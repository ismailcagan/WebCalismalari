using Microsoft.AspNetCore.Mvc;
using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interface.ITaskServices;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TasksController(ITaskService taskService)
    {
        _taskService = taskService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var task = await _taskService.GetAllTaskAsync();
        return Ok(task);
    }

    [HttpGet("İD")]
    public async Task<IActionResult> GetById(int id)
    {
        var task = await _taskService.GetByIdTaskAsync(id);
        return task == null ? NotFound() : Ok(task);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateTaskDto dto)
    {
        var created = await _taskService.CreateTaskAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut]
    public async Task<IActionResult> Update([FromBody] UpdateTaskDto dto)
    {
        var updated = await _taskService.UpdateAsync(dto);
        return updated == null ? NotFound() : Ok(updated);
    }

    [HttpDelete("id")]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await _taskService.DeleteAsync(id);
        return success ? NoContent() : NotFound();
    }

    [HttpPatch("{id}/toogle")]
    public async Task<IActionResult> ToggleComplete(int id)
    {
        var task = await _taskService.ToogleCompleteTaskAsync(id);
        return task == null ? NotFound() : Ok(task);
    }
}
