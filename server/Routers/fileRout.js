const express=require('express')
const  router=express.Router()
const fileController=require('../controlers/fileControler')

router.post('/', fileController.add)

module.exports=router
