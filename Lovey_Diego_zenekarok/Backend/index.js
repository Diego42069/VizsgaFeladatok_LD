const mysql = require("mysql2")
const express = require("express")

const app = express()

app.use(express.json())

const db = mysql.createConnection({

    host: "localhost",
    user:"root",
    password:"",
    port: 3307,
    database:"rock_zenekarok_70s"
})

db.connect ((err) =>{
    if (err){
      console.log("Sikertelen adatbázis kapcsolat", err)  
    }
    else{
        console.log("Sikeres adatbázis kapcsolat")
    }
})

app.get("/zenekarok",(req,res)=>{

    db.query("SELECT * FROM zenekarok",(err,result)=>{

        if(err){
            return res.status(500).json({
            err : "Szerver hib"
            })
            
        }
        else{
            return res.status(200).json({
                result
            })
        }
    })

})

app.post("/ujzenekar",(req,res)=>{

const {id,nev,stilus_id,orszag,varos,aktiv_evek,tagok,legsikeresebb_album,kep_url}=req.body
if (!id ||!nev ||!stilus_id ||!orszag||!varos ||!aktiv_evek||!tagok ||!legsikeresebb_album ||!kep_url ) {

    return res.status(400).json({
        message : "A név megadása kötelező"
    })

        
}
db.query("INSERT INTO zenekarok(id,nev,stilus_id,orszag,varos,aktiv_evek,tagok,legsikeresebb_album,kep_url) VALUES(?,?,?,?,?,?,?,?,?)", [id,nev,stilus_id,orszag,varos,aktiv_evek,tagok,legsikeresebb_album,kep_url],(err,result)=>{


    if(err){
        return res.status(400).json({
         err : "Szerverhiba"
        })
        
     }
     else{
         return res.status(201).json({
           id: result.insertId
         })
     }
} )

})

app.get("/stilusok",(req,res)=>{

    db.query("SELECT stilus_neve FROM stilusok",(err,result) =>{
        if(err){
            return res.status(500).json({
            err : "Szerver hiba"
            })
            
        }
        else{
            return res.status(200).json({
                result
            })
        }
    })
})

app.listen(3000,()=>{

    console.log("Fut a szerver")
})