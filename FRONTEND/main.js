let gameState = null

document.getElementById('loadGame').addEventListener('click', async () => {
    const mapTextarea = document.getElementById('floatingTextarea').value
    
    const response = await fetch('http://localhost:5271/api/game/load', {
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify(mapTextarea)
    })

    gameState = await response.json
    paintGameMap(gameState)
    console.log(response.json)
})

function paintGameMap()
{

}
