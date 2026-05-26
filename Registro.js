import React, { useState } from 'react';

/**
 * COMPONENTE: Registro
 * DESCRIPCIÓN: Formulario técnico para dar de alta nuevos usuarios en el sistema.
 * Captura los datos obligatorios del prototipo: Nombre, Apellido, Cédula y Fecha de nacimiento.
 */
function Registro() {
  // Estados para controlar cada campo del formulario (Componentes Controlados)
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [cedula, setCedula] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');

  // Manejador del envío de datos
  const handleRegistro = (e) => {
    e.preventDefault(); // Detiene la recarga de la página

    // Validación básica: Verificar que la cédula contenga solo números
    if (isNaN(cedula)) {
      alert('Error: La cédula debe ser un número válido sin puntos ni comas.');
      return;
    }

    // Mensaje de éxito simulando el procesamiento de datos del frontend
    alert(Usuario Registrado Exitosamente:\nNombre: ${nombre} ${apellido}\nCédula: ${cedula});
    
    // Limpiar los campos del formulario después del registro
    setNombre('');
    setApellido('');
    setCedula('');
    setFechaNacimiento('');
  };

  return (
    <div style={styles.contenedor}>
      <form onSubmit={handleRegistro} style={styles.tarjeta}>
        <h2 style={styles.titulo}>Registro de Usuario</h2>
        
        {/* CAMPO: Nombre */}
        <div style={styles.campo}>
          <label style={styles.etiqueta}>Nombre:</label>
          <input 
            type="text" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ingrese su nombre"
            style={styles.input}
            required
          />
        </div>

        {/* CAMPO: Apellido */}
        <div style={styles.campo}>
          <label style={styles.etiqueta}>Apellido:</label>
          <input 
            type="text" 
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            placeholder="Ingrese su apellido"
            style={styles.input}
            required
          />
        </div>

        {/* CAMPO: Cédula (Campo crítico para auditoría de inventarios) */}
        <div style={styles.campo}>
          <label style={styles.etiqueta}>Cédula:</label>
          <input 
            type="text" 
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
            placeholder="Número de documento"
            style={styles.input}
            required
          />
        </div>

        {/* CAMPO: Fecha de Nacimiento */}
        <div style={styles.campo}>
          <label style={styles.etiqueta}>Fecha de nacimiento:</label>
          <input 
            type="date" 
            value={fechaNacimiento}
            onChange={(e) => setFechaNacimiento(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <button type="submit" style={styles.boton}>Registrar</button>
      </form>
    </div>
  );
}

// Estilos en línea para mantener la identidad visual del Gestor de Inventario
const styles = {
  contenedor: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f6f9', fontFamily: 'Arial, sans-serif' },
  tarjeta: { padding: '30px', borderRadius: '8px', backgroundColor: '#ffffff', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '340px', textAlign: 'center' },
  titulo: { color: '#0056b3', marginBottom: '20px' },
  campo: { marginBottom: '15px', textAlign: 'left' },
  etiqueta: { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' },
  input: { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' },
  boton: { width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }
};

export default Registro;