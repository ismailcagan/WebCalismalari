using ETicaretApi.DataAccess.BaseRepository;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Repository.ProductRepositories;

public class ProductRepository : BaseRepository<Product>, IProductRepository
{
    public ProductRepository(AppDbContext context)
        : base(context) { }

    public async Task<Product?> GetByIdWithDetailsAsync(int id)
    {
        /*
        return await _dbSet
            .AsNoTracking()
            .Include(p => p.Category)
            .Include(p => p.ProductImages)
            .Include(p => p.productTags)
                .ThenInclude(pt => pt.Tag)
            .FirstOrDefaultAsync(p => p.Id == id);
            */

        return await GetByIdAsync(id, q =>
            q.Include(p => p.Category)
                .Include(p => p.ProductImages)
                .Include(p => p.productTags)
                    .ThenInclude(pt => pt.Tag)
        );
    }

    public async Task<List<Product>> GetByCategoryAsync(int categoryId)
    {
        // return await _dbSet.AsNoTracking().Where(p => p.CategoryId == categoryId).ToListAsync();
        return await GetAllAsync(filter: p => p.CategoryId == categoryId);
    }

    public async Task<List<Product>> GetByTagAsync(int tagId)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .Where(p => p.productTags.Any(pt => pt.TagId == tagId))
        //     .ToListAsync();
        return await GetAllAsync(filter: p => p.productTags.Any(pt => pt.TagId == tagId));
    }

    public async Task<List<Product>> GetActiveAsync()
    {
        // return await _dbSet.AsNoTracking().Where(p => p.IsActive).ToListAsync();
        return await GetAllAsync(filter: p => p.IsActive);
    }

    public async Task<Product?> GetBySkuAsync(string sku)
    {
        // return await _dbSet.AsNoTracking().FirstOrDefaultAsync(p => p.SKU == sku);
        return await FirstOrDefaultAsync(p => p.SKU == sku);
    }
}
