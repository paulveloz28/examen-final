import { useState } from 'react'
import Navbar from "./components/Navbar";
import header from "./components/Header";
import JugadorList from ".components/JugadorList"
import Footer from "./components/Footer"

function App() {
  const [totalJugadores, setTotalJugadores] = useState(0);

  return (
    <>
    <Navbar total = {totalJugadores}/>
    <Header/>
    <main>
      <JugadorList actualizarTotal={setTotalJugadores}/>
    </main>

    <footer/>
    </>
  )
}

export default App
