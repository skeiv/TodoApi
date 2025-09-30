using Microsoft.EntityFrameworkCore;

namespace TodoAppApi.Models
{
    public class TodoContext : DbContext
    {
        public TodoContext(DbContextOptions<TodoContext> options) : base(options)
        {
        }

        public DbSet<TodoItem> TodoItems { get; set; }
        public DbSet<ItemCategory> ItemCategories { get; set; }
    }
}
