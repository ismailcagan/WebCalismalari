using ETicaretApi.DataAccess.BaseRepository;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Repository.CartItemRepositories;

public class CartItemRepository : BaseRepository<CartItem>, ICartItemRepository
{
    public CartItemRepository(AppDbContext context)
        : base(context) { }

    public async Task<CartItem?> GetByCartAndProductAsync(int cartId, int productId)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .FirstOrDefaultAsync(ci => ci.CartId == cartId && ci.ProductId == productId);
        return await FirstOrDefaultAsync(ci => ci.CartId == cartId && ci.ProductId == productId);
    }

    public async Task<List<CartItem>> GetByCartIdAsync(int cartId)
    {
        // return await _dbSet.AsNoTracking().Where(ci => ci.CartId == cartId).ToListAsync();
        return await GetAllAsync(filter: ci => ci.CartId == cartId);
    }
}
