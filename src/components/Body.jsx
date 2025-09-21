import Note from "./Note";
export default function Body() {
  return (
    <main className="main">
      <input type="text" placeholder="Take a note" />
      <section className="notes-section">
        <Note></Note> <Note></Note>
      </section>
    </main>
  );
}
