import express from "express"
import ejs from "ejs"
import rutas from "./rutas/rutas.js" 

const app=express() //declarar una variable
app.set("view engine","ejs")
app.use("/", rutas)

const PORT=process.env.PORT || 3000 // recibimos la variable con que se inicia el servidor
app.listen(3000, function(){
	console.log("servidor en http://localhost: "+PORT)
});