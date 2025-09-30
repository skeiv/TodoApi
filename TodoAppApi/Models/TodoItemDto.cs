using System.Text.Json.Serialization;

namespace TodoAppApi.Models
{
    public class TodoItemDto
    {
        public long Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public bool IsComplete { get; set; }
        public long? CategoryId { get; set; }
        public string? CategoryName { get; set; }
    }
}
