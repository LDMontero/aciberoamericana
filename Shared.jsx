// IBERO MAP — Shared Components
// NavBar, Chip, StatCard, ProgressBar, StatusChip, RoleChip

const NavBar = ({ userName, userRole, roleColor, onLogout, navItems = [], activeItem }) => (
  <nav style={{
    background: '#1a237e',
    height: 64,
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    gap: 0,
    boxShadow: '0 2px 4px rgba(0,0,0,.3)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    flexShrink: 0,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 }}>
      <div style={{
        width: 36, height: 36, background: '#fff', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 800, color: '#1a237e', letterSpacing: -0.5, flexShrink: 0,
      }}>IB</div>
      <div>
        <div style={{ color: '#fff', fontSize: 14, fontWeight: 700, letterSpacing: '.02em', lineHeight: 1.2 }}>MAP Ibero</div>
        <div style={{ color: 'rgba(255,255,255,.6)', fontSize: 10, fontWeight: 500, letterSpacing: '.04em' }}>Autoevaluación de Programas</div>
      </div>
    </div>
    <div style={{ flex: 1 }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {navItems.map(item => (
        <a key={item.id} onClick={() => item.onClick && item.onClick()} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '6px 12px', borderRadius: 4,
          color: activeItem === item.id ? '#fff' : 'rgba(255,255,255,.8)',
          background: activeItem === item.id ? 'rgba(255,255,255,.15)' : 'transparent',
          fontSize: 13, fontWeight: 500, cursor: 'pointer', textDecoration: 'none',
          transition: 'background .15s',
        }}>
          <i className="material-icons" style={{ fontSize: 18 }}>{item.icon}</i>
          {item.label}
        </a>
      ))}
    </div>
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      paddingLeft: 16, borderLeft: '1px solid rgba(255,255,255,.2)', marginLeft: 8,
    }}>
      <div>
        <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{userName}</div>
        <div style={{ color: 'rgba(255,255,255,.6)', fontSize: 10 }}>{userRole}</div>
      </div>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        background: 'rgba(255,255,255,.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
      }} title="Cerrar sesión" onClick={onLogout}>
        {userName.split(' ').map(n => n[0]).join('').slice(0,2)}
      </div>
    </div>
  </nav>
);

const StatusChip = ({ status }) => {
  const map = {
    completado:  { bg: '#43a047', color: '#fff', label: 'Completado' },
    'en progreso': { bg: '#fb8c00', color: '#fff', label: 'En progreso' },
    pendiente:   { bg: '#e0e0e0', color: '#757575', label: 'Pendiente' },
    'no iniciado': { bg: '#b0bec5', color: '#fff', label: 'No iniciado' },
  };
  const s = map[status?.toLowerCase()] || map['pendiente'];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 10px', borderRadius: 9999,
      background: s.bg, color: s.color,
      fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap',
    }}>{s.label}</span>
  );
};

const RoleChip = ({ role }) => {
  const map = {
    lider:    { bg: '#1a237e', label: 'Líder de Aseguramiento' },
    decano:   { bg: '#006064', label: 'Decano' },
    director: { bg: '#004d40', label: 'Director de Programa' },
    docente:  { bg: '#37474f', label: 'Docente' },
  };
  const r = map[role] || { bg: '#1a237e', label: role };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '4px 12px', borderRadius: 9999,
      background: r.bg, color: '#fff',
      fontSize: 12, fontWeight: 600,
    }}>{r.label}</span>
  );
};

const StatCard = ({ value, label, sub, color }) => (
  <div style={{
    background: '#fff', borderRadius: 4,
    boxShadow: '0 2px 2px 0 rgba(0,0,0,.14),0 3px 1px -2px rgba(0,0,0,.12),0 1px 5px 0 rgba(0,0,0,.2)',
    padding: '16px 20px', minWidth: 130, display: 'flex', flexDirection: 'column', gap: 4, flex: 1,
  }}>
    <div style={{ fontSize: 28, fontWeight: 700, color: color || '#1a237e', lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: '#9e9e9e' }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: '#757575', marginTop: 2 }}>{sub}</div>}
  </div>
);

const ProgressRow = ({ label, pct, color }) => {
  const barColor = pct >= 80 ? '#43a047' : pct >= 40 ? '#fb8c00' : '#e53935';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '1px solid #f5f5f5' }}>
      <div style={{ fontSize: 12, fontWeight: 500, color: '#424242', width: 200, flexShrink: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</div>
      <div style={{ flex: 1, height: 8, borderRadius: 9999, background: '#e0e0e0', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 9999, background: color || barColor, transition: 'width .4s ease' }} />
      </div>
      <div style={{ fontSize: 11, fontWeight: 600, color: '#757575', width: 36, textAlign: 'right' }}>{pct}%</div>
    </div>
  );
};

const SectionTitle = ({ icon, children }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
    {icon && <i className="material-icons" style={{ fontSize: 20, color: '#1a237e' }}>{icon}</i>}
    <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a237e', letterSpacing: '.01em' }}>{children}</h2>
  </div>
);

const Card = ({ children, style }) => (
  <div style={{
    background: '#fff', borderRadius: 4,
    boxShadow: '0 2px 2px 0 rgba(0,0,0,.14),0 3px 1px -2px rgba(0,0,0,.12),0 1px 5px 0 rgba(0,0,0,.2)',
    padding: 20, ...style,
  }}>{children}</div>
);

const Btn = ({ children, icon, variant = 'primary', onClick, sm, style }) => {
  const variants = {
    primary: { bg: '#1a237e', color: '#fff' },
    accent:  { bg: '#29b6f6', color: '#fff' },
    success: { bg: '#43a047', color: '#fff' },
    danger:  { bg: '#e53935', color: '#fff' },
    flat:    { bg: 'transparent', color: '#1a237e', boxShadow: 'none' },
    outline: { bg: 'transparent', color: '#1a237e', border: '2px solid #1a237e', boxShadow: 'none' },
    light:   { bg: '#e8eaf6', color: '#1a237e', boxShadow: 'none' },
  };
  const v = variants[variant] || variants.primary;
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: sm ? '0 10px' : '0 16px',
      height: sm ? 28 : 36, borderRadius: 4, border: v.border || 'none',
      background: v.bg, color: v.color,
      fontFamily: 'Montserrat, sans-serif',
      fontSize: sm ? 11 : 13, fontWeight: 600, letterSpacing: '.03em',
      cursor: 'pointer', transition: 'filter .15s, box-shadow .2s',
      boxShadow: v.boxShadow !== undefined ? v.boxShadow : '0 2px 2px 0 rgba(0,0,0,.14)',
      whiteSpace: 'nowrap', ...style,
    }}>
      {icon && <i className="material-icons" style={{ fontSize: sm ? 14 : 18 }}>{icon}</i>}
      {children}
    </button>
  );
};

Object.assign(window, { NavBar, StatusChip, RoleChip, StatCard, ProgressRow, SectionTitle, Card, Btn });
