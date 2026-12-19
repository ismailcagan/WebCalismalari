using TaskManager.Application.DTOs.Task;

namespace TaskManager.Application.Interface.ITaskServices;

public interface ITaskService
{
    Task<List<TaskDto>> GetAllTaskAsync();
    Task<TaskDto?> GetByIdTaskAsync(int id);
    Task<TaskDto> CreateTaskAsync(CreateTaskDto dto);
    Task<TaskDto?> UpdateAsync(UpdateTaskDto dto);
    Task<bool> DeleteAsync(int id);
    Task<TaskDto?> ToogleCompleteTaskAsync(int id);
}
