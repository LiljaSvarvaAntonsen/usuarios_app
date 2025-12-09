import React from 'react';
import UserLoader from './components/UserLoader';
import LoadButton from './components/LoadButton';
import UserList from './components/UserList';
import StatusBar from './components/StatusBar';
import BottomNav from './components/BottomNav';
import catImage from './assets/img/cat.png';
import './styles.css';

function App() {
  return (
    <UserLoader>
      {({ usuarios, cargarUsuarios }) => (
        <div className="app-wrapper">
          <StatusBar />

          {/* Header with search */}
          <div className="app-header">
            <button className="back-button">‹</button>
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Buscar" />
            </div>
          </div>

          {/* Main title */}
          <h1 className="main-title">Listado de usuarios</h1>

          {/* Scrollable content area */}
          <div className="app-content">
            {usuarios.length === 0 ? (
              <div className="empty-state">
                <img 
                  src={catImage}
                  alt="No hay usuarios" 
                  className="empty-state-image"
                />
                <p className="empty-state-text">
                  Aún no hay usuarios cargados... Pulsa el botón para verlos.
                </p>
                <LoadButton onClick={cargarUsuarios} />
              </div>
            ) : (
              <UserList usuarios={usuarios} />
            )}
          </div>

          <BottomNav />
        </div>
      )}
    </UserLoader>
  );
}

export default App;