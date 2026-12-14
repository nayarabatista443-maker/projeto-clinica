function LinhaPaciente({ nome, telefone, tratamento }) {
  return (
    <tr>
      <td>{nome}</td>
      <td>{telefone}</td>
      <td>{tratamento}</td>
    </tr>
  )
}

export default LinhaPaciente