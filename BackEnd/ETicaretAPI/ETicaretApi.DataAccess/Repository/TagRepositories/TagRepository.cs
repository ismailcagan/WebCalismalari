using ETicaretApi.DataAccess.BaseRepository;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Repository.TagRepositories;

public class TagRepository : BaseRepository<Tag>, ITagRepository
{
    public TagRepository(AppDbContext context)
        : base(context) { }

    public async Task<Tag?> GetByIdWithProductAsync(int id)
    {
        // return await _dbSet
        //     .AsNoTracking()
        //     .Include(t => t.ProductTags)
        //         .ThenInclude(PT => PT.Product)
        //     .FirstOrDefaultAsync(T => T.Id == id);
        return await GetByIdAsync(id, q =>
            q.Include(t => t.ProductTags).ThenInclude(pt => pt.Product)
        );
    }

    public async Task<List<Tag>> GetActiveAsync()
    {
        // return await _dbSet.AsNoTracking().Where(t => t.IsActive).ToListAsync();
        return await GetAllAsync(filter: t => t.IsActive);
    }

    public async Task<Tag?> GetByNameAsync(string name)
    {
        // return await _dbSet.AsNoTracking().FirstOrDefaultAsync(p => p.Name == name);
        return await FirstOrDefaultAsync(t => t.Name == name);
    }

    public async Task<int> GetProductCountAsync(int tagId)
    {
        // return await _context.ProductTags.AsNoTracking().CountAsync(pt => pt.TagId == tagId);
        
        // Base'deki CountAsync — ama ProductTags üzerinden saymak gerekiyor,
        // bu yüzden _context.ProductTags'a doğrudan erişim mantıklı (farklı entity sayımı)
        return await _context.ProductTags.AsNoTracking().CountAsync(pt => pt.TagId == tagId);
    }
}
