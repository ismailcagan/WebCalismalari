namespace EticaretApi.Model.DTOs.Tag;

public class UpdateTagDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Color { get; set; }
    public bool IsActive { get; set; }
}
