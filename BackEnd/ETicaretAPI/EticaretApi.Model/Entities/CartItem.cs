namespace EticaretApi.Model.Entities
{
    public class CartItem : BaseModel
    {
        public int Quantity { get; set; }
        public int CartId { get; set; }
        public Cart? Cart { get; set; }
        public int ProductId { get; set; }
        public Product? Product { get; set; }
    }
}