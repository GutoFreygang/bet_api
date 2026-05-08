const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
    date: Date,
    homeTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    awayTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    homeScore: Number,
    awayScore: Number,
    stadium: String
});

const Game = mongoose.model('Game', gameSchema);

module.exports = Game;