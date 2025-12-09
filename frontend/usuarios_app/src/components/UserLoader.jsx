import React, { useState } from 'react';

// Component responsible for loading data and managing state
function UserLoader({ children }) {
  const [usuarios, setUsuarios] = useState([]);

  function cargarUsuarios() {
    fetch('http://localhost:3001/api/usuarios')
      .then(res => res.json())
      .then(datos => setUsuarios(datos))
      .catch(error => console.error('Error cargando usuarios:', error));
  }

  // Pass the state and function to children
  return children({ usuarios, cargarUsuarios });
}

export default UserLoader;