using System.ComponentModel.DataAnnotations;

namespace TodoAppApi.Models
{
    public class TodoItem
    {
        public long Id { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Name { get; set; } = string.Empty;
        
        public bool IsComplete { get; set; }
        
        public long? CategoryId { get; set; }
    }
}
