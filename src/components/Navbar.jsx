import "./Navbar.css"; 

function Navbar({ total }) { 
    return ( 
    <nav className="navbar"> 
    <h2>Catálogo de Jugadores</h2> 
    <span className="contador"> 
        Total: {total} 
        </span> 
        
    </nav> ); } 
    
    export default Navbar;