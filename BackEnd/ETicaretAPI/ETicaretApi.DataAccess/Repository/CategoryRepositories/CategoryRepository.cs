using ETicaretApi.DataAccess.BaseRepository;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Repository.CategoryRepositories;

public class CategoryRepository : BaseRepository<Category>, ICategoryRepository
{
    public CategoryRepository(AppDbContext context)
        : base(context) { }

    public async Task<Category?> GetByIdWithProductsAsync(int id)
    {
        //return await _dbSet.AsNoTracking().Include(c => c.Products).FirstOrDefaultAsync();

        return await GetByIdAsync(id, q => q.Include(c => c.Products));
    }

    public async Task<List<Category>> GetActiveAsync()
    {
        //return await _dbSet.AsNoTracking().Where(c => c.IsActive).ToListAsync();

        return await GetAllAsync(filter: c => c.IsActive);
    }

    public async Task<Category?> GetByNameAsync(string name)
    {
        //return await _dbSet.AsNoTracking().FirstOrDefaultAsync(C => C.Name == name);

        return await FirstOrDefaultAsync(c => c.Name == name);
    }
}
