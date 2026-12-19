namespace TaskManager.Domain.Entities;

public enum Priority
{
    Low = 0,
    Medium = 1,
    High = 2,
}

public class TaskItem : BaseModel
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime? DueDate { get; set; }
    public DateTime? ReminderDate { get; set; }
    public bool IsCompleted { get; set; } = false;
    public DateTime? CompletedAt { get; set; }
    public Priority Priority { get; set; } = Priority.Medium;
    public int? CategoryId { get; set; }
    public Category? Category { get; set; }
    public ICollection<Subtask> Subtasks { get; set; } = new List<Subtask>();
}
