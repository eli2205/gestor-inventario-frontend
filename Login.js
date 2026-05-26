import React, { useState } from 'react';

/**
 * COMPONENTE: Login
 * DESCRIPCIÓN: Maneja la autenticación de usuarios para el Gestor de Inventario.
 * Incluye el control de la pantalla de error según los prototipos del diseño.
 */
function Login() {
  // Estados para capturar lo que el usuario escribe en los campos
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  
  // Estado para controlar si se muestra la pantalla de error de autenticación
  const [mostrarError, setMostrarError] = useState(false);

  // Función que se ejecuta cuando el usuario da clic al botón "Iniciar Sesión"
  const handleLogin = (e) => {
    e.preventDefault(); // Evita que la página se recargue por defecto

    // Simulación de validación técnica de credenciales
    if (usuario === 'admin' && contrasena === '1234') {
      alert('¡Bienvenido al Sistema Gestor de Inventario!');
      setMostrarError(false);
    } else {
      // Si los datos no coinciden, se activa la pantalla de error diseñada
      setMostrarError(true);
    }
  };

  return (
    <div style={styles.contenedor}>
      {/* DISEÑO DE LA PANTALLA DE INICIAR SESIÓN */}
      {!mostrarError ? (
        <form onSubmit={handleLogin} style={styles.tarjeta}>
          <h2 style={styles.titulo}>Iniciar Sesión</h2>
          
          <div style={styles.campo}>
            <label style={styles.etiqueta}>Usuario:</label>
            <input 
              type="text" 
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="Ingrese su usuario"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.campo}>
            <label style={styles.etiqueta}>Contraseña:</label>
            <input 
              type="password" 
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              placeholder="Ingrese su contraseña"
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.boton}>Iniciar Sesión</button>
          <p style={styles.enlace}>¿No tienes cuenta? Regístrate aquí</p>
        </form>
      ) : (
        /* PANTALLA TRANSVERSAL DE ERROR DE AUTENTICACIÓN (Según maqueta) */
        <div style={styles.tarjetaError}>
          <div style={styles.iconoAlerta}>⚠️</div>
          <h2 style={styles.textoError}>Error: Usuario o contraseña incorrecta</h2>
          <button 
            onClick={() => setMostrarError(false)} 
            style={styles.botonError}
          >
            Aceptar
          </button>
        </div>
      )}
    </div>
  );
}

// Estilos básicos en línea para cumplir con la consistencia visual de las maquetas
const styles = {
  contenedor: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f6f9', fontFamily: 'Arial, sans-serif' },
  tarjeta: { padding: '30px', borderRadius: '8px', backgroundColor: '#ffffff', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '320px', textAlign: 'center' },
  titulo: { color: '#0056b3', marginBottom: '20px' },
  campo: { marginBottom: '15px', textAlign: 'left' },
  etiqueta: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' },
  input: { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  boton: { width: '100%', padding: '10px', backgroundColor: '#0056b3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' },
  enlace: { color: '#28a745', fontSize: '13px', marginTop: '15px', cursor: 'pointer' },
  tarjetaError: { padding: '30px', borderRadius: '8px', backgroundColor: '#ffffff', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '320px', textAlign: 'center', borderTop: '5px solid #dc3545' },
  iconoAlerta: { fontSize: '50px', color: '#dc3545', marginBottom: '10px' },
  textoError: { fontSize: '18px', color: '#333', marginBottom: '20px' },
  botonError: { padding: '8px 25px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }
};

export default Login;