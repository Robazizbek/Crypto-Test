import styles from "./styles.module.scss";
import { ReactComponent as ArrowDownIcon } from "src/assets/arrow-right.svg";

export const Footer = () => {
  return (
    <div className={styles.footer}>
      <div className={styles.details}>
        <p className={styles.title}>Position details</p>
        <div className={styles.select}>
          <div className={styles.settings}>
            <p className={styles.setting}>Margin $10</p>
            <p className={styles.setting}>Leverage 10x</p>
          </div>
          <div className={styles.arrow}>
            <ArrowDownIcon />
          </div>
        </div>
      </div>
      <div className={styles.btns}>
        <button className={styles.btnLong}>Long</button>
        <button className={styles.btnShort}>Short</button>
      </div>
    </div>
  );
};
