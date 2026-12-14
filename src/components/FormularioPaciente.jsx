import Botao from './Botao'

function FormularioPaciente() {
  return (
    <form className="card-formulario">
      <h2>Cadastro de Paciente</h2>

      <label>Nome</label>
      <input type="text" placeholder="Digite o nome do paciente" />

      <label>Telefone</label>
      <input type="text" placeholder="Digite o telefone" />

      <label>Tratamento</label>
      <input type="text" placeholder="Digite o tipo de tratamento" />

      <Botao texto="Salvar paciente" />
    </form>
  )
}

export default FormularioPaciente