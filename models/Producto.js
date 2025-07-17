import mongoose from "mongoose"

const productoSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    precio: {type: Number, required: true},
})


export default mongoose.models.Producto ||  mongoose.model("Producto",productoSchema)