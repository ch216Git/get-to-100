const express=require('express')
const  router=express.Router()
const userController=require('../controlers/userController')

router.post('/', userController.add)

module.exports=router
