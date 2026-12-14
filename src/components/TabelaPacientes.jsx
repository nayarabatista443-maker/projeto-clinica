import LinhaPaciente from './LinhaPaciente'

function TabelaPacientes() {
  const pacientes = [
    { id: 1, nome: 'Lucas Almeida', telefone: '(24) 99911-2233', tratamento: 'Fisioterapia Ortopédica' },
    { id: 2, nome: 'Fernanda Costa', telefone: '(24) 98822-3344', tratamento: 'Reabilitação Pós-Operatória' },
    { id: 3, nome: 'Roberto Mendes', telefone: '(24) 99733-4455', tratamento: 'Fisioterapia Respiratória' }
  ]

  return (
    <div className="container-tabela">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Telefone</th>
            <th>Tratamento</th>
          </tr>
        </thead>
        <tbody>
          {pacientes.map((paciente) => (
            <LinhaPaciente
              key={paciente.id}
              nome={paciente.nome}
              telefone={paciente.telefone}
              tratamento={paciente.tratamento}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaPacientes