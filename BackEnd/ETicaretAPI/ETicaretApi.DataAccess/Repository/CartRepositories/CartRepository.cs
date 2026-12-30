using ETicaretApi.DataAccess.BaseRepository;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Repository.CartRepositories;

public class CartRepository : BaseRepository<Cart>, ICartRepositories
{
    public CartRepository(AppDbContext context)
        : base(context) { }

    public async Task<Cart?> GetActiveCartByUserIdAsync(string userId)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .FirstOrDefaultAsync(c => c.UserId == userId && c.IsActive);
        return await FirstOrDefaultAsync(c => c.UserId == userId && c.IsActive);
    }

    public async Task<Cart?> GetActiveCarBySessionIdAsync(string sessionId)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .FirstOrDefaultAsync(c => c.SessionId == sessionId && c.IsActive);
        return await FirstOrDefaultAsync(c => c.SessionId == sessionId && c.IsActive);
    }

    public async Task<Cart?> GetCartWithItemAsync(int cartId)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .Include(c => c.CartItems)
        //         .ThenInclude(ci => ci.Product)
        //     .FirstOrDefaultAsync(c => c.Id == cartId);
        return await GetByIdAsync(cartId, q =>
            q.Include(c => c.CartItems).ThenInclude(ci => ci.Product)
        );
    }
}
