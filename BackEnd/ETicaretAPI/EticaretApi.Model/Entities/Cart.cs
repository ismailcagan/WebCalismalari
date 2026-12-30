namespace EticaretApi.Model.Entities;

public class Cart : BaseModel
{
    public string? UserId { get; set; }
    public string? SessionId { get; set; }
    public bool IsActive { get; set; }
    public ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();
}
