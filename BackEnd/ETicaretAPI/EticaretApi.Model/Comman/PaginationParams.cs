namespace EticaretApi.Model.Comman;

public class PaginationParams
{
    public int PageNumber { get; set; } = 1; // sayfa numarası
    public int PageSize { get; set; } = 10; // sayfa başına öğe sayısı
    public string? SortBy { get; set; } // sıralama ifadesi
    public string? SearchTerm { get; set; } // arama terimi
}
