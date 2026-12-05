function CartaoPerfil() {
  return (
    <main className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-success text-white">
              <h4 className="mb-0">Perfil do Aluno</h4>
            </div>
            <div className="card-body">
              <div className="text-center mb-3">
                <img
                  src="https://via.placeholder.com/120"
                  alt="Avatar"
                  className="rounded-circle border border-3 border-success"
                />
              </div>

              <form>
                <div className="mb-3">
                  <label className="form-label">Nome</label>
                  <input type="text" className="form-control" placeholder="Seu nome" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Curso</label>
                  <input type="text" className="form-control" placeholder="Desenvolvimento Web" />
                </div>
                <div className="mb-3">
                  <label className="form-label">E-mail</label>
                  <input type="email" className="form-control" placeholder="email@ufpi.edu.br" />
                </div>
                <button
                  type="button"
                  className="btn btn-success w-100"
                  onClick={() => alert("Perfil salvo com sucesso!")}
                >
                  Salvar Perfil
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default CartaoPerfil;