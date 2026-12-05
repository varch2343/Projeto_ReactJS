import "bootstrap/dist/css/bootstrap.min.css";

import Cabecalho from "./components/Cabecalho";
import CartaoPerfil from "./components/CartaoPerfil";
import Rodape from "./components/Rodape";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Cabecalho />
      <CartaoPerfil />
      <Rodape />
    </div>
  );
}

export default App;
