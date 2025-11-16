import { Link } from "react-router-dom";
import styles from './NavBar.module.css'

function NavBar() {
  return (
    <>
      <ul>
        <Link to="/">Home</Link>
        <Link to="/contact">Contato</Link>
        <Link to="/company">Empresa</Link>
        <Link to="/newproject">Novo Projeto</Link>
      </ul>
    </>
  );
}

export default NavBar;
