import Link from "next/link";
import { siteFonts } from "./fonts";
import NavbarNavigation from "./NavbarNavigation";
import "./palette.css";
import "./navbar.css";

/* The header on every page. */
export default function Navbar() {
  return (
    <header className={`site-header ${siteFonts}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <Link href="/" className="navbar-logo">
          CYBER GRAD <span>CHRONICLES</span>
        </Link>
        <NavbarNavigation>
          <Link href="/my-journey" className="nav-journey-link">
            My Journey
          </Link>
          <Link href="/connect" className="nav-button">
            Connect
          </Link>
        </NavbarNavigation>
      </nav>
    </header>
  );
}
