import Botao from './Botao'

function FormularioFisioterapeuta() {
  return (
    <form className="card-formulario">
      <h2>Cadastro de Fisioterapeuta</h2>

      <label>Nome</label>
      <input type="text" placeholder="Digite o nome do profissional" />

      <label>CREFITO</label>
      <input type="text" placeholder="Digite o registro CREFITO" />

      <label>Especialidade</label>
      <input type="text" placeholder="Digite a especialidade" />

      <Botao texto="Salvar fisioterapeuta" />
    </form>
  )
}

export default FormularioFisioterapeuta