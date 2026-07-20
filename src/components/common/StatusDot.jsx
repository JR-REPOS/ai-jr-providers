export function StatusDot({ status = 'unknown' }) {
  const map = { online: 'status-online', offline: 'status-offline', unknown: 'status-unknown' };
  return <span className={`status-dot ${map[status] || 'status-unknown'}`} title={status} />;
}
