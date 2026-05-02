// IBERO MAP — Decano Dashboard

const DecanoPrograms = [
  { name: 'Ingeniería de Sistemas',    type: 'Renovación',     status: 'en progreso', pct: 78, director: 'Laura Gómez' },
  { name: 'Ingeniería Industrial',     type: 'Autoevaluación', status: 'en progreso', pct: 45, director: 'Pablo Mora' },
  { name: 'Ingeniería Electrónica',    type: 'Renovación',     status: 'no iniciado', pct: 8,  director: 'Ana Ríos' },
];

const DecanoBarChart = ({ programs }) => {
  const max = 100;
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, height: 160, padding: '0 8px' }}>
      {programs.map(p => {
        const barH = Math.max(8, (p.pct / max) * 130);
        const color = p.pct >= 80 ? '#43a047' : p.pct >= 40 ? '#fb8c00' : '#e53935';
        return (
          <div key={p.name} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color }}>{p.pct}%</div>
            <div style={{ width: '100%', maxWidth: 60, height: barH, background: color, borderRadius: '4px 4px 0 0', transition: 'height .4s' }} />
            <div style={{ fontSize: 10, color: '#757575', textAlign: 'center', lineHeight: 1.3, fontWeight: 500 }}>
              {p.name.split(' ').slice(0, 2).join(' ')}
            </div>
          </div>
        );
      })}
      <style>{`.bar-axis { border-top: 2px solid #e0e0e0; }`}</style>
    </div>
  );
};

const DecanoDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = React.useState('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', onClick: () => setActiveTab('dashboard') },
    { id: 'programas', label: 'Programas', icon: 'list',      onClick: () => setActiveTab('programas') },
    { id: 'reportes',  label: 'Reportes',  icon: 'bar_chart', onClick: () => setActiveTab('reportes') },
  ];

  const totalChars = 41 * DecanoPrograms.length;
  const completedChars = DecanoPrograms.reduce((a, p) => a + Math.round(41 * p.pct / 100), 0);

  return (
    <div style={{ fontFamily: 'Montserrat, sans-serif', background: '#fafafa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar userName={user.name} userRole="Decano — Facultad de Ingeniería" activeItem={activeTab} navItems={navItems} onLogout={onLogout} />

      <div style={{ flex: 1, padding: '28px 32px', maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 6 }}>
            Bienvenido, {user.name.split(' ')[0]}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <RoleChip role="decano" />
            <span style={{ fontSize: 12, color: '#9e9e9e' }}>Facultad de Ingeniería · 3 programas</span>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 28, flexWrap: 'wrap' }}>
          <StatCard value={DecanoPrograms.length} label="Programas" sub="Facultad de Ingeniería" />
          <StatCard value={completedChars} label="Características" sub={`de ${totalChars} completadas`} />
          <StatCard value={`${Math.round(DecanoPrograms.reduce((a,p)=>a+p.pct,0)/DecanoPrograms.length)}%`} label="Avance promedio" sub="Facultad de Ingeniería" />
          <StatCard value="2025" label="Año de renovación" sub="Decreto 1330 de 2019" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          {/* Bar chart */}
          <Card>
            <SectionTitle icon="bar_chart">Avance por Programa</SectionTitle>
            <DecanoBarChart programs={DecanoPrograms} />
            <div style={{ borderTop: '2px solid #e0e0e0', marginTop: 4 }} />
          </Card>

          {/* Summary */}
          <Card>
            <SectionTitle icon="info">Resumen de Avance</SectionTitle>
            {DecanoPrograms.map(p => (
              <ProgressRow key={p.name} label={p.name} pct={p.pct} />
            ))}
            <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[['#43a047','≥ 80% — Completado'], ['#fb8c00','40–79% — En progreso'], ['#e53935','< 40% — Requiere atención']].map(([c, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: '#757575' }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
                  {l}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Programs table — read only */}
        <Card>
          <SectionTitle icon="list">Programas de la Facultad — Solo lectura</SectionTitle>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#e8eaf6' }}>
                {['Programa', 'Tipo Informe', 'Director', 'Estado', 'Avance'].map(h => (
                  <th key={h} style={{ padding: '9px 14px', fontSize: 11, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', color: '#1a237e', textAlign: 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DecanoPrograms.map((p, i) => (
                <tr key={p.name} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 1 ? '#fafafa' : '#fff' }}>
                  <td style={{ padding: '10px 14px', fontSize: 13, fontWeight: 600, color: '#212121' }}>{p.name}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <span style={{ display: 'inline-flex', padding: '2px 9px', borderRadius: 9999, background: '#e8eaf6', color: '#1a237e', fontSize: 11, fontWeight: 600 }}>{p.type}</span>
                  </td>
                  <td style={{ padding: '10px 14px', fontSize: 12, color: '#757575' }}>{p.director}</td>
                  <td style={{ padding: '10px 14px' }}><StatusChip status={p.status} /></td>
                  <td style={{ padding: '10px 14px', minWidth: 140 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 6, borderRadius: 9999, background: '#e0e0e0', overflow: 'hidden' }}>
                        <div style={{ width: `${p.pct}%`, height: '100%', borderRadius: 9999, background: p.pct >= 80 ? '#43a047' : p.pct >= 40 ? '#fb8c00' : '#e53935' }} />
                      </div>
                      <span style={{ fontSize: 11, color: '#757575', fontWeight: 600, width: 32 }}>{p.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 14, padding: '10px 14px', background: '#fff3e0', borderRadius: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="material-icons" style={{ fontSize: 16, color: '#fb8c00' }}>info</i>
            <span style={{ fontSize: 12, color: '#e65100' }}>Vista de solo lectura. Para editar, contacte al Director del Programa correspondiente.</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

Object.assign(window, { DecanoDashboard });
