import { NavLink } from "react-router-dom";

interface NavProps {
    loggedIn: boolean;
    handleLogout: () => void;
}

const Navbar: React.FC<NavProps> = ({ loggedIn, handleLogout }) => {
  return (
    <nav style={styles.nav}>

      <div style={styles.links}>
        <NavLink to="/" style={styles.link} end>
          Home
        </NavLink>

        <NavLink to="/rocket" style={styles.link}>
          Rocket Game
        </NavLink>

        <NavLink to="/blackjack" style={styles.link}>
          Blackjack
        </NavLink>

        <NavLink to="/about" style={styles.link}>
          About
        </NavLink>

        <NavLink to="/fair" style={styles.link}>
          Provably Fair
        </NavLink>

        <a
          //this is a site with info about self-exclusion from gambling in Denmark (actual site is https://www.rofus.nu/)
          //I chose to link to Spillemyndigheden's site since this is not a real gambling site and thus the purpose is education
          //however, Spillemyndigheden's site still offers a direct link to self-exclusion
          href="https://www.spillemyndigheden.dk/en/rofus"
          target="_blank" //opens in new tab
          rel="noopener noreferrer" //prevents tab-nabbing
          style={styles.link}
        >
          ROFUS
        </a>

        {loggedIn ? ( //Shows account/logout or login/register based on whether user is logged in or not
          <>
            <NavLink to="/account/:id" style={styles.link}>
              Account
            </NavLink>
            <button onClick={handleLogout} style={styles.linkButton}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" style={styles.link}>
              Login
            </NavLink>
            <NavLink to="/register" style={styles.link}>
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

const styles: Record<string, React.CSSProperties> = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#222",
    color: "#fff",
  },
  links: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
  },
  linkButton: {
    background: "none",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontSize: "1rem",
    padding: 0,
    margin: 0,
    lineHeight: 1,
    fontFamily: "inherit",
    textDecoration: "none",
  },
};

export default Navbar;