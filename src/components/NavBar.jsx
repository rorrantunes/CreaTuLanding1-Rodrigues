import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav>
      <h2>PetSpa 🐾</h2>
      <ul>
        <li>Inicio</li>
        <li>Servicios</li>
        <li>Turnos</li>
        <li>Contacto</li>
      </ul>
      <CartWidget />
    </nav>
  );
};

export default NavBar;