import styles from "./TopLoadingBar.module.css";

export function TopLoadingBar({ progress }: { progress: number }) {
  return <div className={styles.bar} style={{ width: `${progress}%` }} />;
}
