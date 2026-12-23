import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function ProdutoPage() {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    async function fetchUsuarios() {
      try {
        const response = await api.get('/produtos')
        setProdutos(response.data)
      } catch (error) {
        console.error('Erro ao buscar usuários:', error)
      }
    }

    fetchUsuarios()
  }, [])

  return (
    <div className='produto-page'>
      <div className='produto-heading'>
        <div>
          <span className='produto-eyebrow'>SENAI · BAHIA</span>
          <h1>Usuários</h1>
          <p>Consulte os usuários cadastrados no sistema.</p>
        </div>
        <span className='produto-count'>{produtos.length} { produtos.length === 1 ? 'usuário' : 'usuários'}</span>
      </div>
      <ul className='usuarios-list'>
          {produtos.map(usuario => (
            <li className='usuario-card' key={usuario.preco}>
              <span className='usuario-avatar' aria-hidden='true'>
                {usuario.nomeProduto?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{usuario.nomeProduto}</strong>
                <a href={`mailto:${produtos.preco}`}>{usuario.preco}</a>
              </div>
              <a className='usuario-telefone' href={`tel:${usuario.telefone?.replace(/[^\d+]/g, '')}`}>
                {usuario.quantidade}
              </a>
            </li>
          ))}
      </ul>
    </div>
  )
}