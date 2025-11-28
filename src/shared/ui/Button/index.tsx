import styles from "./styles.module.scss";

interface ButtonProps {
  handleClick: () => void;
}

export const Button = ({ handleClick }: ButtonProps) => {
  return (
    <div className={styles.connectBtnContainer} onClick={handleClick}>
      <button className={styles.connectBtn}>Connect Wallet</button>
    </div>
  );
};
