using ETicaretApi.DataAccess.BaseRepository;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Repository.OrderRepositories;

public class OrderRepository : BaseRepository<Order>, IOrderRepository
{
    public OrderRepository(AppDbContext context)
        : base(context) { }

    public async Task<Order?> GetByOrderNumberAsync(string orderNumber)
    {
        // return await _dbSet.AsNoTracking().FirstOrDefaultAsync(o => o.OrderNumber == orderNumber);
        return await FirstOrDefaultAsync(o => o.OrderNumber == orderNumber);
    }

    public async Task<List<Order>> GetByStatusAsync(OrderStatus status)
    {
        // return await _dbSet.AsNoTracking().Where(o => o.OrderStatus == status).ToListAsync();
        return await GetAllAsync(filter: o => o.OrderStatus == status);
    }

    public async Task<Order?> GetOrderWithDetailsAsync(int id)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .Include(o => o.OrderItems)
        //         .ThenInclude(oi => oi.Product)
        //     .Include(o => o.ShippingAddress)
        //     .FirstOrDefaultAsync();

        // Base'deki GetAllAsync sıralama yapmaz — bu yüzden GetQueryable kullanıp
        // DB'de OrderByDescending + Take uyguluyoruz
        return await GetByIdAsync(id, q =>
            q.Include(o => o.OrderItems)
                    .ThenInclude(oi => oi.Product)
                .Include(o => o.ShippingAddress)
        );
    }

    public async Task<List<Order>> GetRecentOrdersAsync(int count)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .OrderByDescending(o => o.CreatedDate)
        //     .Take(count)
        //     .ToListAsync();
        return await GetQueryable().OrderByDescending(o => o.CreatedDate).Take(count).ToListAsync();
    }
}
