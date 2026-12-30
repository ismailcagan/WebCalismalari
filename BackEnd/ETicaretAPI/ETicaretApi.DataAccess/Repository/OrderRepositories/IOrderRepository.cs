using ETicaretApi.DataAccess.BaseRepository;
using EticaretApi.Model.Entities;

namespace ETicaretApi.DataAccess.Repository.OrderRepositories;

public interface IOrderRepository : IBaseRepository<Order>
{
    Task<Order?> GetByOrderNumberAsync(string orderNumber);
    Task<List<Order>> GetByStatusAsync(OrderStatus status);
    Task<List<Order>> GetRecentOrdersAsync(int count);
    Task<Order?> GetOrderWithDetailsAsync(int id);

}
