import axios from 'axios'

function buscar_personagem(id){
    return axios.get(`https://rickandmortyapi.com/api/character/${id}`)
        .then(response => response.data)
        .catch(error => console.error(error));
}

export { buscar_personagem }