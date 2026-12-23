import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import UsuariosPage from './pages/UsuariosPage'
import CadastrarPage from './pages/CadastrarPage'
import CadastrarProduto from './pages/CadastrarProduto'

function App() {
  return (
    <>
      <BrowserRouter>
        <Cabecalho />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/lista-usuarios' element={<UsuariosPage />} />
            <Route path='/cadastrar' element={<CadastrarPage />} />
            <Route path='/produtos' element={<CadastrarProduto />} />
          </Routes>

        </main>
        <Rodape />
      </BrowserRouter>
    </>
  )
}

export default App
