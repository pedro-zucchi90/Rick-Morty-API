import Personagem from "../models/rickModel.js";
import { buscar_personagem } from "../services/rickService.js";
import mongoose from "mongoose";

export async function postRick(req, res){
    try{
        const data = await buscar_personagem(req.params.id)
        if(!data) {
            return res.status(404).send("Personagem não encontrado")
        }
        
        const perso = new Personagem({
            id: data.id,
            name: data.name,
            status: data.status,
            species: data.species,
            gender: data.gender,
            location: data.location.name
        })

        await perso.save();
        return res.send(perso);
    } catch(error){
        console.error("Erro no postRick:", error);
        return res.status(500).send("Erro interno no servidor.");
    }
}

export async function getRick(req, res){
    try {
        const perso = await Personagem.find()
        return res.send(perso)
    } catch (error) {
        console.error("Erro no getRick:", error);
        return res.status(500).send("Erro interno no servidor.");
    }
}



export async function deleteRick(req, res){
    try { 
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).send("ID inválido para exclusão.");
        }

        const perso = await Personagem.findByIdAndDelete(id);

        if (!perso) {
            return res.status(404).send("Personagem não encontrado para exclusão.");
        }

        return res.send("Personagem deletado com sucesso");
    } catch (error) {
        console.error("Erro no deleteRick:", error);
        return res.status(500).send("Erro interno no servidor.");
    }
}