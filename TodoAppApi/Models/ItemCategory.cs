using System.ComponentModel.DataAnnotations;

namespace TodoAppApi.Models
{
    public class ItemCategory
    {
        public long Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string? Description { get; set; }
    }
}
