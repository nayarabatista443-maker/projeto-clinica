import { useNavigate } from 'react-router-dom'
import Botao from './Botao'

function MenuLateral() {
  const navegar = useNavigate()

  function irParaDashboard(e) {
    e.preventDefault()
    navegar('/dashboard')
  }

  function irParaPacientes(e) {
    e.preventDefault()
    navegar('/pacientes')
  }

  function irParaFisioterapeutas(e) {
    e.preventDefault()
    navegar('/fisioterapeutas')
  }

  function sair() {
    navegar('/')
  }

  return (
    <aside className="menu-lateral">
      <div>
        <h2>Menu</h2>
        <ul>
          <li>
            <a href="#" onClick={irParaDashboard}>Dashboard</a>
          </li>
          <li>
            <a href="#" onClick={irParaPacientes}>Pacientes</a>
          </li>
          <li>
            <a href="#" onClick={irParaFisioterapeutas}>Fisioterapeutas</a>
          </li>
        </ul>
      </div>

      <Botao texto="Sair" onClick={sair} classe="btn-sair" />
    </aside>
  )
}

export default MenuLateral