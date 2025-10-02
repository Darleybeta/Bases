import { useState } from "react";
import Sesion from "../componentes/Sesion";

export default function Inicio ({}){
  const [Usuario,setUsuario]=useState('')
  const [Contraseña,setContraseña]=useState('')

  const handleSubmit=async(e)=>{
    e.preventDefault()
    const data={
      usuario:Usuario,
      contraseña:Contraseña
    }
    try{
      const res = await fetch('http://localhost:8000/crear',{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify(data)
      })
      if(res.ok){
        const resData=await res.json()
        alert(resData.message)
        setContraseña('')
        setUsuario('')
      }
    }
    catch(err){
      console.log(err)
      
    }
  }
    return (
      <Sesion
      handleSubmit={handleSubmit}
      setContraseña={setContraseña}
      setUsuario={setUsuario}
      />
    )
}
