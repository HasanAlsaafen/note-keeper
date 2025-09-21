import Header from "./components/Header";
import "./App.css";
import { useState, useEffect } from "react";
import Body from "./components/Body";
import { notes } from "./contexts/note.context";
export default function App() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("/api/notes")
      .then((res) => res.json())
      .then((data) => setData(data.notes))
      .catch((err) => console.log(err));
  }, []);
  return (
    <>
      <notes.Provider value={{ data, setData }}>
        <Header></Header>
        <Body></Body>
      </notes.Provider>
    </>
  );
}
