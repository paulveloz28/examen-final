import { useEffect, useState } 
from "react"; 
import "./JugadorList.css"; 
import JugadorCard 
from "./JugadorCard"; 

function JugadorList({ actualizarTotal }) { 
    
    const [jugadores, setJugadores] = useState([]); 
    const [cargando, setCargando] = useState(true); 
    const [error, setError] = useState(false); useEffect(() => { 
    const obtenerJugadores = async () => { 
        try { 
        const respuesta = await fetch( "https://jugadores.up.railway.app/players" 

        ); 
        
        if (!respuesta.ok) { 
            throw new Error("Error"); } 
            
    const datos = await respuesta.json(); 
        setJugadores(datos.data); 
        actualizarTotal(datos.data.length); 

    } catch (e) { setError(true); 

    } finally { setCargando(false); 

    } }; 
    
    obtenerJugadores(); 

      }, []); 
      
    if (cargando) { 
        
        return <h2>Cargando jugadores...</h2>; 
    } 
    
    if (error) { 
        return <h2>Error al cargar la información.</h2>; 
    } 
    
    if (jugadores.length === 0) { 
        return <h2>No existen jugadores.</h2>; 
    
      } return ( <section className="contenedor"> 
      {jugadores.map((jugador)=>( <JugadorCard 
      key={jugador.id} 
      jugador={jugador} /> ))} 
      </section> ); } 
      
export default JugadorList;