namespace EticaretApi.Model.Comman;

public class PageResult<T>
{
    public List<T> Items { get; set; } = new(); // sayfadaki öğeler
    public int PageNumber { get; set; } // Mevcut sayfa numarası
    public int PageSize { get; set; } // Sayfa başına öğe sayısı
    public int TotalCount { get; set; } // Filtreye uyan toplam öğe sayısı
    public int TotalPages => PageSize > 0 ? (int)Math.Ceiling(TotalCount / (double)PageSize) : 0; // Toplam sayfa sayısı
}
