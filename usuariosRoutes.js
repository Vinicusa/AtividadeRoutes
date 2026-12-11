import express from 'express';

const router = express.Router();

// GET /usuarios
router.get('/', (req, res) => {
    res.send('Lista de todos os usuários cadatrados');
});

// GET /usuarios/perfil
router.get('/perfil', (req, res) => {
    res.send('Página de perfil do usuário logado');
});

// GET /usuarios/login
router.get('/login', (req, res) => {
    res.send('Formulário de login de usuários');
});

// GET /usuarios/:id
router.get('/:id', (req, res) => {
    const id = req.params.id;
    res.send(`Detalhes do usuário com ID: ${id}`);
});

export default router;
