
let formulario = document.querySelector('.formulario')
let inputNome = document.querySelector('.input-conteudo')
let nomes = document.querySelector('.nomes')

async function buscarPersonagens(nomeDigitado) {
    const url = `https://api.disneyapi.dev/character?name=${nomeDigitado}`

    try {
        let response = await fetch(url)
        let json = await response.json()

        let personagens = json.data

        if (personagens.length > 0) {
            personagens.forEach(personagem => {
                nomes.innerHTML += `
                    <div class="card-personagem">
                        <h2>${personagem.name}</h2>
                        <img src="${personagem.imageUrl}" width="180">

                        <p><strong>Filmes:</strong> ${personagem.films.join(", ") || "Nenhum"}</p>
                        <p><strong>Séries:</strong> ${personagem.tvShows.join(", ") || "Nenhuma"}</p>
                        <p><strong>Jogos:</strong> ${personagem.videoGames.join(", ") || "Nenhum"}</p>
                    </div>
                `
            })
        } else {
            nomes.innerHTML = `<p>Personagem não encontrado</p>`
        }

    } catch (e) {
        nomes.innerHTML = `<p>Erro ao buscar personagem</p>`
    }
}

formulario.addEventListener('submit', (e) => {
    e.preventDefault()
    nomes.innerHTML = ''
    buscarPersonagens(inputNome.value)
})
