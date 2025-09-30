using Microsoft.AspNetCore.Mvc;

namespace TodoApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TodoItemsController : ControllerBase
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;

        public TodoItemsController(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _configuration = configuration;
        }

        private string GetApiBaseUrl()
        {
            return _configuration["ApiBaseUrl"] ?? "http://localhost:5267";
        }

        [HttpGet]
        public async Task<IActionResult> GetTodoItems()
        {
            try
            {
                var response = await _httpClient.GetAsync($"{GetApiBaseUrl()}/api/TodoItems");
                var content = await response.Content.ReadAsStringAsync();
                return Content(content, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetTodoItem(long id)
        {
            try
            {
                var response = await _httpClient.GetAsync($"{GetApiBaseUrl()}/api/TodoItems/{id}");
                var content = await response.Content.ReadAsStringAsync();
                return Content(content, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpPost]
        public async Task<IActionResult> PostTodoItem([FromBody] object item)
        {
            try
            {
                var json = System.Text.Json.JsonSerializer.Serialize(item);
                var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
                var response = await _httpClient.PostAsync($"{GetApiBaseUrl()}/api/TodoItems", content);
                var responseContent = await response.Content.ReadAsStringAsync();
                return Content(responseContent, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutTodoItem(long id, [FromBody] object item)
        {
            try
            {
                var json = System.Text.Json.JsonSerializer.Serialize(item);
                var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
                var response = await _httpClient.PutAsync($"{GetApiBaseUrl()}/api/TodoItems/{id}", content);
                var responseContent = await response.Content.ReadAsStringAsync();
                return Content(responseContent, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTodoItem(long id)
        {
            try
            {
                var response = await _httpClient.DeleteAsync($"{GetApiBaseUrl()}/api/TodoItems/{id}");
                return StatusCode((int)response.StatusCode);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }
    }
}
