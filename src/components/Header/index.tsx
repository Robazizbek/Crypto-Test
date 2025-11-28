import styles from "./styles.module.scss";
import { ReactComponent as BtcIcon } from "src/assets/btc.svg";
import { ReactComponent as ArrowDownIcon } from "src/assets/arrow-right.svg";
import { ReactComponent as ValueIcon } from "src/assets/usdc.svg";
import { ReactComponent as WalletIcon } from "src/assets/wallet.svg";
import { useState } from "react";
import { Loader } from "../../shared/ui/Loader";
import { Button } from "../../shared/ui/Button";

export const Header = () => {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsWalletConnected(true);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className={styles.header}>
      <div className={styles.select}>
        <div className={styles.selectContent}>
          <BtcIcon className={styles.icon} />
          <span className={styles.pairText}>BTCDEGEN/USDC</span>
          <span className={styles.leverageText}>100x</span>
          <ArrowDownIcon className={styles.arrowIcon} />
        </div>
      </div>

      {isLoading && (
        <div className={styles.loaderContainer}>
          <Loader />
        </div>
      )}

      {!isWalletConnected && !isLoading && <Button handleClick={handleClick} />}
      {isWalletConnected && !isLoading && (
        <div className={styles.wallet}>
          <div className={styles.valueWrapper}>
            <ValueIcon className={styles.valueIcon} />
            <span>15,000.00</span>
            <ArrowDownIcon className={styles.arrowIcon} />
          </div>
          <div className={styles.walletContent}>
            <WalletIcon className={styles.walletIcon} />
          </div>
        </div>
      )}
    </div>
  );
};
