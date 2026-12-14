import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import TabelaPacientes from '../components/TabelaPacientes'

function Dashboard() {
  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Dashboard da Clínica</h1>

      <div className="grade-cartoes">
        <CartaoIndicador titulo="Pacientes Ativos" valor="48" />
        <CartaoIndicador titulo="Sessões Hoje" valor="16" />
        <CartaoIndicador titulo="Fisioterapeutas" valor="6" />
        <CartaoIndicador titulo="Salas Disponíveis" valor="4" />
      </div>

      <h2 className="titulo-pagina">Atendimentos Recentes</h2>
      <TabelaPacientes />
    </PaginaLayout>
  )
}

export default Dashboard