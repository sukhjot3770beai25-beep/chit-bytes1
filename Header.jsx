/* =====================================================
   Header.jsx  —  TOP BAR ON EVERY PAGE
   -----------------------------------------------------
   useContext: HEADER NEED cart, user, darkMode.
   IT TAKE THEM FROM THE SHARED CAVE. NO PROPS NEEDED.
   ===================================================== */

function Header() {
  const { cart, user, logout, darkMode, toggleDarkMode } = useContext(AppContext);

  // COUNT ALL FOOD IN CART (reduce = squash array into one number)
  let count = cart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);

  function whenNameClicked() {
    let sure = confirm("Log out, " + user + "?");
    if (sure) {
      logout();
    }
  }

  return (
    <header className="site-header">
      <a className="logo" href="home.html">
        Chit<span>-Bytes</span>
      </a>
      <div className="location-box">📍 Patiala, Punjab</div>

      <nav className="nav-links">
        <button className="dark-btn" onClick={toggleDarkMode} title="Toggle dark mode">
          {darkMode ? "☀️" : "🌙"}
        </button>

        <a href="home.html">Home</a>

        <a href="cart.html">
          🛒 Cart {count > 0 && <span className="cart-badge">{count}</span>}
        </a>

        {/* LOGGED IN? SAY HI.  NOT LOGGED IN? SHOW SIGN UP. */}
        {user ? (
          <a className="btn-signup" onClick={whenNameClicked}>Hi, {user} 👋</a>
        ) : (
          <a className="btn-signup" href="signup.html">Sign Up</a>
        )}
      </nav>
    </header>
  );
}
