const Game = require('../models/Game');

async function getAllGames(req, res){
    const games = await Game.find({});
    res.json(games);
}

async function createGame(req, res){
    const data = req.body;
    await Game.create(data);
    res.status(201).json({message: 'Game created'});
}

async function updateGame(req, res){
    const {id} = req.params;
    const data = req.body;
    const Ggame = await Game.findByIdAndUpdate(id, data);

    if (game){
        res.json({ message: 'Game updated' });
    } else {
        res.status(404).json({message: 'Game not found'});
    }
}

async function deleteGame(req, res){
    const {id} = req.params;
    const game = await Game.findByIdAndDelete(id);

    if(game){
        res.json({message: 'Game deleted'});
    } else {
        res.status(404).json({message: 'Game not found'});
    }
}

module.exports = {
    getAllGames,
    createGame,
    updateGame,
    deleteGame
};