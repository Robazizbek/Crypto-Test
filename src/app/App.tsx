import { Chart } from "../components/Chart";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Menu } from "../components/Menu";
import styles from "./styles.module.scss";

function App() {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <Header />
        <Chart />
        <Footer />
        <Menu />
      </div>
    </div>
  );
}

export default App;
