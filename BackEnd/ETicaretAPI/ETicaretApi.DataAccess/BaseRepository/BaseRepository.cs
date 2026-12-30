using System.Linq.Expressions;
using System.Reflection;
using ETicaretApi.DataAccess.Persistence;
using EticaretApi.Model.Comman;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Query;

namespace ETicaretApi.DataAccess.BaseRepository;

public class BaseRepository<T> : IBaseRepository<T>
    where T : BaseModel
{
    protected readonly AppDbContext _context;
    protected readonly DbSet<T> _dbSet;

    public BaseRepository(AppDbContext context)
    {
        _context = context;
        _dbSet = context.Set<T>();
    }

    public async Task<T> AddAsync(T entity)
    {
        await _dbSet.AddAsync(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task AddRangeAsync(IList<T> entities)
    {
        await _dbSet.AddRangeAsync(entities);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(T entity)
    {
        _dbSet.Remove(entity);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteRangeAsync(IList<T> entities)
    {
        _dbSet.RemoveRange(entities);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(T entity)
    {
        _dbSet.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateRangeAsync(IList<T> entities)
    {
        _dbSet.UpdateRange(entities);
        await _context.SaveChangesAsync();
    }

    public async Task<bool> AnyAsync(Expression<Func<T, bool>> filter)
    {
        return _dbSet.Any(filter);
    }

    public async Task<int> ExecuteDeleteAsync(Expression<Func<T, bool>> filter)
    {
        return await _dbSet.Where(filter).ExecuteDeleteAsync();
    }

    public async Task<int> ExecuteUpdateAsync(
        Expression<Func<T, bool>> filter,
        Action<UpdateSettersBuilder<T>> setter
    )
    {
        return await _dbSet.Where(filter).ExecuteUpdateAsync(setter);
    }

    public async Task<int> CountAsync(Expression<Func<T, bool>>? filter = null)
    {
        return filter == null ? await _dbSet.CountAsync() : await _dbSet.CountAsync(filter);
    }

    public async Task<T?> FirstOrDefaultAsync(
        Expression<Func<T, bool>> filter,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool asNoTracking = true
    )
    {
        IQueryable<T> query = _dbSet.AsQueryable();
        if (asNoTracking)
            query = query.AsNoTracking();

        if (include != null)
            query = include(query);

        return await query.FirstOrDefaultAsync(filter);
    }

    /*
    IQueryable<T> query = _dbSet.AsQueryable();   // 1. Sorgu nesnesi oluştur (henüz DB'ye gitmedi)
    
    if (asNoTracking)
        query = query.AsNoTracking();              // 2. "Bu sorgunun sonucunu takip etme" der
    
    if (filter != null)
        query = query.Where(filter);               // 3. SQL'e WHERE eklenir (henüz çalışmadı)
    
    if (include != null)
        query = include(query);                    // 4. SQL'e JOIN eklenir (henüz çalışmadı)
    
    return await query.ToListAsync();              // 5. İŞTE BURADA DB'ye gider, sonuç gelir
    */
    public async Task<List<T>> GetAllAsync(
        Expression<Func<T, bool>>? filter = null,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool asNoTracking = true
    )
    {
        IQueryable<T> query = _dbSet.AsQueryable();
        if (asNoTracking)
            query = query.AsNoTracking();

        if (filter != null)
            query = query.Where(filter);

        if (include != null)
            query = include(query);

        return await query.ToListAsync();
    }

    public async Task<T?> GetByIdAsync(int id)
    {
        return await _dbSet.FindAsync(id);
    }

    public async Task<T?> GetByIdAsync(int id, Func<IQueryable<T>, IQueryable<T>> include)
    {
        // include getirme - IQueryable üzerinden DB de JOIN ile
        IQueryable<T> query = _dbSet.AsQueryable();

        // include uygula örn q=>q.include(x=>x.Category)
        query = include(query);

        // id ye göre filtrele
        return await query.FirstOrDefaultAsync(x => x.Id == id);
    }

    public async Task<PageResult<T>> GetPagedAsync(
        PaginationParams paginationParams,
        Expression<Func<T, bool>>? filter = null,
        Func<IQueryable<T>, IQueryable<T>>? include = null
    )
    {
        IQueryable<T> query = _dbSet.AsQueryable().AsNoTracking();

        // Filtre (DB'de WHERE)
        if (filter != null)
            query = query.Where(filter);

        // Include (DB'de JOIN)
        if (include != null)
            query = include(query);

        // Toplam kayıt sayısı — sayfalamadan önce, DB'de COUNT
        int totalCount = await query.CountAsync();

        // Sıralama — SortBy doluysa dinamik property'ye göre, boşsa Id'ye göre
        query = ApplySorting(query, paginationParams.SortBy);

        // Sayfalama — DB'de OFFSET/FETCH
        List<T> items = await query
            .Skip((paginationParams.PageNumber - 1) * paginationParams.PageSize)
            .Take(paginationParams.PageSize)
            .ToListAsync();

        // PagedResult — TotalPages read-only, otomatik hesaplanır
        return new PageResult<T>
        {
            Items = items,
            PageNumber = paginationParams.PageNumber,
            PageSize = paginationParams.PageSize,
            TotalCount = totalCount,
        };
    }

    public IQueryable<T> GetQueryable(bool asNoTracking = true)
    {
        IQueryable<T> query = _dbSet.AsQueryable();
        if (asNoTracking)
            query = query.AsNoTracking();
        return query;
    }

    private static IQueryable<T> ApplySorting(IQueryable<T> query, string? sortBy)
    {
        // SortBy boşsa varsayılan: Id'ye göre artan
        if (string.IsNullOrWhiteSpace(sortBy))
            return query.OrderBy(x => x.Id);

        // "-" ile başlıyorsa azalan sıralama
        bool descending = sortBy.StartsWith("-");
        string propertyName = descending ? sortBy[1..] : sortBy;

        // Reflection ile property'yi bul (case-insensitive)
        var property = typeof(T).GetProperty(
            propertyName,
            BindingFlags.IgnoreCase | BindingFlags.Public | BindingFlags.Instance
        );

        // Property bulunamazsa varsayılan sıralamaya dön
        if (property == null)
            return query.OrderBy(x => x.Id);

        // Dinamik OrderBy ifadesi oluştur: x => x.Property
        var parameter = Expression.Parameter(typeof(T), "x");
        var propertyAccess = Expression.Property(parameter, property);
        var orderByExpression = Expression.Lambda(propertyAccess, parameter);

        // OrderBy / OrderByDescending metodunu reflection ile çağır
        string methodName = descending ? "OrderByDescending" : "OrderBy";
        var resultExpression = Expression.Call(
            typeof(Queryable),
            methodName,
            new[] { typeof(T), property.PropertyType },
            query.Expression,
            Expression.Quote(orderByExpression)
        );

        return query.Provider.CreateQuery<T>(resultExpression);
    }
}
