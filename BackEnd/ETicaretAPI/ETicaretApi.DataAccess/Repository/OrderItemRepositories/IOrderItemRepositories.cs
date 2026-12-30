using ETicaretApi.DataAccess.BaseRepository;
using EticaretApi.Model.Entities;

namespace ETicaretApi.DataAccess.Repository.OrderItemRepositories;

public interface IOrderItemRepositories : IBaseRepository<OrderItem>
{
    Task<List<OrderItem>> GetByOrderIdAsync(int orderId);
}
