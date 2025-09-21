import { CiSearch } from "react-icons/ci";

export default function Header() {
  return (
    <header className="header">
      <h1>My Note Keeper</h1>
      <div>
        <CiSearch className="search-icon" />
        <input type="text" placeholder="search" />
      </div>
    </header>
  );
}
