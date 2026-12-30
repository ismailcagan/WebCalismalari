using EticaretApi.Model.DTOs.ProductImage;

namespace EticaretApi.Model.DTOs.Product;

public class ProductDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal Price { get; set; }
    public decimal? DiscountPrice { get; set; }
    public int Stock { get; set; }
    public string SKU { get; set; } = string.Empty;
    public string? Brand { get; set; }
    public bool IsActive { get; set; }
    public int CategoryId { get; set; }
    public string? Category { get; set; }
    public List<ProductImageDto> ProductImages { get; set; } = new();
    public List<string> TagNames { get; set; } = new();
}
