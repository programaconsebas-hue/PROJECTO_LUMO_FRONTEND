import Inicio from "./paginas/Inicio";
import Login from "./paginas/Login";
import PasswordRecovery from "./paginas/PasswordRecovery";
import Registro from "./paginas/Registro";

export default function App() {
  if (window.location.pathname === "/recuperar-contrasena") {
    return <PasswordRecovery />;
  }

  if (window.location.pathname === "/iniciar-sesion") {
    return <Login />;
  }

  if (window.location.pathname === "/registro") {
    return <Registro />;
  }

  return <Inicio />;
}