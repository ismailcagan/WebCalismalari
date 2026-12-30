using EticaretApi.Model.Entities;
using ETicaretApi.DataAccess.BaseRepository;

namespace ETicaretApi.DataAccess.Repository.ProductRepositories;
    public interface IProductRepository : IBaseRepository<Product>
    {
        Task<Product?> GetByIdWithDetailsAsync(int id);
        Task<List<Product>> GetByCategoryAsync(int categoryId);
        Task<List<Product>> GetByTagAsync(int tagId);
        Task<List<Product>> GetActiveAsync();
        Task<Product?> GetBySkuAsync(string sku);

    }