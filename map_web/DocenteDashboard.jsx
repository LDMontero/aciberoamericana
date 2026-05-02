// IBERO MAP — Docente Dashboard

const MY_CHARS = [
  { num: '1.2', factor: 'Factor 1 — Misión y PEP', name: 'Proyecto Educativo del Programa (PEP)', status: 'en progreso', dueDate: '2025-06-15' },
  { num: '3.1', factor: 'Factor 3 — Profesores', name: 'Selección, vinculación y permanencia de profesores', status: 'pendiente', dueDate: '2025-06-20' },
  { num: '3.3', factor: 'Factor 3 — Profesores', name: 'Número, dedicación y nivel de formación de profesores', status: 'pendiente', dueDate: '2025-06-20' },
  { num: '4.4', factor: 'Factor 4 — Procesos Académicos', name: 'Metodologías de enseñanza y aprendizaje', status: 'completado', dueDate: '2025-05-30' },
  { num: '6.1', factor: 'Factor 6 — Investigación', name: 'Grupos y líneas de investigación del programa', status: 'completado', dueDate: '2025-05-28' },
];

const EvidenceForm = ({ char, onClose }) => {
  const [desc, setDesc] = React.useState('');
  const [grad, setGrad] = React.useState('');
  const grades = ['Se cumple plenamente', 'Se cumple en alto grado', 'Se cumple aceptablemente', 'Se cumple insatisfactoriamente', 'No se cumple'];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: 32, width: 560, maxHeight: '90vh', overflow: 'auto', boxShadow: '0 8px 32px rgba(0,0,0,.25)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
          <div>
            <div style={{ fontSize: 10, color: '#9e9e9e', fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 4 }}>{char.factor}</div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a237e', marginBottom: 0 }}>{char.num} — {char.name}</h2>
          </div>
          <button onClick={onClose} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#9e9e9e', padding: 4 }}>
            <i className="material-icons">close</i>
          </button>
        </div>

        <div style={{ height: 1, background: '#f0f0f0', margin: '16px 0' }} />

        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#1a237e', marginBottom: 8 }}>
            Descripción de la característica *
          </label>
          <textarea
            value={desc} onChange={e => setDesc(e.target.value)}
            placeholder="Describa cómo el programa cumple con esta característica, incluyendo evidencias documentales, estadísticas y opiniones de los actores del proceso..."
            style={{ width: '100%', height: 120, padding: '10px 12px', border: '1px solid #e0e0e0', borderRadius: 4, fontFamily: 'Montserrat, sans-serif', fontSize: 13, resize: 'vertical', boxSizing: 'border-box', lineHeight: 1.6 }}
          />
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#1a237e', marginBottom: 8 }}>
            Gradación *
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {grades.map(g => (
              <label key={g} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '8px 12px', borderRadius: 4, background: grad === g ? '#e8eaf6' : 'transparent', border: `1px solid ${grad === g ? '#1a237e' : '#e0e0e0'}`, transition: 'all .15s' }}>
                <input type="radio" name="gradacion" value={g} checked={grad === g} onChange={() => setGrad(g)} style={{ accentColor: '#1a237e' }} />
                <span style={{ fontSize: 13, color: '#212121', fontWeight: grad === g ? 600 : 400 }}>{g}</span>
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#1a237e', marginBottom: 8 }}>
            Evidencias adjuntas
          </label>
          <div style={{ border: '2px dashed #e0e0e0', borderRadius: 4, padding: '20px', textAlign: 'center', color: '#9e9e9e', cursor: 'pointer' }}>
            <i className="material-icons" style={{ fontSize: 32, color: '#bdbdbd', display: 'block', marginBottom: 8 }}>cloud_upload</i>
            <div style={{ fontSize: 13, marginBottom: 4 }}>Arrastra archivos aquí o haz clic para seleccionar</div>
            <div style={{ fontSize: 11, color: '#bdbdbd' }}>PDF, DOCX, XLSX, PNG — máx. 10 MB</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Btn variant="flat" onClick={onClose}>Cancelar</Btn>
          <Btn icon="save" variant="primary" onClick={onClose}>Guardar evidencia</Btn>
        </div>
      </div>
    </div>
  );
};

const DocenteDashboard = ({ user, onLogout }) => {
  const [selectedChar, setSelectedChar] = React.useState(null);

  const navItems = [
    { id: 'mis-chars', label: 'Mis características', icon: 'assignment' },
    { id: 'enviadas',  label: 'Enviadas',           icon: 'check_circle' },
  ];

  const pending = MY_CHARS.filter(c => c.status !== 'completado').length;
  const done    = MY_CHARS.filter(c => c.status === 'completado').length;

  return (
    <div style={{ fontFamily: 'Montserrat, sans-serif', background: '#fafafa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar userName={user.name} userRole="Docente" activeItem="mis-chars" navItems={navItems} onLogout={onLogout} />

      <div style={{ flex: 1, padding: '28px 32px', maxWidth: 900, margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a237e', marginBottom: 6 }}>
            Bienvenido, {user.name.split(' ')[0]}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <RoleChip role="docente" />
            <span style={{ fontSize: 12, color: '#9e9e9e', fontWeight: 500 }}>Programa: Ingeniería de Sistemas</span>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 24, flexWrap: 'wrap' }}>
          <StatCard value={MY_CHARS.length} label="Mis características" sub="Asignadas por el Director" />
          <StatCard value={done} label="Completadas" sub="Evidencias enviadas" color="#43a047" />
          <StatCard value={pending} label="Pendientes" sub="Requieren tu atención" color="#fb8c00" />
          <StatCard value={`${Math.round(done / MY_CHARS.length * 100)}%`} label="Mi avance" sub="del total asignado" />
        </div>

        {/* Pending alert */}
        {pending > 0 && (
          <div style={{ background: '#fff3e0', border: '1px solid #ffcc80', borderRadius: 4, padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
            <i className="material-icons" style={{ color: '#fb8c00', fontSize: 20 }}>warning</i>
            <span style={{ fontSize: 13, color: '#e65100' }}>Tienes <strong>{pending} característica{pending > 1 ? 's' : ''}</strong> pendiente{pending > 1 ? 's' : ''} de diligenciar. La fecha límite para varias es el 20 de junio.</span>
          </div>
        )}

        {/* Characteristic list */}
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
            <SectionTitle icon="assignment">Mis Características Asignadas</SectionTitle>
          </div>
          {MY_CHARS.map((c, i) => (
            <div key={c.num} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < MY_CHARS.length - 1 ? '1px solid #f0f0f0' : 'none', background: i % 2 === 1 ? '#fafafa' : '#fff' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#e8eaf6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#1a237e', flexShrink: 0 }}>
                {c.num}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#212121', marginBottom: 2 }}>{c.name}</div>
                <div style={{ fontSize: 11, color: '#9e9e9e', fontWeight: 500 }}>{c.factor} · Fecha límite: {c.dueDate}</div>
              </div>
              <StatusChip status={c.status} />
              <Btn
                sm
                variant={c.status === 'completado' ? 'light' : 'primary'}
                icon={c.status === 'completado' ? 'visibility' : 'edit'}
                onClick={() => setSelectedChar(c)}
              >
                {c.status === 'completado' ? 'Ver' : 'Diligenciar'}
              </Btn>
            </div>
          ))}
        </Card>

        {/* Help note */}
        <div style={{ marginTop: 16, padding: '12px 16px', background: '#e8eaf6', borderRadius: 4, display: 'flex', alignItems: 'center', gap: 10 }}>
          <i className="material-icons" style={{ fontSize: 16, color: '#1a237e' }}>info</i>
          <span style={{ fontSize: 12, color: '#283593' }}>Si tienes dudas sobre cómo diligenciar una característica, contacta a tu Director de Programa o al Líder de Aseguramiento.</span>
        </div>
      </div>

      {selectedChar && <EvidenceForm char={selectedChar} onClose={() => setSelectedChar(null)} />}
    </div>
  );
};

Object.assign(window, { DocenteDashboard });
