import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";
import { User } from "./User";

export const Header = () => {
  return (
    <header style={{ padding: "12px 16px", borderBottom: "1px solid currentColor" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr 1fr",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div style={{ justifySelf: "start" }}>
          <Logo />
        </div>
        <div style={{ justifySelf: "center", width: "100%", display: "flex", justifyContent: "center" }}>
          <SearchBar />
        </div>
        <div style={{ justifySelf: "end" }}>
          <User />
        </div>
      </div>
    </header>
  );
};