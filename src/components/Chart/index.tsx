import { useState } from "react";
import styles from "./styles.module.scss";
import { ReactComponent as Heart } from "src/assets/heart.svg";
import { ReactComponent as Settings } from "src/assets/settings.svg";
import { TradingViewChart } from "./ui/TradingViewChart";

export const Chart = () => {
  const timeframes = ["15S", "1M", "1H", "1D"];

  const [activeIndex, setActiveIndex] = useState(1);

  const handleTimeframeClick = (index: number) => {
    setActiveIndex(index);
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className={styles.chartContainer}>
      <div className={styles.chartHeader}>
        <div className={styles.profit}>
          <span>
            113,610
            <span className={styles.decimal}>.07</span>
          </span>
          <span className={styles.procent}>+2,3%</span>
        </div>
        <div className={styles.btns}>
          <div className={styles.btn}>
            <Heart />
          </div>
          <div className={styles.btn}>
            <Settings />
          </div>
        </div>
      </div>
      <div className={styles.chart}>
        <TradingViewChart activeTimeframe={timeframes[activeIndex]} />
        <div className={styles.select}>
          <div className={styles.timeframeSelector}>
            {timeframes.map((time, index) => (
              <div
                key={time}
                className={`${styles.timeframe} ${
                  index === activeIndex ? styles.activeTimeframe : ""
                }`}
                onClick={() => handleTimeframeClick(index)}
              >
                {time}
              </div>
            ))}
          </div>
          <div className={styles.navDots}>
            {timeframes.map((_, index) => (
              <div
                key={index}
                className={`${styles.navDot} ${
                  index === activeIndex ? styles.activeNavDot : ""
                }`}
                onClick={() => handleDotClick(index)}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
