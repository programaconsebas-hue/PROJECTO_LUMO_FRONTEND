import { useState } from "react";
import Icon from "./Icon";

function SearchForm() {
  const [notice, setNotice] = useState("");

  function handleSearch(event) {
    event.preventDefault();
    setNotice("¡Listo! Estamos buscando los mejores parqueaderos para ti.");
    window.setTimeout(() => setNotice(""), 3500);
  }

  return (
    <>
      <form className="search-panel" onSubmit={handleSearch}>
        <label className="search-field location-field">
          <Icon name="location" />
          <span>
            <small>¿DÓNDE QUIERES PARQUEAR?</small>
            <input aria-label="Dónde quieres parquear" defaultValue="Bogotá, Chapinero, Calle 63" />
          </span>
        </label>
        <label className="search-field">
          <Icon name="calendar" />
          <span>
            <small>LLEGADA</small>
            <input aria-label="Hora de llegada" defaultValue="Hoy, 10:00 AM" />
          </span>
        </label>
        <label className="search-field">
          <Icon name="clock" />
          <span>
            <small>SALIDA</small>
            <input aria-label="Hora de salida" defaultValue="Hoy, 6:00 PM" />
          </span>
        </label>
        <button className="primary-button" type="submit">Buscar Parqueadero</button>
      </form>
      {notice && <div className="search-notice">{notice}</div>}
    </>
  );
}



export default SearchForm;