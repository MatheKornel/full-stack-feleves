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

document.getElementById('stepBtn').addEventListener('click', async() => {
    if(!gameState) return;

    const moveInput = document.getElementById('moves').value

    const response = await fetch('http://localhost:5271/api/game/step', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            CurrentState: gameState,
            Move: moveInput
        })
    })

    gameState = await response.json()
    paintGameMap(gameState)
})

function paintGameMap(state)
{
    document.getElementById('loadPlaceHolder').style.display = 'none'
    let table = document.getElementById('gameScene')
    table.innerHTML = ''
    let map = state.map
    if (state.exploded) {
        let nuke = document.createElement('img')
        nuke.classList.add('nuke')
        nuke.src = '/FRONTEND/images/nuke.png'
        table.appendChild(nuke)
        document.getElementById('coins').innerHTML = 'Coinok: ' + state.coinsCollected
        document.getElementById('message').innerHTML = 'Üzenet: ' + state.message
    }
    else if(state.win)
    {
        document.getElementById('coins').innerHTML = 'Coinok: ' + state.coinsCollected
        document.getElementById('message').innerHTML = 'Üzenet: ' + state.message
    }
    else
    {
        for (let row = 0; row < map.length; row++) {
            let tr = document.createElement('tr')
    
            for (let col = 0; col < map[row].length; col++) {
                let td = document.createElement('td')
                if (map[row][col] == '-' || map[row][col] == 'x') {
                    let image = document.createElement('img')
                    image.classList.add('cells')
                    image.src = '/FRONTEND/images/grass.png'
                    td.appendChild(image)
                }
                else if (map[row][col] == 'i') {
                    let image = document.createElement('img')
                    image.classList.add('cells')
                    image.src = '/FRONTEND/images/character.png'
                    td.appendChild(image)
                }
                else if (map[row][col] == 'c') {
                    let image = document.createElement('img')
                    image.classList.add('cells')
                    image.src = '/FRONTEND/images/coin.png'
                    td.appendChild(image)
                }
                else if (map[row][col] == '.') {
                    let image = document.createElement('img')
                    image.classList.add('cells')
                    image.src = '/FRONTEND/images/dirt.png'
                    td.appendChild(image)
                }
                tr.appendChild(td)
            }
            table.appendChild(tr)
        }
        document.getElementById('coins').innerHTML = 'Coinok: ' + state.coinsCollected
        document.getElementById('message').innerHTML = 'Üzenet: ' + state.message
    }
}
