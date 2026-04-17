function Projetos() {

  const projetos = [
    { nome: "Projeto 1", descricao: "Site em HTML" },
    { nome: "Projeto 2", descricao: "Projeto com CSS" }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projetos.map((p, index) => (
        <div key={index}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
        </div>
      ))}

    </section>
  );
}

export default Projetos;