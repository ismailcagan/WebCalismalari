namespace EticaretApi.Model.Entities
{
    public enum OrderStatus
    {
        Pending = 0, // Sipariş Oluşturuldu, henüz hazırlanmadı
        Preparing = 1, // Sipariş Hazırlanıyor
        Shipping = 2, // Sipariş Kargoya verildi
        Delivered = 3, // Sipariş Teslim Edildi
         Cancelled = 4, // Sipariş İptal Edildi
    }
}
