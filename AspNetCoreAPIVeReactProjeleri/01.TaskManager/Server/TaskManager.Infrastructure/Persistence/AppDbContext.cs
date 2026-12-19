using Microsoft.EntityFrameworkCore;
using TaskManager.Domain.Entities;

namespace TaskManager.Infrastructure.Persistence;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

    public DbSet<TaskItem> Tasks { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<Subtask> Subtasks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder
            .Entity<TaskItem>()
            .HasOne(t => t.Category) // TaskItem!ın bir tane categorisi var
            .WithMany(c => c.Tasks) // bir categorinin çok ıtem var
            .HasForeignKey(t => t.CategoryId) // TaskItem'da foreign key Categoryid
            .OnDelete(DeleteBehavior.SetNull); // Category silinince TaskItem.CategoryId = null olacak

        modelBuilder
            .Entity<Subtask>()
            .HasOne(s => s.TaskItem)
            .WithMany(t => t.Subtasks)
            .HasForeignKey(s => s.TaskItemId)
            .OnDelete(DeleteBehavior.Cascade); // TaskItem silinince Subtasklar'da silinecek
    }
}
