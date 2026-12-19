using System.ComponentModel.DataAnnotations;

namespace TaskManager.Application.DTOs.Task;

public class CreateTaskDto
{
    [Required(ErrorMessage = "Baslik zorunludur")]
    [MaxLength(255)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(255)]
    public string? Description { get; set; }
    public DateTime? DueDate { get; set; }
    public DateTime? ReminderDate { get; set; }
    public int Priority { get; set; } = 1;
    public int? CategoryId { get; set; }
}
