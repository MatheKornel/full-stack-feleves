using jateklepes_ellenorzo.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace jateklepes_ellenorzo.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GameController : ControllerBase
    {
        private readonly GameService gs;
        public GameController()
        {
            gs = new GameService();
        }

        [HttpPost("load")]
        public IActionResult LoadGame([FromBody] string mapTextarea)
        {
            var state = gs.Load(mapTextarea);
            return Ok(state);
        }

        [HttpPost("step")]
        public IActionResult StepGame([FromBody] StepRequest request)
        {
            var newstate = gs.StepApply(request.CurrentState, request.Move);
            return Ok(newstate);
        }
    }
}
