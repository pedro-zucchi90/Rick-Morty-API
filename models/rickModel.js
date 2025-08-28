import mongoose from "mongoose"

const Personagem = mongoose.model('personagem',{
    id: Number,
    name: String,
    status: String,
    species: String,
    gender: String,
    location: String
})

export default Personagem