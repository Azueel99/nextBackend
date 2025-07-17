"use client"
import axios from 'axios'
import React, { useEffect, useState } from 'react'

 const ProductosPage = () => {
    const [productos,setProductos] = useState([])
    const [nombre,setNombre] = useState("")
    const [precio, setPrecio] = useState("")


    const cargarProductos = async() => {
        const resp = await axios.get("/api/productos")
        setProductos(resp.data)
        
    }

    const agregarProducto = async() => {
        const resp = await axios.post("/api/productos",
            {nombre, precio}
        )
        console.log(resp)
    }


    useEffect(() => {
      cargarProductos()
    }, [])
    

  return (
    <div>

        <h1>Lista de productos</h1>


        <input value={nombre} placeholder='Nombre' onChange={(e) => setNombre(e.target.value)}/>
        <input type='number' value={precio} placeholder='precio' onChange={(e) => setPrecio(e.target.value)}/>

        <button onClick={agregarProducto}>Agregar</button>


    <ul>
        {productos?.map((prod) => (
            <li key={prod._id}>
                {prod.nombre} - {prod.precio}
            </li>
        ))}
    </ul>     
    </div>
  )
}



 export default ProductosPage