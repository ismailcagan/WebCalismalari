using ETicaretApi.DataAccess.BaseRepository;
using EticaretApi.Model.Entities;

namespace ETicaretApi.DataAccess.Repository.TagRepositories;

public interface ITagRepository : IBaseRepository<Tag>
{
    Task<Tag?> GetByIdWithProductAsync(int id);
    Task<List<Tag>> GetActiveAsync();
    Task<Tag?> GetByNameAsync(string name);
    Task<int> GetProductCountAsync(int tagId);
}
