import Note from "./Note";
import { useContext, useState } from "react";
import { notes } from "../contexts/note.context";

export const Dialog = ({ setId, setData, id }) => {
  return (
    <div className="dialog">
      <h3>Are you sure you want to delete ?</h3>
      <div className="buttons">
        <button
          className="delete-confirm-btn"
          onClick={() => {
            fetch(`/api/notes/${id}`, { method: "DELETE" })
              .then((res) => res.json)
              .then(() => {
                setData((d) => d.filter((i) => i._id !== id));
                setId(0);
              });
          }}
        >
          Yes
        </button>
        <button className="discard-btn" onClick={() => setId(0)}>
          {" "}
          Discard
        </button>
      </div>
    </div>
  );
};

export default function Body() {
  const { data, setData } = useContext(notes);
  const [id, setId] = useState(0);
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
                setId={setId}
                id={item._id}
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
      {id && <Dialog setId={setId} setData={setData} id={id}></Dialog>}
    </main>
  );
}
