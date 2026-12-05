function Rodape() {
  return (
    <footer className="mt-5">
      <div className="alert alert-secondary text-center mb-0 rounded-0">
        <p className="mb-1 fw-bold">Desenvolvimento Web — React JS</p>
        <p className="mb-0 small">
          &copy; {new Date().getFullYear()} — Atividade Prática 01 | UFPI
        </p>
      </div>
    </footer>
  );
}

export default Rodape;