export function Button({ children, className = '', ...props }) {
  return <button type="button" className={`action ${className}`} {...props}>{children}</button>;
}
