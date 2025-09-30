using Microsoft.AspNetCore.Mvc;

namespace TodoApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ItemCategoriesController : ControllerBase
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;

        public ItemCategoriesController(HttpClient httpClient, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _configuration = configuration;
        }

        private string GetApiBaseUrl()
        {
            return _configuration["ApiBaseUrl"] ?? "http://localhost:5267";
        }

        [HttpGet]
        public async Task<IActionResult> GetItemCategories()
        {
            try
            {
                var response = await _httpClient.GetAsync($"{GetApiBaseUrl()}/api/ItemCategories");
                var content = await response.Content.ReadAsStringAsync();
                return Content(content, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetItemCategory(long id)
        {
            try
            {
                var response = await _httpClient.GetAsync($"{GetApiBaseUrl()}/api/ItemCategories/{id}");
                var content = await response.Content.ReadAsStringAsync();
                return Content(content, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpPost]
        public async Task<IActionResult> PostItemCategory([FromBody] object category)
        {
            try
            {
                var json = System.Text.Json.JsonSerializer.Serialize(category);
                var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
                var response = await _httpClient.PostAsync($"{GetApiBaseUrl()}/api/ItemCategories", content);
                var responseContent = await response.Content.ReadAsStringAsync();
                return Content(responseContent, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutItemCategory(long id, [FromBody] object category)
        {
            try
            {
                var json = System.Text.Json.JsonSerializer.Serialize(category);
                var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
                var response = await _httpClient.PutAsync($"{GetApiBaseUrl()}/api/ItemCategories/{id}", content);
                var responseContent = await response.Content.ReadAsStringAsync();
                return Content(responseContent, "application/json");
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteItemCategory(long id)
        {
            try
            {
                var response = await _httpClient.DeleteAsync($"{GetApiBaseUrl()}/api/ItemCategories/{id}");
                return StatusCode((int)response.StatusCode);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }
    }
}
