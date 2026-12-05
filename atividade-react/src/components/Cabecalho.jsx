function Cabecalho() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
        <a className="navbar-brand fw-bold" href="#">
          Minha Aplicação React
        </a>
        <div className="ms-auto">
          <button className="btn btn-outline-light me-2">Início</button>
          <button className="btn btn-warning">Contato</button>
        </div>
      </nav>
    </header>
  );
}

export default Cabecalho;