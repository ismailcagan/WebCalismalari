using EticaretApi.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace ETicaretApi.DataAccess.Persistence;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

    /*
    
    Set<T>() Metodunun Görevleri
    
    • Tablo Temsilcisi Üretir: EF Core'a "Bana Product varlığına karşılık gelen veritabanı tablosunu (yani DbSet<Product> nesnesini) getir" komutunu verir.
    • Ekleme ve Sorgulama Yapar: Generic Repository yapınızda kullandığınız _context.Set<T>() ile birebir aynı metottur; Products.Add(...) veya Products.ToListAsync() dediğinizde sorguların bu tablo üzerinden çalışmasını sağlar.
    • Null Uyarılarını Önler: Klasik { get; set; } yazıldığında C# derleyicisi "Bu özellik başlangıçta null olabilir" uyarısı (CS8618) verir. Set<Product>() doğrudan EF Core'un kendi metodunu çağırdığı için nesne hiçbir zaman null dönmez ve ekstra = null!; yazmanıza gerek kalmaz.
    Özetle: get { return Set<Product>(); } kodu, dışarıdan context.Products çağrıldığında EF Core'un Set<Product>() metodunu çalıştırıp o tabloyu sana teslim etmesini sağlar.
    */
    public DbSet<Category> Categories
    {
        get { return Set<Category>(); }
    }
    public DbSet<Product> Products => Set<Product>();
    public DbSet<ProductImage> ProductImages => Set<ProductImage>();
    public DbSet<Tag> Tags => Set<Tag>();
    public DbSet<ProductTag> ProductTags => Set<ProductTag>();
    public DbSet<Cart> Carts => Set<Cart>();
    public DbSet<CartItem> CartItems => Set<CartItem>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<Address> Addresses => Set<Address>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ── Category → Product (1:N, Restrict) ─────────────────────
        // Bir kategori silinmek istendiğinde, ona bağlı ürünler varsa engellenir.
        modelBuilder
            .Entity<Product>()
            .HasOne(p => p.Category)
            .WithMany(c => c.Products)
            .HasForeignKey(p => p.CategoryId)
            .OnDelete(DeleteBehavior.Restrict);

        // ── Product → ProductImage (1:N, Cascade) ──────────────────
        // Ürün silinince görselleri de silinir.
        modelBuilder
            .Entity<ProductImage>()
            .HasOne(pi => pi.Product)
            .WithMany(p => p.ProductImages)
            .HasForeignKey(pi => pi.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        // ── Product ↔ Tag (N:N, ProductTag ara tablo) ──────────────
        // Composite unique index: aynı ürün-etiket çifti iki kez olamaz.
        modelBuilder
            .Entity<ProductTag>()
            .HasIndex(pt => new { pt.ProductId, pt.TagId })
            .IsUnique();

        modelBuilder
            .Entity<ProductTag>()
            .HasOne(pt => pt.Product)
            .WithMany(p => p.productTags)
            .HasForeignKey(pt => pt.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder
            .Entity<ProductTag>()
            .HasOne(pt => pt.Tag)
            .WithMany(t => t.ProductTags)
            .HasForeignKey(pt => pt.TagId)
            .OnDelete(DeleteBehavior.Cascade);

        // ── Cart → CartItem (1:N, Cascade) ─────────────────────────
        // Sepet silinince kalemleri de silinir.
        modelBuilder
            .Entity<CartItem>()
            .HasOne(ci => ci.Cart)
            .WithMany(c => c.CartItems)
            .HasForeignKey(ci => ci.CartId)
            .OnDelete(DeleteBehavior.Cascade);

        // ── CartItem → Product (N:1, Restrict) ─────────────────────
        // Ürün silinmek istendiğinde, sepette varsa engellenir.
        modelBuilder
            .Entity<CartItem>()
            .HasOne(ci => ci.Product)
            .WithMany()
            .HasForeignKey(ci => ci.ProductId)
            .OnDelete(DeleteBehavior.Restrict);

        // ── Order → OrderItem (1:N, Cascade) ───────────────────────
        // Sipariş silinince kalemleri de silinir.
        modelBuilder
            .Entity<OrderItem>()
            .HasOne(oi => oi.Order)
            .WithMany(o => o.OrderItems)
            .HasForeignKey(oi => oi.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        // ── OrderItem → Product (N:1, Restrict) ────────────────────
        // Ürün silinmek istendiğinde, siparişte varsa engellenir.
        modelBuilder
            .Entity<OrderItem>()
            .HasOne(oi => oi.Product)
            .WithMany()
            .HasForeignKey(oi => oi.ProductId)
            .OnDelete(DeleteBehavior.Restrict);

        // ── Order → Address (N:1, SetNull) ─────────────────────────
        // Adres silinince siparişin ShippingAddressId'si null olur.
        modelBuilder
            .Entity<Order>()
            .HasOne(o => o.ShippingAddress)
            .WithMany()
            .HasForeignKey(o => o.ShippingAddressId)
            .OnDelete(DeleteBehavior.SetNull);

        // ── Benzersiz alanlar ──────────────────────────────────────
        // Ürün SKU benzersiz.
        modelBuilder.Entity<Product>().HasIndex(p => p.SKU).IsUnique();

        // Sipariş numarası benzersiz.
        modelBuilder.Entity<Order>().HasIndex(o => o.OrderNumber).IsUnique();
    }
}
