namespace TaskManager.Domain.Entities;

public class Subtask : BaseModel
{
    public string Title { get; set; } = string.Empty;
    public bool IsCompleted { get; set; } = false;
    public int TaskItemId { get; set; }
    public TaskItem TaskItem { get; set; } = null!;
}
