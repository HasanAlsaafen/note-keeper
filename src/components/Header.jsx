import { CiSearch } from "react-icons/ci";
import { useState, useEffect, useContext } from "react";
import { notes } from "../contexts/note.context";
export default function Header() {
  const { setData } = useContext(notes);
  const [keyword, setKeyword] = useState("");
  useEffect(() => {
    if (keyword.trim() === "") {
      fetch(`/api/notes`)
        .then((res) => res.json())
        .then((data) => setData(data.notes))
        .catch((err) => console.error(err));
      return;
    }
    fetch(`/api/notes/search?q=${encodeURIComponent(keyword)}`)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, [keyword]);

  return (
    <header className="header">
      <h1>My Note Keeper</h1>
      <div>
        <CiSearch className="search-icon" />
        <input
          type="text"
          placeholder="search"
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value);
          }}
        />
      </div>
    </header>
  );
}
