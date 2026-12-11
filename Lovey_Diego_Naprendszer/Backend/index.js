const express = require('express')
const mysql = require('mysql2')
const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({

    host:"localhost",
    user:"root",
    password:"",
    port: 3307,
    database:"naprendszer"


})

db.connect((err) =>{

    if(err){
        console.log("sikertelen adatbázis csatlakozás",err)
    }
    else{
        console.log("sikeres adatbázis kapcs")
    }
})

app.get("/bolygok", (req,res) =>{

    db.query("SELECT * FROM bolygok",(err,result)=>{

        if(err){
           return res.status(500).json({
            err : "Szerverhiba"
           })
           
        }
        else{
            return res.status(200).json({
                result
            })
        }
    })
})

app.delete("/torles/:id",(req,res) =>{
    
    const {id} = req.params
    db.query("DELETE from bolygok WHERE bolygo_id = ?",[id], (err,result)=>{
        if(err){
            return res.status(500).json({
             err : "Szerverhiba"
            })
            
         }
         else{
             return res.status(200).json({
                message : "Sikeres törlés",
                 result
             })
         }
        
    })
})
console.log("UJBOLYGO ROUTE BETOLTVE")
app.post("/proba", (req,res) => {
    res.json({
        message: "ok"
    })
})
app.post("/ujbolygo", (req,res)=> {

    const {neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,fold_tavolsag,
        leiras,url} = req.body


        if (!neve ||!tipus_id ||!tomeg ||!egyenlitori_sugar||!holdak_szama ||!nap_tavolsag ||!fold_tavolsag ||!leiras ||!url ) {

            return res.status(400).json({
                message : "A név megadása kötelező"
            })
        }
        db.query("INSERT INTO bolygok (neve,tipus_id,tomeg,egyenlitori_sugar,holdak_szama,nap_tavolsag,fold_tavolsag,leiras,url)   VALUES(?,?,?,?,?,?,?,?,?)",[neve,tipus_id,tomeg,egyenlitori_sugar,holdak_szama,nap_tavolsag,fold_tavolsag,leiras,url], (err,result)=>{

            if(err){
                return res.status(500).json({
                 err : "Szerverhiba"
                })
                
             }
             else{
                 return res.status(201).json({
                   id: result.insertId
                 })
             }
        })
})
app.get("/tipusok",(req,res)=>{

    db.query("SELECT * FROM bolygo_tipusok",(err,result)=>{

        if(err){
            return res.status(500).json({
             err : "Szerverhiba"
            })
            
         }
         else{
            return res.status(200).json({
               message : "Sikeres törlés",
                result
            })
        }
    })
})

app.listen(3000, ()=> {
    console.log("Szerver fut a 3000-es porton")
})