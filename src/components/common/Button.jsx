export function Button({ variant = 'default', className = '', children, ...props }) {
  const cls = ['btn', variant !== 'default' ? `btn-${variant}` : '', className].filter(Boolean).join(' ');
  return <button className={cls} {...props}>{children}</button>;
}
