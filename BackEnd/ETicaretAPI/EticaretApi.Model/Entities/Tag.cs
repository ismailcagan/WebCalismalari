namespace EticaretApi.Model.Entities;

public class Tag : BaseModel
{
    public string Name { get; set; } = string.Empty;
    public string? Color { get; set; }
    public bool IsActive { get; set; }
    public ICollection<ProductTag> ProductTags { get; set; } = new List<ProductTag>();
}
