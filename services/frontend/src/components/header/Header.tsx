import { Logo } from "./Logo";
import { SearchBar } from "./SearchBar";
import { User } from "./User";

export const Header = () => {
  return (
    <header className="border-b border-slate-200 bg-white min-h-[178] md:min-h-[80] p-4">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 md:flex-row md:gap-6">
        <div className="flex w-full justify-center md:w-auto md:justify-start">
          <Logo />
        </div>
        <div className="flex w-full justify-center md:flex-1">
          <SearchBar />
        </div>
        <div className="flex w-full justify-center md:w-auto md:justify-end">
          <User />
        </div>
      </div>
    </header>
  );
};