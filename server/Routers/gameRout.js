const express=require('express')
const  router=express.Router()
const gameController=require('../controlers/gameController')

router.post('/', gameController.add)

module.exports=router
