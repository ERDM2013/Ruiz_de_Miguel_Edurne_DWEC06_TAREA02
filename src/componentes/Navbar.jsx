// se crea el componente de Navbar, lo unico que cambio son los "class" y los "a href", por "className" y "Link to"

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-center">
        <ul className="nav-links">
          <span>Cocktail DWEC-DB</span>
        </ul>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/About">About</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
