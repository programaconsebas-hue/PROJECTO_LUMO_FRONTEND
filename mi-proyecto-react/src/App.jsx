import './App.css'
import { Route, Routes } from 'react-router-dom'
import Inicio from './paginas/Inicio'
import Registro from './paginas/Registro'
import Login from './paginas/Login'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/iniciar-sesion" element={<Login />} />
      </Routes>
    </>
  )
}

export default App