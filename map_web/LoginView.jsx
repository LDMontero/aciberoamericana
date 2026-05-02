// IBERO MAP — Login View

const LoginView = ({ onLogin }) => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const USERS = [
    { email: 'lider@ibero.edu.co',    password: '1234', role: 'lider',    name: 'Mónica Torres' },
    { email: 'decano@ibero.edu.co',   password: '1234', role: 'decano',   name: 'Jorge Hernández' },
    { email: 'director@ibero.edu.co', password: '1234', role: 'director', name: 'Laura Gómez' },
    { email: 'docente@ibero.edu.co',  password: '1234', role: 'docente',  name: 'Carlos Ruiz' },
  ];

  const roleHints = [
    { label: 'Líder de Aseg.', email: 'lider@ibero.edu.co' },
    { label: 'Decano',         email: 'decano@ibero.edu.co' },
    { label: 'Director',       email: 'director@ibero.edu.co' },
    { label: 'Docente',        email: 'docente@ibero.edu.co' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(u => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.');
      }
      setLoading(false);
    }, 700);
  };

  const inputStyle = {
    width: '100%', height: 44, padding: '0 14px',
    border: '1px solid #e0e0e0', borderRadius: 4,
    fontFamily: 'Montserrat, sans-serif', fontSize: 14,
    color: '#212121', background: '#fafafa', outline: 'none',
    transition: 'border-color .2s',
    boxSizing: 'border-box',
  };
  const labelStyle = {
    display: 'block', fontSize: 11, fontWeight: 700,
    letterSpacing: '.06em', textTransform: 'uppercase',
    color: '#1a237e', marginBottom: 6,
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'linear-gradient(135deg, #1a237e 0%, #283593 60%, #1565c0 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Montserrat, sans-serif', padding: 20,
    }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 60, height: 60, background: '#fff', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 800, color: '#1a237e',
            margin: '0 auto 16px', boxShadow: '0 4px 16px rgba(0,0,0,.2)',
          }}>IB</div>
          <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 800, marginBottom: 4 }}>MAP Ibero</h1>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 13, fontWeight: 400 }}>
            Sistema de Autoevaluación de Programas
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: '#fff', borderRadius: 8, padding: 36,
          boxShadow: '0 8px 32px rgba(0,0,0,.25)',
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#212121', marginBottom: 24 }}>
            Iniciar sesión
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 18 }}>
              <label style={labelStyle}>Correo institucional</label>
              <input
                type="email" value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="usuario@ibero.edu.co"
                style={inputStyle} required
              />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={labelStyle}>Contraseña</label>
              <input
                type="password" value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={inputStyle} required
              />
            </div>

            {error && (
              <div style={{
                background: '#ffebee', border: '1px solid #ef9a9a',
                borderRadius: 4, padding: '10px 14px', marginBottom: 18,
                display: 'flex', alignItems: 'flex-start', gap: 8,
              }}>
                <i className="material-icons" style={{ fontSize: 18, color: '#e53935', flexShrink: 0 }}>error</i>
                <span style={{ fontSize: 12, color: '#b71c1c' }}>{error}</span>
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              width: '100%', height: 46, borderRadius: 4, border: 'none',
              background: loading ? '#9e9e9e' : '#1a237e', color: '#fff',
              fontFamily: 'Montserrat, sans-serif', fontSize: 15, fontWeight: 700,
              cursor: loading ? 'default' : 'pointer', letterSpacing: '.03em',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              boxShadow: '0 2px 8px rgba(26,35,126,.3)',
            }}>
              {loading
                ? <><i className="material-icons" style={{ fontSize: 18, animation: 'spin 1s linear infinite' }}>refresh</i> Verificando...</>
                : <><i className="material-icons" style={{ fontSize: 18 }}>login</i> Ingresar al sistema</>
              }
            </button>
          </form>

          {/* Quick login hints */}
          <div style={{ marginTop: 24, borderTop: '1px solid #f0f0f0', paddingTop: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#9e9e9e', marginBottom: 10 }}>
              Acceso rápido (demo)
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {roleHints.map(r => (
                <button key={r.email} onClick={() => { setEmail(r.email); setPassword('1234'); }} style={{
                  padding: '4px 10px', borderRadius: 9999, border: '1px solid #e0e0e0',
                  background: '#fafafa', color: '#1a237e',
                  fontFamily: 'Montserrat, sans-serif', fontSize: 11, fontWeight: 600,
                  cursor: 'pointer',
                }}>{r.label}</button>
              ))}
            </div>
            <p style={{ fontSize: 10, color: '#bdbdbd', marginTop: 8 }}>Contraseña para todos: 1234</p>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

Object.assign(window, { LoginView });
