using ETicaretApi.DataAccess.BaseRepository;
using EticaretApi.Model.Entities;

namespace ETicaretApi.DataAccess.Repository.CartRepositories;

public interface ICartRepositories : IBaseRepository<Cart>
{
    Task<Cart?> GetActiveCartByUserIdAsync(string userId);
    Task<Cart?> GetActiveCarBySessionIdAsync(string sessionId);
    Task<Cart?> GetCartWithItemAsync(int cartId);
}
