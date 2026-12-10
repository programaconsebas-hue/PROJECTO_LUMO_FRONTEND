import { Link } from 'react-router-dom';

function FormularioLogin() {
  return (
    <form className="formulario-lumo">
      <h2>Iniciar Sesión en LUMO</h2>

      <label>Correo electrónico:</label>
      <input
        type="email"
        placeholder="Ingresa tu correo"
        required
      />

      <label>Contraseña:</label>
      <input
        type="password"
        placeholder="Ingresa tu contraseña"
        required
      />

      <button type="submit" className="btn-submit">
        Ingresar
      </button>

      <p className="texto-alterno">
        ¿Aún no tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
      </p>
    </form>
  );
}

export default FormularioLogin;