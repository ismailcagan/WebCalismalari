namespace EticaretApi.Model.Entities;

public class OrderItem : BaseModel
{
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public int OrderId { get; set; }
    public Order? Order { get; set; }
    public int ProductId { get; set; }
    public Product? Product { get; set; }   
}
