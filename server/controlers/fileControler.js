const fs=require('fs')
const path=require('path')
const {format}=require('date-fns')
const add = async (req, res) => {
    console.log("ghgh");
    const {name1,steps1,win1,name2,steps2,win2}=req.body
    const date=format(new Date(), 'yyyy-MM-dd HH:mm:ss')
  fs.appendFile(path.join(__dirname,'file','game.txt'),`User1:${name1} Steps:${steps1} Win:${win1}\nUser2:${name2} Steps:${steps2} Win:${win2}\nDate:${date}\n----------------------------------------------\n`,(err)=>{
    if (err) throw err
  res.send("נוסף לקובץ")
  })
  
    }

module.exports = { add }