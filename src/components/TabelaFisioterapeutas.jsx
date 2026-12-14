import LinhaFisioterapeuta from './LinhaFisioterapeuta'

function TabelaFisioterapeutas() {
  const fisioterapeutas = [
    { id: 1, nome: 'Dra. Camila Nogueira', crefito: 'CREFITO-2 145890-F', especialidade: 'Ortopedia e Traumatologia' },
    { id: 2, nome: 'Dr. Henrique Silva', crefito: 'CREFITO-2 198432-F', especialidade: 'Fisioterapia Esportiva' },
    { id: 3, nome: 'Dra. Beatriz Lima', crefito: 'CREFITO-2 210944-F', especialidade: 'Neurofuncional' }
  ]

  return (
    <div className="container-tabela">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>CREFITO</th>
            <th>Especialidade</th>
          </tr>
        </thead>
        <tbody>
          {fisioterapeutas.map((fisio) => (
            <LinhaFisioterapeuta
              key={fisio.id}
              nome={fisio.nome}
              crefito={fisio.crefito}
              especialidade={fisio.especialidade}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaFisioterapeutas