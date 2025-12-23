import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-brand">
        <h2>React Practice</h2>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end>Home</NavLink>
        </li>
        <li>
          <NavLink to="/products">Products</NavLink>
        </li>
        <li>
          <NavLink to="/hooks">Hooks</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;

