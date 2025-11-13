import express from 'express';
import cors from 'cors';
import { crearUsuario as crearUsuarios, obtenerUsuarios } from './functions/user.functions.js';

const app = express();

app.use(express.json());
app.use(cors());


app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/users', obtenerUsuarios);

app.post('/users', crearUsuarios);


app.listen(8080, () => {
    console.log('Server is running on http://localhost:8080');
});