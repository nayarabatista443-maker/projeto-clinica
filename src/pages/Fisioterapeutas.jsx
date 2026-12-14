import PaginaLayout from '../components/PaginaLayout'
import FormularioFisioterapeuta from '../components/FormularioFisioterapeuta'
import TabelaFisioterapeutas from '../components/TabelaFisioterapeutas'

function Fisioterapeutas() {
  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Equipe de Fisioterapeutas</h1>

      <div className="secao-grade">
        <FormularioFisioterapeuta />
        <TabelaFisioterapeutas />
      </div>
    </PaginaLayout>
  )
}

export default Fisioterapeutas