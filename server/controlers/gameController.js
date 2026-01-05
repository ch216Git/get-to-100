const Game = require('../model/Game')
const add = async (req, res) => {
    console.log("asddf");
    const {_id}=req.body
    if (!_id)
        return res.status(400).json({ message: 'id is required' });
    const start = Math.floor(Math.random() * 99)+1
    const end = Math.floor(Math.random() * 51)+100
    const game =await Game.create({ user:_id,start,end })
    res.json(game)
    }

module.exports = { add }