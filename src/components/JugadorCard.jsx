import "./JugadorCard.css"; 
const imagenRespaldo = "https://via.placeholder.com/250x300?text=Sin+Imagen"; 

function JugadorCard({ jugador }) { 
    return ( <div className="card"> 
        <img 
           src={jugador.photoUrl || imagenRespaldo} 
           alt={jugador.name} 
           onError={(e)=>{ e.target.src=imagenRespaldo; }} /> 
           <h2>{jugador.name}</h2> 
           <p> 
             <strong>Club:</strong> {jugador.currentClub || "No disponible"} 
           </p> 
           <p> 
             <strong>Selección:</strong> {jugador.nationalTeam || "No disponible"} 
           </p> 
           <p> <strong>Posición:</strong> {jugador.position || "No disponible"} </p> 
           <p> 
             <strong>Número:</strong> {jugador.number || "-"} 
           </p> 
           <p> 
            <strong>Edad:</strong> {jugador.age || "No disponible"} 
           </p> 
           
           <p> 
            <strong>Nacimiento:</strong> {jugador.birthDate || "No disponible"} 
           </p> </div> ); } 
           
 export default JugadorCard;