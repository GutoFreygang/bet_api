const Player = require('../models/Player');

async function getAllPlayers(req, res){
    const players = await Player.find({});
    res.json(players);
}

async function createPlayer(req, res){
    const data = req.body;
    await Player.create(data);
    res.status(201).json({message: 'Player created'});
}

async function updatePlayer(req, res){
    const {id} = req.params;
    const data = req.body;
    const player = await Player.findByIdAndUpdate(id, data);

    if(player){
        res.json({message: 'Player updated'});
    } else {
        res.status(404).json({message: 'Player not found'});
    }
}

async function deletePlayer(req, res){
    const {id} = req.params;
    const player = await Player.findByIdAndDelete(id);

    if(player){
        res.json({message: 'Player deleted'});
    } else {
        res.status(404).json({message: 'Player not found'});
    }
}

module.exports = {
    getAllPlayers,
    createPlayer,
    updatePlayer,
    deletePlayer
};