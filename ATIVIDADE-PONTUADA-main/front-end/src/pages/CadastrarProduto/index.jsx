import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarProduto() {
  const [nomeProduto, setNomeProduto] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [preco, setPreco] = useState('')
  const [lote, setLote] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/produtos', { nomeProduto, quantidade, preco, lote })
      setNomeProduto('')
      setQuantidade('')
      setPreco('')
      setLote('')
      setMensagem('Usuário cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar produto</h1>
        <p>Preencha os dados abaixo para adicionar um usuário à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome do produto</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNomeProduto(event.target.value)}
          placeholder='Ex.: Ana Silva'
          required
          value={nomeProduto}
        />

        <label htmlFor='equantidade'>Quantidade</label>
        <input
          autoComplete='email'
          id='quantidade'
          onChange={event => setQuantidade(event.target.value)}
          placeholder='12'
          required
          type='number'
          value={quantidade}
        />

        <label htmlFor='preco'>Preço</label>
        <input
          autoComplete='0'
          id='preco'
          onChange={event => setPreco(event.target.value)}
          placeholder='12'
          required
          type='number'
          value={preco}
        />

        <label htmlFor='lote'>Lote</label>
        <input
          autoComplete='0'
          id='lote'
          onChange={event => setLote(event.target.value)}
          placeholder='34'
          required
          type='number'
          value={lote}
        />


        <button type='submit'>Cadastrar Produtos</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}