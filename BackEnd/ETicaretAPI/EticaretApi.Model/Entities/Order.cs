namespace EticaretApi.Model.Entities;

public class Order : BaseModel
{
    public string OrderNumber { get; set; } = string.Empty;
    public decimal TotalPrice { get; set; }
    public OrderStatus OrderStatus { get; set; } = OrderStatus.Pending;
    public string? UserId { get; set; }
    public int? ShippingAddressId { get; set; }
    public Address? ShippingAddress { get; set; }
    public ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
}
