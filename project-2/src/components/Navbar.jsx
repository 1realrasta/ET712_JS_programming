import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        NO LIMIT ATHLETICS
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/basketball">Basketball</Link>
        <Link to="/tennis">Tennis</Link>
        <Link to="/softball">Softball</Link>
        <Link to="/racing">Racing</Link>
        <Link to="/volleyball">Volleyball</Link>
        <Link to="/fitness">Fitness</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </nav>
  );
}

export default Navbar;
