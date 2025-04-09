namespace jateklepes_ellenorzo.Models
{
    public class GameState
    {
        public List<List<string>> Map { get; set; }
        public Position PlayerPosition { get; set; }
        public int CoinsCollected { get; set; }
        public bool Exploded { get; set; }
        public string Message { get; set; }
        public int CoinsCount { get; set; }
        public bool Win { get; set; }
    }
}
