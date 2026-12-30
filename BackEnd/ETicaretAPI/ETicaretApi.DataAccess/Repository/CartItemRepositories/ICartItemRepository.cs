using ETicaretApi.DataAccess.BaseRepository;
using EticaretApi.Model.Entities;

namespace ETicaretApi.DataAccess.Repository.CartItemRepositories;

public interface ICartItemRepository : IBaseRepository<CartItem>
{
    Task<List<CartItem>> GetByCartIdAsync(int cartId);
    Task<CartItem?> GetByCartAndProductAsync(int cartId, int productId);
}
