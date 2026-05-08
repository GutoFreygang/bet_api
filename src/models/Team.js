const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
    name: String,
    stadiumName: String,
    city: String,
    players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }],
    games: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Game' }]
});

const Team = mongoose.model('Team', teamSchema);

module.exports = Team;