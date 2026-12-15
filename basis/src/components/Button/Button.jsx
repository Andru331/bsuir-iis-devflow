import styles from './Button.module.css';
export function Button({ children, className = '', ...props }) {
  return <button type="button" className={`${styles.action} ${className}`} {...props}>{children}</button>;
}
