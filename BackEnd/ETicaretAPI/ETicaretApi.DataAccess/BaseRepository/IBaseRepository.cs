using System.Linq.Expressions;
using EticaretApi.Model.Comman;
using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore.Query;

namespace ETicaretApi.DataAccess.BaseRepository;

public interface IBaseRepository<T>
    where T : BaseModel
{
    Task<List<T>> GetAllAsync(
        Expression<Func<T, bool>>? filter = null,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool asNoTracking = true
    );

    Task<T?> GetByIdAsync(int id);
    Task<T?> GetByIdAsync(int id, Func<IQueryable<T>, IQueryable<T>> include);
    Task<T?> FirstOrDefaultAsync(
        Expression<Func<T, bool>> filter,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool asNoTracking = true
    );
    Task<bool> AnyAsync(Expression<Func<T, bool>> filter);
    Task<int> CountAsync(Expression<Func<T, bool>>? filter = null);
    Task<PageResult<T>> GetPagedAsync(
        PaginationParams paginationParams,
        Expression<Func<T, bool>>? filter = null,
        Func<IQueryable<T>, IQueryable<T>>? include = null
    );
    Task<T> AddAsync(T entity);
    Task AddRangeAsync(IList<T> entities);
    Task UpdateAsync(T entity);
    Task UpdateRangeAsync(IList<T> entities);
    Task DeleteAsync(T entity);
    Task DeleteRangeAsync(IList<T> entities);
    Task<int> ExecuteUpdateAsync(
        Expression<Func<T, bool>> filter,
        Action<UpdateSettersBuilder<T>> setter
    );
    Task<int> ExecuteDeleteAsync(Expression<Func<T, bool>> filter);
    IQueryable<T> GetQueryable(bool asNoTracking = true);
}
