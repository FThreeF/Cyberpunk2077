import Container from '../../2-components/container/Container';
import NavBar from '../../2-components/nav-bar/NavBar';
import styles from './MainPage.module.scss';
const MainPage = () => {
  return (
    <div className={styles.mainPage}>
      <Container>
        <NavBar />
        MainPage
      </Container>
    </div>
  );
};

export default MainPage;
