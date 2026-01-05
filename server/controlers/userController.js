const User = require('../model/User')
const add = async (req, res) => {
    const { name } = req.body
    if (!name)
        return res.status(400).json({ message: 'name is required' });
    const user =await User.create({ name })
    if (!user)
        return res.status(400).json({ message: 'Invalid user received' });
    res.json(user)
    }

module.exports = { add }