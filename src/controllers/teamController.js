const Team = require('../models/Team');

async function getAllTeams(req, res){
    const teams = await Team.find({});
    res.json(teams);
}

async function createTeam(req, res){
    const data = req.body;
    await Team.create(data);
    res.status(201).json({ message: 'Team created' });
}

async function updateTeam(req, res){
    const { id } = req.params;
    const data = req.body;
    const team = await Team.findByIdAndUpdate(id, data);

    if (team){
        res.json({ message: 'Team updated' });
    } else {
        res.status(404).json({ message: 'Team not found' });
    }
}

async function deleteTeam(req, res){
    const { id } = req.params;
    const team = await Team.findByIdAndDelete(id);

    if (team){
        res.json({ message: 'Team deleted' });
    } else {
        res.status(404).json({ message: 'Team not found' });
    }
}

module.exports = {
    getAllTeams,
    createTeam,
    updateTeam,
    deleteTeam
};