import { Logo } from "./Logo";
import { Navigation } from "./Navigation";

export const Header = () => (
  <header className="site-header">
    <a className="skip-link" href="#page-content">
      Przejdź do treści
    </a>
    <div className="site-width header-inner">
      <Logo />
      <Navigation />
    </div>
  </header>
);
