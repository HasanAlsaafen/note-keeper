import Note from "./Note";
import { useState, useEffect } from "react";
export default function Body() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("/api/notes")
      .then((res) => res.json())
      .then((data) => setData(data.notes))
      .catch((err) => console.log(err));
  }, []);
  console.log(data);
  const colors = ["rgba(255, 0, 0, 0.5)", "white", "rgba(171, 224, 65, 0.5)"];
  return (
    <main className="main">
      <input type="text" placeholder="Take a note" />
      <section className="notes-section">
        {data.length > 0 ? (
          data.map((item, index) => {
            return (
              <Note
                color={colors[index % 3]}
                key={item._id}
                title={item.title}
                content={item.content}
                createdAt={new Date(item.createdAt).toLocaleString()}
              ></Note>
            );
          })
        ) : (
          <h2>No data</h2>
        )}
      </section>
    </main>
  );
}
