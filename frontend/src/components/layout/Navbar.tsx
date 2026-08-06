import "../../styles/navbar.css";
import symbol from "../../assets/brand/eduquizai-symbol.svg";
import ActionButton from "../ui/ActionButton";

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="navbar-brand" aria-label="EduQuizAI, accueil">
        <img src={symbol} alt="" className="navbar-logo" width={40} height={40} />
        <span className="navbar-title">EduQuizAI</span>
      </a>

      <nav className="navbar-actions" aria-label="Compte">
        <ActionButton href="/connexion" variant="outline">Se connecter</ActionButton>
        <ActionButton href="/inscription" variant="primary">Créer mon espace</ActionButton>
      </nav>
    </header>
  );
}
