import styles from "../../styles/Toast.module.css";

function Toast({ message, type = "success", onClose }) {
  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span className={styles.icon}>
        {type === "success" && "✓"}
        {type === "error" && "✕"}
        {type === "warning" && "⚠"}
        {type === "info" && "ℹ"}
      </span>
      <p className={styles.message}>{message}</p>
      <button className={styles.close} onClick={onClose}>
        ✕
      </button>
    </div>
  );
}

export default Toast;
