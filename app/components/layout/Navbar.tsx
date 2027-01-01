import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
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
        {/* Only shows when the menu is folded up, because the other sign-in button is inside it. */}
        <Show when="signed-out">
          <SignInButton mode="modal">
            <button type="button" className="nav-auth-link nav-quick-sign-in">Sign in</button>
          </SignInButton>
        </Show>
        <NavbarNavigation>
          <Show when="signed-in">
            <Link href="/my-journey" className="nav-journey-link">
              My Journey
            </Link>
          </Show>
          <div className="navbar-auth" aria-label="Account actions">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button type="button" className="nav-auth-link">Sign in</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button type="button" className="nav-auth-button">Sign up</button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
          <Link href="/connect" className="nav-button">
            Connect
          </Link>
        </NavbarNavigation>
      </nav>
    </header>
  );
}
