using ETicaretApi.DataAccess.BaseRepository;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Repository.OrderItemRepositories;

public class OrderItemRepository : BaseRepository<OrderItem>, IOrderItemRepositories
{
    public OrderItemRepository(AppDbContext context)
        : base(context) { }

    public async Task<List<OrderItem>> GetByOrderIdAsync(int orderId)
    {
        // return await _dbSet.AsNoTracking().Where(oi => oi.OrderId == orderId).ToListAsync();
        return await GetAllAsync(filter: oi => oi.OrderId == orderId);
    }
}
