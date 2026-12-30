using System.Security.AccessControl;

namespace EticaretApi.Model.Entities;
 
public class BaseModel
{
    public int Id { get; set; }
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedDate { get; set; }
}
