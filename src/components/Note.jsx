import { FaRegTrashAlt } from "react-icons/fa";
import { useState } from "react";

export default function Note({ setId, title, content, createdAt, color, id }) {
  const [hover, setHover] = useState(false);
  return (
    <article
      onMouseEnter={() => {
        setHover(true);
      }}
      onMouseLeave={() => {
        setHover(false);
      }}
      className="note"
      style={{ backgroundColor: color }}
    >
      <h3>{title} </h3>
      <p>{content}</p>
      <span className="created-at">{createdAt}</span>
      {hover && (
        <FaRegTrashAlt
          className="trash-icon"
          onClick={() => {
            setId(id);
          }}
        />
      )}
    </article>
  );
}
