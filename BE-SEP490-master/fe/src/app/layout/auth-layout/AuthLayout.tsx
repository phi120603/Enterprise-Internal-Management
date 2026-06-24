import { Outlet } from "react-router-dom";
import styles from "./AuthLayout.module.css";
import { BackgroundWaves } from "../regions";

export function AuthLayout() {
  // TODO: When auth is implemented:
  // If user is already authenticated,
  // redirect them to "/" (home/dashboard)

  return (
    <div className={styles.authLayout}>
      <div className={styles.backgroundWave}>
        <BackgroundWaves />
      </div>

      <main className={styles.mainArea}>
        <Outlet />
      </main>
    </div>
  );
}
