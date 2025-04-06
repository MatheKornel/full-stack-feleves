using Microsoft.AspNetCore.Mvc;

namespace jateklepes_ellenorzo.Models
{
    public class GameService
    {
        public GameState LoadGame([FromBody] GameRequest gamereq)
        {
            string[] lines = gamereq.MapTextarea.Split('\n');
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

            return gs;
        }

        public GameState Step([FromBody] StepRequest stepreq)
        {
            GameState state = stepreq.CurrentState;
            string[] move = stepreq.Move.Split(',');

            int idx = 0;
            while (idx < move.Length)
            {

            }
        }
    }
}
