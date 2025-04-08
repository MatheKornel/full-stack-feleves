let gameState = null

document.getElementById('loadGame').addEventListener('click', async () => {
    const mapTextarea = document.getElementById('floatingTextarea').value
    
    const response = await fetch('http://localhost:5271/api/game/load', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(mapTextarea)
    })

    gameState = await response.json()
    paintGameMap(gameState)
})
//console.log(gameState.map)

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

    gameState = await response.json()
    paintGameMap(gameState)
})

function paintGameMap(state)
{
    document.getElementById('loadPlaceHolder').value = ''
    let table = document.getElementById('gameScene')
    table.innerHTML = ''
    let map = state.map

    for (let row = 0; row < map.length; row++) {
        let tr = document.createElement('tr')

        for (let col = 0; col < map[row].length; col++) {
            let td = document.createElement('td')
            td.classList.add('scenetd')
            if (map[row][col] == '-') {
                td.classList.add('canstep')
            }
            else if (map[row][col] == 'x') {
                td.classList.add('trap')
            }
            else if (map[row][col] == 'i') {
                td.classList.add('character')
            }
            else if (map[row][col] == 'c') {
                td.classList.add('coin')
            }
            tr.appendChild(td)
        }
        table.appendChild(tr)
    }
}
