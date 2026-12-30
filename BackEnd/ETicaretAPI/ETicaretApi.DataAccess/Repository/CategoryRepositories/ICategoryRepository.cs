using ETicaretApi.DataAccess.BaseRepository;
using EticaretApi.Model.Entities;

namespace ETicaretApi.DataAccess.Repository.CategoryRepositories;

public interface ICategoryRepository : IBaseRepository<Category>
{
    Task<Category?> GetByIdWithProductsAsync(int id);
    Task<List<Category>> GetActiveAsync();
    Task<Category?> GetByNameAsync(string name);
}
