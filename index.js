import express from 'express';
import usuariosRoutes from './routes/usuariosRoutes.js';
import produtosRoutes from './routes/produtosRoutes.js';
import pedidosRoutes from './routes/pedidosRoutes.js';

const app = express();
const PORT = 8080;

// Rota principal
app.get('/', (req, res) => {
    res.send('Servidor de e-commerce online!');
});

// Rotas modularizadas
app.use('/usuarios', usuariosRoutes);
app.use('/produtos', produtosRoutes);
app.use('/pedidos', pedidosRoutes);

// Middleware para rotas não encontradas (Erro 404)
app.use((req, res) => {
    res.status(404).send('Recurso não encontrado no servidor!');
});

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
