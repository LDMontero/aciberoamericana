// IBERO MAP — Director de Programa Dashboard

const FACTORS = [
  { num: 1,  name: 'Misión y Proyecto Educativo del Programa', chars: [
    { num: '1.1', name: 'Misión institucional y del programa', status: 'completado' },
    { num: '1.2', name: 'Proyecto Educativo del Programa (PEP)', status: 'en progreso' },
    { num: '1.3', name: 'Relevancia académica y pertinencia social', status: 'completado' },
    { num: '1.4', name: 'Selección y evaluación de estudiantes', status: 'pendiente' },
  ]},
  { num: 2, name: 'Estudiantes', chars: [
    { num: '2.1', name: 'Deberes y derechos de los estudiantes', status: 'completado' },
    { num: '2.2', name: 'Admisión y permanencia estudiantil', status: 'en progreso' },
    { num: '2.3', name: 'Sistemas de estímulos y créditos', status: 'pendiente' },
  ]},
  { num: 3, name: 'Profesores', chars: [
    { num: '3.1', name: 'Selección, vinculación y permanencia', status: 'pendiente' },
    { num: '3.2', name: 'Estatuto profesoral', status: 'pendiente' },
    { num: '3.3', name: 'Número, dedicación y nivel de formación', status: 'pendiente' },
  ]},
  { num: 4, name: 'Procesos Académicos', chars: [
    { num: '4.1', name: 'Integralidad del currículo', status: 'pendiente' },
    { num: '4.2', name: 'Flexibilidad del currículo', status: 'pendiente' },
    { num: '4.3', name: 'Interdisciplinariedad', status: 'pendiente' },
    { num: '4.4', name: 'Metodologías de enseñanza y aprendizaje', status: 'pendiente' },
  ]},
  { num: 5,  name: 'Visibilidad Nacional e Internacional', chars: [
    { num: '5.1', name: 'Inserción en redes académicas', status: 'pendiente' },
  ]},
  { num: 6,  name: 'Investigación, Innovación y Creación', chars: [
    { num: '6.1', name: 'Grupos y líneas de investigación', status: 'pendiente' },
    { num: '6.2', name: 'Formación para la investigación', status: 'pendiente' },
  ]},
  { num: 7,  name: 'Bienestar Institucional', chars: [
    { num: '7.1', name: 'Políticas de bienestar institucional', status: 'pendiente' },
  ]},
  { num: 8,  name: 'Organización, Administración y Gestión', chars: [
    { num: '8.1', name: 'Organización, administración y gestión del programa', status: 'pendiente' },
  ]},
  { num: 9,  name: 'Impacto de los Egresados', chars: [
    { num: '9.1', name: 'Seguimiento de egresados', status: 'pendiente' },
    { num: '9.2', name: 'Impacto de los egresados', status: 'pendiente' },
  ]},
  { num: 10, name: 'Recursos Físicos y Financieros', chars: [
    { num: '10.1', name: 'Recursos físicos', status: 'pendiente' },
    { num: '10.2', name: 'Presupuesto del programa', status: 'pendiente' },
  ]},
  { num: 11, name: 'Internacionalización', chars: [
    { num: '11.1', name: 'Política de internacionalización', status: 'pendiente' },
  ]},
  { num: 12, name: 'Autoevaluación y Autorregulación', chars: [
    { num: '12.1', name: 'Sistemas de autoevaluación', status: 'pendiente' },
    { num: '12.2', name: 'Resultados y mejoramiento continuo', status: 'pendiente' },
  ]},
];

const DirectorDashboard = ({ user, onLogout }) => {
  const [openFactor, setOpenFactor] = React.useState(1);
  const [activeTab, setActiveTab] = React.useState('factores');

  const navItems = [
    { id: 'factores',  label: 'Factores MAP', icon: 'assignment',    onClick: () => setActiveTab('factores') },
    { id: 'avance',    label: 'Mi avance',    icon: 'bar_chart',     onClick: () => setActiveTab('avance') },
    { id: 'reutilizar',label: 'Reutilizar',   icon: 'content_copy',  onClick: () => setActiveTab('reutilizar') },
  ];

  const allChars = FACTORS.flatMap(f => f.chars);
  const completedCount = allChars.filter(c => c.status === 'completado').length;
  const inProgressCount = allChars.filter(c => c.status === 'en progreso').length;
  const pct = Math.round((completedCount + inProgressCount * 0.5) / allChars.length * 100);

  const statusColors = { completado: '#43a047', 'en progreso': '#fb8c00', pendiente: '#e0e0e0' };
  const statusLabels = { completado: 'Completado', 'en progreso': 'En progreso', pendiente: 'Pendiente' };
  const statusTextColors = { completado: '#fff', 'en progreso': '#fff', pendiente: '#757575' };

  return (
    <div style={{ fontFamily: 'Montserrat, sans-serif', background: '#fafafa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar userName={user.name} userRole="Director de Programa" activeItem={activeTab} navItems={navItems} onLogout={onLogout} />

      <div style={{ flex: 1, padding: '28px 32px', maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 6 }}>
              Bienvenida, {user.name.split(' ')[0]}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <RoleChip role="director" />
              <span style={{ fontSize: 12, color: '#9e9e9e', fontWeight: 500 }}>Programa: Ingeniería de Sistemas</span>
              <span style={{ display: 'inline-flex', padding: '3px 10px', borderRadius: 9999, background: '#e8eaf6', color: '#1a237e', fontSize: 11, fontWeight: 600 }}>Renovación</span>
            </div>
          </div>
          <Btn icon="file_download" variant="accent" sm>Generar Excel</Btn>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 24, flexWrap: 'wrap' }}>
          <StatCard value={allChars.length} label="Características" sub="41 en total (12 factores)" />
          <StatCard value={completedCount} label="Completadas" sub="Con descripción y gradación" color="#43a047" />
          <StatCard value={inProgressCount} label="En progreso" sub="Información parcial" color="#fb8c00" />
          <StatCard value={`${pct}%`} label="Avance total" sub="Estimado del programa" />
        </div>

        {/* Reutilización banner */}
        <div style={{ background: '#e8eaf6', borderRadius: 4, padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
          <i className="material-icons" style={{ fontSize: 20, color: '#1a237e' }}>content_copy</i>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#1a237e' }}>Motor de reutilización activo — </span>
            <span style={{ fontSize: 13, color: '#424242' }}>Se detectaron 8 características compartidas con Ingeniería Industrial. ¿Deseas importar su contenido?</span>
          </div>
          <Btn variant="light" sm>Revisar sugerencias</Btn>
        </div>

        {/* Factor Accordion */}
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
            <SectionTitle icon="assignment">12 Factores MAP — Acuerdo 01 de 2025</SectionTitle>
          </div>
          {FACTORS.map(factor => {
            const done = factor.chars.filter(c => c.status === 'completado').length;
            const isOpen = openFactor === factor.num;
            return (
              <div key={factor.num} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <div
                  onClick={() => setOpenFactor(isOpen ? null : factor.num)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 20px', cursor: 'pointer', background: isOpen ? '#fafafa' : '#fff', transition: 'background .15s' }}
                >
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#1a237e', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                    {factor.num}
                  </div>
                  <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: '#1a237e' }}>{factor.name}</div>
                  <div style={{ fontSize: 11, color: '#9e9e9e', fontWeight: 500, whiteSpace: 'nowrap' }}>{done} / {factor.chars.length} completadas</div>
                  <i className="material-icons" style={{ fontSize: 20, color: '#9e9e9e', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}>expand_more</i>
                </div>
                {isOpen && (
                  <div style={{ padding: '0 20px 14px 62px' }}>
                    {factor.chars.map(c => (
                      <div key={c.num} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}>
                        <span style={{ fontSize: 11, color: '#9e9e9e', fontWeight: 600, width: 30, flexShrink: 0 }}>{c.num}</span>
                        <span style={{ flex: 1, fontSize: 12, color: '#424242' }}>{c.name}</span>
                        <span style={{
                          display: 'inline-flex', padding: '2px 9px', borderRadius: 9999,
                          background: statusColors[c.status], color: statusTextColors[c.status],
                          fontSize: 10, fontWeight: 600, whiteSpace: 'nowrap',
                        }}>{statusLabels[c.status]}</span>
                        <Btn sm variant={c.status === 'completado' ? 'light' : 'primary'} icon={c.status === 'completado' ? 'visibility' : 'edit'}>
                          {c.status === 'completado' ? 'Ver' : 'Diligenciar'}
                        </Btn>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
};

Object.assign(window, { DirectorDashboard });
