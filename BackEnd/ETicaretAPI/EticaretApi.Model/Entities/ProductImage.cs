namespace EticaretApi.Model.Entities;

public class ProductImage : BaseModel
{
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsMain { get; set; }
    public int DisplayOrder { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }
}
