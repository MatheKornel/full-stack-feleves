let gameState = null

//Alap pálya gyors betöltése a textarea-ba
function defLoad()
{
    const mapTextarea = document.getElementById('floatingTextarea')
    mapTextarea.value = 'xx---c--\n----x---\nxx--x---\n---cx---\n------i-\nc--xxx--\n-xxxx---'
}

//Játéktér betöltéséért felelő POST api metódus -> elküldi a textarea tartalmát a backendnek, ha az megfelelő
async function load() {
    const mapTextarea = document.getElementById('floatingTextarea').value
    
    if (!isValidInput(mapTextarea)) {
        alert('Hibás pályaformátum!')
        return
    }

    const response = await fetch('http://localhost:5271/api/game/load', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(mapTextarea)
    })

    gameState = await response.json()
    paintGameMap(gameState)
}


//Lépésért felelő POST api metódus -> elküldi az input mező értékét a backendnek, ha a játéktér nem üres
async function step() {
    if(!gameState) return;
    
    const moveInput = document.getElementById('moves')

    const response = await fetch('http://localhost:5271/api/game/step', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            CurrentState: gameState,
            Move: moveInput.value
        })
    })

    gameState = await response.json()
    paintGameMap(gameState)

    moveInput.value = ''
    moveInput.focus()
}


//A bemeneti játéktér (textarea) vizsgálata -> egyenlőek-e a sorok, illetve megfelelő karakterek vannak-e benne megfelelő mennyiségben
//Ha nem felel meg a kritériumoknak, nem lesz elküldve a backendnek
function isValidInput(maptxt)
{
    let lines = maptxt.split('\n')
    let check = lines[0].length
    let c_count = 0
    let i_count = 0

    for (let i = 0; i < lines.length; i++) {
        if(lines[i].length != check){
            return false
        }
        else
        {
            let row = lines[i]
            for (let j = 0; j < row.length; j++) {
                if (row[j] != 'x' && row[j] != '-' && row[j] != 'c' && row[j] != 'i') {
                    return false
                }
                if (row[j] == 'i') {
                    i_count++
                }
                if (row[j] == 'c') {
                    c_count++
                }
            }
        }
    }
    if (i_count != 1 || c_count == 0) {
        return false
    }
    return true
}


//Maga a játéktér kirajzolása táblázatba, képekkel, illetve a statok megjelenítése
function paintGameMap(state)
{
    document.getElementById('loadPlaceHolder').style.display = 'none'
    let table = document.getElementById('gameScene')
    table.innerHTML = ''
    let map = state.map
    let row_count = state.map[0].length

    if (state.exploded) {
        let nuke = document.createElement('img')
        nuke.style.width = 60 * row_count + 'px'
        nuke.src = '/FRONTEND/images/nuke.png'
        table.appendChild(nuke)
        document.getElementById('coins').innerHTML = 'Coinok: ' + state.coinsCollected
        document.getElementById('message').innerHTML = 'Üzenet: ' + state.message
    }
    else if(state.win){
        let win = document.createElement('img')
        win.style.width = 60 * row_count + 'px'
        win.src = '/FRONTEND/images/win.jpg'
        table.appendChild(win)
        document.getElementById('coins').innerHTML = 'Coinok: ' + state.coinsCollected
        document.getElementById('message').innerHTML = 'Üzenet: ' + state.message
    }
    else{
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
