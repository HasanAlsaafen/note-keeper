import Note from "./Note";
import { useContext, useEffect, useState } from "react";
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

const Form = ({ setIdForm, id, edit, setEdit }) => {
  return (
    <div className="form">
      <form action="post">
        <h3>Edit your Task</h3>
        <input
          type="text"
          value={edit.title}
          onChange={(e) => {
            setEdit((pN) => ({ ...pN, title: e.target.value }));
          }}
        />
        <input
          type="text"
          value={edit.content}
          onChange={(e) => {
            setEdit((pN) => ({ ...pN, content: e.target.value }));
          }}
        />
        <div className="buttons">
          <button className="discard-btn" onClick={() => setIdForm(0)}>
            cancel
          </button>
          <button
            className="edit add-btn"
            onClick={() => {
              fetch(`/api/notes/${id}`, {
                method: "put",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(edit),
              });
            }}
          >
            Edit
          </button>
        </div>
      </form>
    </div>
  );
};
export default function Body() {
  const { data, setData } = useContext(notes);
  const [id, setId] = useState(0);
  const [idForm, setIdForm] = useState(0);
  const [addNote, setAddNote] = useState(false);
  const [edit, setEdit] = useState({ title: "", content: "" });
  useEffect(() => {
    fetch(`/api/notes/${idForm}`).then((res) =>
      res.json().then((data) => setEdit(data))
    );
  }, [idForm]);
  const [note, setNote] = useState({ title: "", content: "" });
  const colors = ["rgba(255, 0, 0, 0.5)", "white", "rgba(171, 224, 65, 0.5)"];
  return (
    <main className="main">
      <form action="post">
        <input
          value={note.title}
          onChange={(e) => {
            setNote((n) => ({ ...n, title: e.target.value }));
          }}
          onClick={() => {
            setAddNote(true);
          }}
          type="text"
          placeholder={!addNote ? "Take a note" : "Title"}
        />
        {addNote && (
          <input
            value={note.content}
            onChange={(e) => {
              setNote((n) => ({ ...n, content: e.target.value }));
            }}
            type="text"
            placeholder="Contnet"
          />
        )}
        {addNote && (
          <div className="buttons">
            <button
              className="add-btn"
              onClick={() => {
                fetch("/api/notes", {
                  method: "post",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(note),
                })
                  .then((response) => {
                    return response.json();
                  })
                  .then((data) => {
                    console.log("Success:", data);
                  })
                  .catch((error) => {
                    console.error("Error:", error);
                  });
              }}
            >
              Add
            </button>
            <button
              className="discard-btn"
              onClick={() => {
                setAddNote(false);
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </form>
      <section className="notes-section">
        {data.length > 0 ? (
          data.map((item, index) => {
            return (
              <Note
                setIdForm={setIdForm}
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
      {id ? <Dialog setId={setId} setData={setData} id={id}></Dialog> : ""}
      {idForm ? (
        <Form
          setIdForm={setIdForm}
          id={idForm}
          edit={edit}
          setEdit={setEdit}
        ></Form>
      ) : (
        ""
      )}
    </main>
  );
}
