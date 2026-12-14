import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Botao from '../components/Botao'

function Login() {
  const navegar = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  function entrar(e) {
    e.preventDefault()

    if (email === 'nayarabatista443@gmail.com' && senha === '123456') {
      setErro('')
      navegar('/dashboard')
    } else {
      setErro('E-mail ou senha inválidos.')
    }
  }

  return (
    <div className="tela-login">
      <form className="box-login" onSubmit={entrar}>
        <h1>FisioCare</h1>
        <p>Acesse o sistema da clínica de fisioterapia</p>

        <label>E-mail</label>
        <input
          type="email"
          placeholder="admin@fisiocare.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Senha</label>
        <input
          type="password"
          placeholder="123456"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {erro && <p style={{ color: '#e11d48', marginBottom: 0 }}>{erro}</p>}

        <Botao texto="Entrar no Sistema" tipo="submit" />
      </form>
    </div>
  )
}

export default Login