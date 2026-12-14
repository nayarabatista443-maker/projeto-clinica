import PaginaLayout from '../components/PaginaLayout'
import FormularioPaciente from '../components/FormularioPaciente'
import TabelaPacientes from '../components/TabelaPacientes'

function Pacientes() {
  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Gerenciamento de Pacientes</h1>

      <div className="secao-grade">
        <FormularioPaciente />
        <TabelaPacientes />
      </div>
    </PaginaLayout>
  )
}

export default Pacientes