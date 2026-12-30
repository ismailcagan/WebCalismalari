namespace EticaretApi.Model.Entities;
public class ProductTag : BaseModel
{
    public int ProductId { get; set; }
    public Product? Product { get; set; }
    public int TagId { get; set; }
    public Tag? Tag { get; set; }
}
