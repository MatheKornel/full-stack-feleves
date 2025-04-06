namespace jateklepes_ellenorzo.Models
{
    public class GameState
    {
        public string[,] Map { get; set; }
        public Position PlayerPosition { get; set; }
        public int CoinsCollected { get; set; }
        public bool Exploded { get; set; }
        public string Message { get; set; }
    }
}
