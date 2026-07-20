export function Spinner({ size = 20, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', padding: 16, color: 'var(--text-dim)' }}>
      <span
        style={{
          width: size, height: size, borderRadius: '50%',
          border: '2px solid var(--border)', borderTopColor: 'var(--accent)',
          display: 'inline-block', animation: 'spin 0.8s linear infinite',
        }}
      />
      {label && <span style={{ fontSize: 13 }}>{label}</span>}
    </div>
  );
}

export function Skeleton({ height = 16, width = '100%', radius = 8, style = {} }) {
  return (
    <span
      className="skeleton"
      style={{ display: 'block', height, width, borderRadius: radius, ...style }}
    />
  );
}
