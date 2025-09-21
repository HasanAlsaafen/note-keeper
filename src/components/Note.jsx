export default function Note({ title, content, createdAt, color }) {
  return (
    <article className="note" style={{ backgroundColor: color }}>
      <h3>{title} </h3>
      <p>{content}</p>
      <span className="created-at">{createdAt}</span>
    </article>
  );
}
