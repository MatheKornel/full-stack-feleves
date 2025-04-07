let gameState = null

document.getElementById('loadGame').addEventListener('click', async () => {
    const mapTextarea = document.getElementById('floatingTextarea').value
    
    const response = await fetch('http://localhost:5271/api/game/load', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(mapTextarea)
    })

    gameState = await response.json
    paintGameMap(gameState)
})

document.getElementById('stepBtn').addEventListener('click', async() => {
    if(!gameState) return;

    const moveInput = document.getElementById('moves').value

    const response = await fetch('http://localhost:5271/api/game/step', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            state: gameState,
            moves: moveInput
        })
    })

    gameState = await response.json
    paintGameMap(gameState)
})

function paintGameMap()
{

}
