import { Logo } from "./Logo";
import { Icon } from "./Logo"
import { SearchBar } from "./SearchBar";
import { User } from "./User";

export const Header = () => {
  return (
    <header className="flex justify-center p-4">
        <div className="flex-none flex items-center">
          <div className="hidden lg:block">
            <Logo />
          </div>
          <div className="lg:hidden">
            <Icon />
          </div>
        </div>
        <div className="flex-1 flex justify-center">
            <SearchBar/>
        </div>
        <div className="flex-none flex align-items">
          <div className="flex items-center">
            <User/>
          </div>
        </div>
    </header>
  );
};