import styles from "./styles.module.scss";

export const Loader = () => {
  return (
    <div className={`${styles.spinner} ${styles.center}`}>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
      <div className={styles["spinner-blade"]}></div>
    </div>
  );
};
