using jateklepes_ellenorzo.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace jateklepes_ellenorzo.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GameController : ControllerBase
    {
        [HttpPost("load")]
        public IActionResult LoadGame([FromBody] GameRequest request)
        {
            string[] lines = request.MapTextarea.Split('\n');
            int rows = lines.Length;
            int cols = lines[0].Length;
            string[,] map = new string[rows, cols];
            Position pos = null;

            for (int i = 0; i < rows; i++)
            {
                string line = lines[i];
                for (int j = 0; j < cols; j++)
                {
                    map[i, j] = line[j].ToString();
                    if (map[i, j] == "i")
                    {
                        pos = new Position { Row = i, Col = j };
                    }
                }
            }

            GameState gs = new GameState
            {
                Map = map,
                PlayerPosition = pos,
                CoinsCollected = 0,
                Exploded = false,
                Message = "Kezdődjön a játék!"
            };

            return Ok(gs);
        }
    }
}
