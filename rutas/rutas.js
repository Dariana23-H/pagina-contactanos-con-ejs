import {Router} from "express"
const router = Router()

router.get("/", (req,res)=>{
	res.render("index") // interpreta el codigo o lo cambia de ejs a html 
})

router.get("/abc",(req,res)=>{ // rais del archivo rutas
	res.send("estas en abc") // mandar a la pantalla 
})

router.get("/contactanos",(req,res)=>{ 
	res.render("contactanos") 

export default router 