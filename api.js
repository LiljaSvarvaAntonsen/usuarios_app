import http from 'http';

// Array with your class students
const USUARIOS = [
  { id: 1, nombre: 'Iván',   apellidos: 'Ezquerro Muñoz',         urlImagen: 'https://picsum.photos/seed/ivan/150',  fechaNacimiento: '1999-11-04' },
  { id: 2, nombre: 'Adrián', apellidos: 'Laga Lambea',             urlImagen: 'https://picsum.photos/seed/adrian/150',  fechaNacimiento: '2004-04-20' },
  { id: 3, nombre: 'Víctor', apellidos: 'Simón Garcés',            urlImagen: 'https://picsum.photos/seed/victor/150',  fechaNacimiento: '2006-02-18' },
  { id: 4, nombre: 'Rafael', apellidos: 'Valerio Villalba',        urlImagen: 'https://picsum.photos/seed/rafael/150',  fechaNacimiento: '2000-04-05' },
  { id: 5, nombre: 'Nerea',  apellidos: 'Pellés Ferrer',           urlImagen: 'https://picsum.photos/seed/nerea/150', fechaNacimiento: '2005-10-28' },
  { id: 6, nombre: 'Ruben',  apellidos: 'Pasamon Finol',           urlImagen: 'https://picsum.photos/seed/ruben/150',  fechaNacimiento: '2005-05-10' },
  { id: 7, nombre: 'Victor', apellidos: 'Lacruz Sancho',           urlImagen: 'https://picsum.photos/seed/victor2/150',  fechaNacimiento: '2006-10-07' },
  { id: 8, nombre: 'Lucas',  apellidos: 'Pérez García',            urlImagen: 'https://picsum.photos/seed/lucas/150',  fechaNacimiento: '2005-04-12' },
  { id: 9, nombre: 'Irene',  apellidos: 'Fernández Romeo',         urlImagen: 'https://picsum.photos/seed/irene/150', fechaNacimiento: '1999-04-12' },
  { id: 10, nombre: 'Lilja', apellidos: 'Svarva Antonsen',         urlImagen: 'https://picsum.photos/seed/lilja/150', fechaNacimiento: '1990-02-20' }
];

// HTTP server with basic CORS
const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  // Route: GET /api/usuarios
  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(USUARIOS));
    return;
  }

  res.writeHead(404);
  res.end('No encontrado');
});

// Start server
server.listen(3001, () => {
  console.log('Servidor API muy sencillo en http://localhost:3001/api/usuarios');
});