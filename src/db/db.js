import { createConnection } from 'mysql2';

// create the connection to database
export const connection = createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'usam'
});

if (connection) {
  console.log("Conexión a la base de datos establecida");
} else {
  console.log("Error al conectar a la base de datos");
}