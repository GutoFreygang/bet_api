const User = require('../models/User');

async function getAllUsers(req, res) {
    const users = await User.find({});
    res.json(users);
}

async function createUser(req, res) {
    const data = req.body;
    await User.create(data);
    res.status(201).json({ message: 'User created' });
}

async function updateUser(req, res) {
    const { id } = req.params;
    const data = req.body;
    const user = await User.findByIdAndUpdate(id, data);
    
    if (user) {
        res.json({ message: 'User updated' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
}

async function deleteUser(req, res) {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    
    if (user) {
        res.json({ message: 'User deleted' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
}

module.exports = {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser
};