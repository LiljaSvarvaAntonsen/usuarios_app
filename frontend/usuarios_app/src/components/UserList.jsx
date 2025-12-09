import React from 'react';

function UserList({ usuarios }) {
  return (
    <ul className="user-list">
      {usuarios.map(u => (
        <li key={u.id} className="user-item">
          <img 
            src={u.urlImagen} 
            alt={u.nombre} 
            className="user-avatar"
          />
          <div className="user-info">
            <div className="user-name">
              {u.nombre} {u.apellidos}
            </div>
            <div className="user-birthdate">
              {u.fechaNacimiento}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default UserList;