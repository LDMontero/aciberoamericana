// IBERO MAP — Landing Page View

const LandingView = ({ onLogin }) => {
  const features = [
    { icon: 'assignment', title: 'Formularios MAP estructurados', desc: 'Diligencia los 12 factores y 41 características del proceso de autoevaluación desde una interfaz clara por rol.' },
    { icon: 'content_copy', title: 'Reutilización de contenido', desc: 'El sistema detecta el 80% de contenido compartido entre programas de la misma facultad y lo sugiere automáticamente.' },
    { icon: 'file_download', title: 'Generación automática', desc: 'Genera el Cuadro Maestro en Excel formato oficial IP-FT-27 V04 exigido por el Ministerio de Educación Nacional.' },
  ];

  const roles = [
    { icon: 'admin_panel_settings', key: 'lider',    title: 'Líder de Aseguramiento', desc: 'Administra toda la plataforma y supervisa el avance global de todos los programas.' },
    { icon: 'school',               key: 'decano',   title: 'Decano',                 desc: 'Monitorea los indicadores de su facultad y revisa el avance de cada programa.' },
    { icon: 'manage_accounts',      key: 'director', title: 'Director de Programa',   desc: 'Gestiona el diligenciamiento de su programa específico con los 12 factores.' },
    { icon: 'person',               key: 'docente',  title: 'Docente',                desc: 'Carga las evidencias y descriptores correspondientes a sus características.' },
  ];

  const roleColors = {
    lider: '#1a237e', decano: '#006064', director: '#004d40', docente: '#37474f',
  };

  return (
    <div style={{ fontFamily: 'Montserrat, sans-serif', background: '#fafafa', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{ background: '#1a237e', height: 64, display: 'flex', alignItems: 'center', padding: '0 40px', boxShadow: '0 2px 4px rgba(0,0,0,.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#1a237e' }}>IB</div>
          <div>
            <div style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>MAP Ibero</div>
            <div style={{ color: 'rgba(255,255,255,.6)', fontSize: 10, fontWeight: 500, letterSpacing: '.04em' }}>Autoevaluación de Programas</div>
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <Btn onClick={onLogin} icon="login" variant="light" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', boxShadow: 'none', border: '1px solid rgba(255,255,255,.3)' }}>
          Iniciar sesión
        </Btn>
      </nav>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #1a237e 0%, #283593 60%, #1565c0 100%)', padding: '72px 40px', textAlign: 'center', color: '#fff' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,.15)', borderRadius: 9999, padding: '4px 14px', fontSize: 11, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 24, color: 'rgba(255,255,255,.9)' }}>
            <i className="material-icons" style={{ fontSize: 14 }}>star</i>
            Decreto 1330 · Acuerdo 01 de 2025
          </div>
          <h1 style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-.01em', marginBottom: 20 }}>
            Automatización del<br />Proceso MAP
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: 'rgba(255,255,255,.85)', marginBottom: 36, fontWeight: 400 }}>
            Diligencia el informe de autoevaluación de tu programa en menos tiempo y con menos errores. Once programas, un solo sistema.
          </p>
          <Btn onClick={onLogin} icon="arrow_forward" style={{ height: 52, padding: '0 32px', fontSize: 16, background: '#29b6f6', color: '#fff', boxShadow: '0 4px 16px rgba(41,182,246,.4)' }}>
            Iniciar sesión
          </Btn>
          <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
            {[['11', 'Programas'], ['12', 'Factores'], ['41', 'Características'], ['60%', 'Menos tiempo']].map(([v, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#29b6f6' }}>{v}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,.7)', fontWeight: 500, letterSpacing: '.04em', textTransform: 'uppercase' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What does the system do? */}
      <div style={{ padding: '64px 40px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontSize: 26, fontWeight: 700, color: '#1a237e', textAlign: 'center', marginBottom: 8 }}>¿Qué hace el sistema?</h2>
        <p style={{ textAlign: 'center', color: '#757575', fontSize: 14, marginBottom: 40 }}>Tres capacidades fundamentales para modernizar el proceso MAP</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {features.map(f => (
            <div key={f.icon} style={{ background: '#fff', borderRadius: 4, padding: 28, boxShadow: '0 2px 2px 0 rgba(0,0,0,.14),0 3px 1px -2px rgba(0,0,0,.12),0 1px 5px 0 rgba(0,0,0,.2)', transition: 'box-shadow .2s', cursor: 'default' }}>
              <div style={{ width: 48, height: 48, background: '#e8eaf6', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <i className="material-icons" style={{ fontSize: 26, color: '#1a237e' }}>{f.icon}</i>
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#212121', marginBottom: 10 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: '#757575', lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Roles */}
      <div style={{ background: '#f5f5f5', padding: '64px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ fontSize: 26, fontWeight: 700, color: '#1a237e', textAlign: 'center', marginBottom: 8 }}>Roles del Sistema</h2>
          <p style={{ textAlign: 'center', color: '#757575', fontSize: 14, marginBottom: 40 }}>Cada actor accede a un dashboard personalizado según su rol</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {roles.map(r => (
              <div key={r.key} style={{ background: '#fff', borderRadius: 4, padding: 24, boxShadow: '0 2px 2px 0 rgba(0,0,0,.14),0 3px 1px -2px rgba(0,0,0,.12),0 1px 5px 0 rgba(0,0,0,.2)' }}>
                <div style={{ width: 44, height: 44, background: roleColors[r.key], borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                  <i className="material-icons" style={{ fontSize: 24, color: '#fff' }}>{r.icon}</i>
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#212121', marginBottom: 8 }}>{r.title}</h3>
                <p style={{ fontSize: 12, color: '#757575', lineHeight: 1.6 }}>{r.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Btn onClick={onLogin} icon="arrow_forward" style={{ height: 48, padding: '0 28px', fontSize: 15 }}>
              Iniciar sesión en el sistema
            </Btn>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: '#1a237e', padding: '24px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#1a237e' }}>IB</div>
          <span style={{ color: 'rgba(255,255,255,.8)', fontSize: 13, fontWeight: 500 }}>Corporación Universitaria Iberoamericana</span>
        </div>
        <span style={{ color: 'rgba(255,255,255,.5)', fontSize: 12 }}>Sistema MAP — Proceso de Autoevaluación · {new Date().getFullYear()}</span>
      </div>
    </div>
  );
};

Object.assign(window, { LandingView });
