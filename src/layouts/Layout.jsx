import styles from "./layout.mudole.css";

function Layout({ children }) {
  return (
    <>
      <header className={styles.header}>
        <h1>Crypto App</h1>
        <p>Creat React App | Amir</p>
      </header>
      {children}
      <footer className={styles.footer}>
        <p>End</p>
      </footer>
    </>
  );
}

export default Layout;
