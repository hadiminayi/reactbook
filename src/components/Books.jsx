import { useState } from "react";
import { books as bookData } from "../constants/MackBook";
import BookCard from "./BookCard";
import SideCard from "./SideCard";
import styles from "./Books.module.css";
import Search from "./Search";
function Books() {
  const [books, setBook] = useState(bookData);
  const [liked, setLiked] = useState([]);
  const [search, setSearch] = useState();
  const handlerLike = (book, statusLike) => {
    if (statusLike) {
      const newListLike = liked.filter((like) => like.id !== book.id);
      setLiked(newListLike);
    } else {
      setLiked((liked) => [...liked, book]);
    }
  };
  const searchHandler = () => {
    if (search) {
      const newSearch = bookData.filter((book) =>
        book.title.toLowerCase().includes(search),
      );
      setBook(newSearch);
    } else {
      setBook(bookData);
    }
  };

  return (
    <>
      <Search
        search={search}
        setSearch={setSearch}
        searchHandler={searchHandler}
      />
      <div className={styles.continer}>
        <div className={styles.cards}>
          {books.map((books) => (
            <BookCard key={books.id} data={books} handlerLike={handlerLike} />
          ))}
        </div>

        <div className={styles.favarit}>
          <h4>Favorites</h4>
          {!!liked.length &&
            liked.map((book) => <SideCard key={book.id} book={book} />)}
        </div>
      </div>
    </>
  );
}

export default Books;
