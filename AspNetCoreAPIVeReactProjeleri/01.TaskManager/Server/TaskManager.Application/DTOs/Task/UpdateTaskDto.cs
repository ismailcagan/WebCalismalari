using System.ComponentModel.DataAnnotations;

namespace TaskManager.Application.DTOs.Task;

public class UpdateTaskDto
{
    [Required]
    public int Id { get; set; }

    [MaxLength(255)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(255)]
    public string? Description { get; set; }
    public DateTime? DueDate { get; set; }
    public DateTime? ReminderDate { get; set; }
    public bool IsCompleted { get; set; }
    public int Priority { get; set; }
    public int? CategoryId { get; set; }
}
