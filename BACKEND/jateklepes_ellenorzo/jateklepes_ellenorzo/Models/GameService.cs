using Microsoft.AspNetCore.Mvc;

namespace jateklepes_ellenorzo.Models
{
    public class GameService
    {
        public GameState Load(string mapTextarea)
        {
            string[] lines = mapTextarea.Split('\n');
            int rows = lines.Length;
            int cols = lines[0].Length;
            var map = new List<List<string>>();
            int coins = 0;
            Position pos = null;

            for (int i = 0; i < rows; i++)
            {
                string line = lines[i];
                List<string> row = new List<string>();
                for (int j = 0; j < cols; j++)
                {
                    string col = line[j].ToString();
                    row.Add(col);
                    if (col == "i")
                    {
                        pos = new Position { Row = i, Col = j };
                    }
                    if (col == "c")
                    {
                        coins++;
                    }
                }
                map.Add(row);
            }

            GameState gs = new GameState
            {
                Map = map,
                PlayerPosition = pos,
                CoinsCollected = 0,
                Exploded = false,
                Message = "Kezdődjön a játék!",
                CoinsCount = coins,
                Win = false
            };

            return gs;
        }

        public GameState StepValidation(GameState state, string move)
        {
            var directions = new Dictionary<string, (int dirRow, int dirCol)>
            {
                { "F", (-1, 0) },
                { "L", (1, 0) },
                { "J", (0, 1) },
                { "B", (0, -1) }
            };

            if (!directions.ContainsKey(move))
            {
                state.Message = "Ilyet nem léphetsz!";
                return state;
            }

            var delta = directions[move];
            var newRow = state.PlayerPosition.Row + delta.dirRow;
            var newCol = state.PlayerPosition.Col + delta.dirCol;
            if (newRow < 0 || newRow >= state.Map.Count || newCol < 0 || newCol >= state.Map[0].Count)
            {
                state.Message = "Kiléptél a pályáról!";
                return state;
            }

            var target = state.Map[newRow][newCol];
            if (target == "x")
            {
                state.Exploded = true;
                state.Map[state.PlayerPosition.Row][state.PlayerPosition.Col] = ".";
                state.PlayerPosition.Row = newRow;
                state.PlayerPosition.Col = newCol;
                state.Message = "Felrobbantál, GAME OVER!";
                return state;
            }

            if (target == "c")
            {
                state.CoinsCollected++;
                state.Message = "Coin felvéve!";
            }
            else
            {
                state.Message = "Sikeres lépés!";
            }

            if (state.CoinsCollected == state.CoinsCount)
            {
                state.Win = true;
                state.Message = "GRATULÁLOK NYERTÉL!";
            }

            state.Map[state.PlayerPosition.Row][state.PlayerPosition.Col] = ".";
            state.PlayerPosition.Row = newRow;
            state.PlayerPosition.Col = newCol;
            state.Map[newRow][newCol] = "i";

            return state;
        }

        public GameState StepApply(GameState state, string steps)
        {
            var moves = steps.Split(',');
            foreach (var move in moves)
            {
                if (state.Exploded)
                {
                    break;
                }
                else if (state.Win)
                {
                    break;
                }
                state = StepValidation(state, move.ToUpper());
            }
            return state;
        }
    }
}
