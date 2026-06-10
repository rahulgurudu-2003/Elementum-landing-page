const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">Elementum</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Studio</li>
        <li>Services</li>
        <li>Contact</li>
        <li>FAQ's</li>
      </ul>

      <div className="menu-icon">
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Navbar;