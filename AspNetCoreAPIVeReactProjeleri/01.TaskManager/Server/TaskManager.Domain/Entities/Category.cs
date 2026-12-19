namespace TaskManager.Domain.Entities;

public class Category : BaseModel
{
    public string Name { get; set; } = string.Empty;
    public string? Color { get; set; }
    public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
}
