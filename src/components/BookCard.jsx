import { useState } from "react";
import styles from "./BookCard.module.css";
function BookCard({ data, handlerLike }) {
  const [like, setLike] = useState(false);
  const likeHandler = () => {
    handlerLike(data, like);
    setLike((like) => !like);
  };

  return (
    <div className={styles.card}>
      <img src={data.image} alt={data.title} />
      <div className={styles.info}>
        <h3>{data.title}</h3>
        <p>{data.author}</p>
        <div>
          <span>{data.language}</span>
          <span>{data.pages}</span>
        </div>
      </div>
      <button
        onClick={likeHandler}
        className={like ? styles.btntru : styles.btn}
      >
        like
      </button>
    </div>
  );
}

export default BookCard;
