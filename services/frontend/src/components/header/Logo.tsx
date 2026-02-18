import ventoLogo from "../../../assets/images/logo/vento-small.webp";
import ventoNameSmall from "../../../assets/images/logo/vento-name-small.webp";
import { Link } from "react-router";

export const Logo = () => {
  return (
    <Link to="/" aria-label="Go to home" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <img src={ventoLogo} alt="Vento" style={{ height: "52px", display: "block" }} />
      <img src={ventoNameSmall} alt="Vento name" style={{ height: "24px", display: "block" }} />
    </Link>
  );
};