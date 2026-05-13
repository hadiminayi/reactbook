import styles from "../Layouts/Layouts.module.css"
function Layouts({ children }) {
  return (
    <>
      <header className={styles.header}>
        <h1>Book App</h1>
        <p><a href="https://google.com">VestoCodding</a><span>|React.js Full Course</span></p>
      </header>
      {children}
      <footer className={styles.footer}>
        <p>Developed By Hadi </p>

      </footer>
    </>
  );
}


export default Layouts;
