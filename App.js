import React, { useState } from 'react';
import Login from './Login';
import Registro from './Registro';

/**
 * COMPONENTE PRINCIPAL: App
 * DESCRIPCIÓN: Actúa como el contenedor central del Gestor de Inventarios.
 * Permite alternar fácilmente entre la pantalla de Login y la de Registro.
 */
function App() {
  // Estado para controlar qué pantalla se está visualizando en el frontend
  const [vistaActual, setVistaActual] = useState('login');

  return (
    <div style={styles.contenedorGlobal}>
      {/* BARRA SUPERIOR DE CONMUTACIÓN DE VISTAS (Para revisión del instructor) */}
      <nav style={styles.barraNavegacion}>
        <span style={styles.logoSistema}>📦 Gestor de Inventario</span>
        <div>
          <button 
            onClick={() => setVistaActual('login')} 
            style={{
              ...styles.botonNav, 
              backgroundColor: vistaActual === 'login' ? '#28a745' : '#0056b3'
            }}
          >
            Ver Login
          </button>
          <button 
            onClick={() => setVistaActual('registro')} 
            style={{
              ...styles.botonNav, 
              backgroundColor: vistaActual === 'registro' ? '#28a745' : '#0056b3'
            }}
          >
            Ver Registro
          </button>
        </div>
      </nav>

      {/* RENDERIZADO CONDICIONAL DE LOS COMPONENTES */}
      <main style={styles.contenidoPrincipal}>
        {vistaActual === 'login' ? <Login /> : <Registro />}
      </main>
    </div>
  );
}

// Estilos globales para unificar la navegación del prototipo
const styles = {
  contenedorGlobal: { display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f4f6f9', fontFamily: 'Arial, sans-serif' },
  barraNavegacion: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0056b3', padding: '10px 20px', color: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  logoSistema: { fontWeight: 'bold', fontSize: '18px' },
  botonNav: { color: 'white', border: 'none', padding: '8px 15px', marginLeft: '10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', transition: 'background-color 0.3s' },
  contenidoPrincipal: { flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }
};

export default App;