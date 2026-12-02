import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Page404 from './pages/pages404.jsx'
import VagaDetalhes from './pages/VagaDetalhes.jsx'
import PublicarVaga from './pages/PublicarVaga.jsx'


function App() {

  return (
    <Routes>
      <Route index element={<Login/>} />
      <Route path="/home" element={<Home />} />
      <Route path="*"element={<Page404/>} />
      <Route path='/vaga/:id' element={<VagaDetalhes />} />
      <Route path='/publicar-vaga' element={<PublicarVaga />} />
    </Routes>
  )
}

export default App
