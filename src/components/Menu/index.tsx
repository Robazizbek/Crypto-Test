import { useState } from "react";
import styles from "./styles.module.scss";
import { ReactComponent as TradeIcon } from "src/assets/house.svg";
import { ReactComponent as PositionIcon } from "src/assets/position.svg";
import { ReactComponent as RewardIcon } from "src/assets/egg.svg";
import { ReactComponent as ProfileIcon } from "src/assets/user.svg";

const menuItems = [
  { name: "Trade", Icon: <TradeIcon className={styles.icon} /> },
  { name: "Positions", Icon: <PositionIcon className={styles.icon} /> },
  {
    name: "Rewards",
    Icon: <RewardIcon className={styles.icon} />,
    badge: "344.29k",
  },
  { name: "Profile", Icon: <ProfileIcon className={styles.icon} /> },
];

export const Menu = () => {
  const [active, setActive] = useState("Trade");

  return (
    <div className={styles.menu}>
      {menuItems.map(({ name, Icon }) => (
        <div
          key={name}
          className={`${styles.menuItem} ${
            active === name ? styles.active : ""
          }`}
          onClick={() => setActive(name)}
        >
          {Icon}
          <span className={styles.name}>{name}</span>
          {menuItems.find((item) => item.name === name)?.badge && (
            <span className={styles.badge}>
              {menuItems.find((item) => item.name === name)?.badge}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};
