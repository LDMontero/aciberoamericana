// IBERO MAP — Líder de Aseguramiento Dashboard

const programs = [
  { id: 1, name: 'Ingeniería de Sistemas', faculty: 'Ingeniería', type: 'Renovación',     status: 'en progreso', pct: 78 },
  { id: 2, name: 'Psicología',             faculty: 'Ciencias Humanas', type: 'Acreditación', status: 'completado',  pct: 92 },
  { id: 3, name: 'Administración de Emp.', faculty: 'Ciencias Empresariales', type: 'Renovación', status: 'en progreso', pct: 55 },
  { id: 4, name: 'Derecho',                faculty: 'Ciencias Jurídicas', type: 'Autoevaluación', status: 'no iniciado', pct: 0 },
  { id: 5, name: 'Contaduría Pública',     faculty: 'Ciencias Empresariales', type: 'Renovación', status: 'en progreso', pct: 41 },
  { id: 6, name: 'Medicina',               faculty: 'Ciencias de la Salud', type: 'Acreditación', status: 'completado', pct: 88 },
  { id: 7, name: 'Enfermería',             faculty: 'Ciencias de la Salud', type: 'Renovación', status: 'no iniciado', pct: 4 },
];

const LiderDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [showModal, setShowModal] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard',  icon: 'dashboard',  onClick: () => setActiveTab('dashboard') },
    { id: 'programas', label: 'Programas',  icon: 'list',       onClick: () => setActiveTab('programas') },
    { id: 'reportes',  label: 'Reportes',   icon: 'bar_chart',  onClick: () => setActiveTab('reportes') },
    { id: 'usuarios',  label: 'Usuarios',   icon: 'group',      onClick: () => setActiveTab('usuarios') },
  ];

  const completed = programs.filter(p => p.status === 'completado').length;
  const inProgress = programs.filter(p => p.status === 'en progreso').length;
  const notStarted = programs.filter(p => p.status === 'no iniciado').length;
  const avgPct = Math.round(programs.reduce((a, p) => a + p.pct, 0) / programs.length);

  return (
    <div style={{ fontFamily: 'Montserrat, sans-serif', background: '#fafafa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar userName={user.name} userRole="Líder de Aseguramiento" activeItem={activeTab} navItems={navItems} onLogout={onLogout} />

      <div style={{ flex: 1, padding: '28px 32px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 4 }}>
              Bienvenida, {user.name.split(' ')[0]}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <RoleChip role="lider" />
              <span style={{ fontSize: 12, color: '#9e9e9e' }}>Visión global del sistema</span>
            </div>
          </div>
          <Btn icon="add" onClick={() => setShowModal(true)}>Nuevo Programa</Btn>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 28, flexWrap: 'wrap' }}>
          <StatCard value={programs.length} label="Programas activos" sub="En renovación 2025" />
          <StatCard value={inProgress} label="En curso" sub="Autoevaluaciones activas" />
          <StatCard value={`${avgPct}%`} label="Avance promedio" sub="Características completadas" />
          <StatCard value={notStarted} label="Sin iniciar" sub="Requieren atención" color="#e53935" />
        </div>

        {/* Programs table */}
        <Card>
          <SectionTitle icon="list">Programas Académicos</SectionTitle>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#e8eaf6' }}>
                {['Programa', 'Facultad', 'Tipo Informe', 'Estado', 'Avance', 'Acciones'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', fontSize: 11, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', color: '#1a237e', textAlign: 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {programs.map((p, i) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 1 ? '#fafafa' : '#fff' }}>
                  <td style={{ padding: '11px 14px', fontSize: 13, fontWeight: 600, color: '#212121' }}>{p.name}</td>
                  <td style={{ padding: '11px 14px', fontSize: 12, color: '#757575' }}>{p.faculty}</td>
                  <td style={{ padding: '11px 14px' }}>
                    <span style={{ display: 'inline-flex', padding: '3px 10px', borderRadius: 9999, background: '#e8eaf6', color: '#1a237e', fontSize: 11, fontWeight: 600 }}>{p.type}</span>
                  </td>
                  <td style={{ padding: '11px 14px' }}><StatusChip status={p.status} /></td>
                  <td style={{ padding: '11px 14px', minWidth: 140 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 6, borderRadius: 9999, background: '#e0e0e0', overflow: 'hidden' }}>
                        <div style={{ width: `${p.pct}%`, height: '100%', borderRadius: 9999, background: p.pct >= 80 ? '#43a047' : p.pct >= 40 ? '#fb8c00' : '#e53935', transition: 'width .4s' }} />
                      </div>
                      <span style={{ fontSize: 11, color: '#757575', fontWeight: 600, width: 32 }}>{p.pct}%</span>
                    </div>
                  </td>
                  <td style={{ padding: '11px 14px' }}>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button style={{ width: 28, height: 28, border: 'none', borderRadius: 4, background: 'transparent', color: '#1a237e', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="material-icons" style={{ fontSize: 16 }}>visibility</i>
                      </button>
                      <button style={{ width: 28, height: 28, border: 'none', borderRadius: 4, background: 'transparent', color: '#1a237e', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="material-icons" style={{ fontSize: 16 }}>edit</i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Export button */}
        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
          <Btn icon="file_download" variant="accent">Generar Cuadro Maestro Excel</Btn>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div style={{ background: '#fff', borderRadius: 8, padding: 32, width: 440, boxShadow: '0 8px 32px rgba(0,0,0,.25)' }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1a237e', marginBottom: 20 }}>Nuevo Programa</h2>
            {[['Nombre del Programa', 'text', 'Ej: Ingeniería Ambiental'], ['Código SNIES', 'text', 'Ej: 12345'], ['Facultad', 'text', 'Ej: Ingeniería']].map(([label, type, ph]) => (
              <div key={label} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#1a237e', marginBottom: 6 }}>{label}</label>
                <input type={type} placeholder={ph} style={{ width: '100%', height: 40, padding: '0 12px', border: '1px solid #e0e0e0', borderRadius: 4, fontFamily: 'Montserrat, sans-serif', fontSize: 13, boxSizing: 'border-box' }} />
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 24 }}>
              <Btn variant="flat" onClick={() => setShowModal(false)}>Cancelar</Btn>
              <Btn icon="save" onClick={() => setShowModal(false)}>Guardar</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

Object.assign(window, { LiderDashboard, programs });
