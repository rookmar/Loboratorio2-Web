using Microsoft.EntityFrameworkCore;
using PersonasApi.Models;

namespace PersonasApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Persona> Persons => Set<Persona>();
        public DbSet<Order> Orders => Set<Order>();
        public DbSet<OrderDetail> OrderDetails => Set<OrderDetail>();
  
        public DbSet<Item> Items => Set<Item>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {


            modelBuilder.Entity<Order>()
                .HasMany(t => t.OrderDetails)
                .WithOne(t => t.Order)
                .HasForeignKey(t => t.OrderId);

            modelBuilder.Entity<Item>()
                .HasMany(t => t.OrderDetails)
                .WithOne(t => t.Item)
                .HasForeignKey(t => t.ItemId);

            modelBuilder.Entity<Persona>()
                .HasMany(t => t.Orders)
                .WithOne(t => t.Persona)
                .HasForeignKey(t => t.PersonId);
        }
    }
}
