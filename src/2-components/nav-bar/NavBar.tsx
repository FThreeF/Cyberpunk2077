import styles from './NavBar.module.scss';

const NavBar = () => {
  return (
    <div className={styles.navBar}>
      <ul className={styles.list}>
        <li className={styles.item}>
          <p className={styles.text}>One</p>
        </li>
        <li className={styles.item}>
          <p className={styles.text}>Two</p>
        </li>
      </ul>
    </div>
  );
};

export default NavBar;
