import styles from "./Search.module.css";
function Search({search,setSearch,searchHandler}) {
  return (
    <div className={styles.search}>
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={e=>setSearch(e.target.value.toLowerCase())}
      />
      <button onClick={searchHandler} className={styles.btn}>Search</button>
    </div>
  );
}

export default Search;
