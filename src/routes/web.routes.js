import express from 'express';

const router = express.Router();

// Página principal - redirige a signin
router.get('/', (req, res) => {
    res.redirect('/signin');
});

// Páginas de autenticación
router.get('/signin', (req, res) => {
    res.render('signin');
});

router.get('/signup', (req, res) => {
    res.render('signup');
});

// Páginas protegidas (la verificación se hace en el frontend por ahora)
router.get('/profile', (req, res) => {
    res.render('profile');
});

router.get('/dashboard', (req, res) => {
    res.render('user-dashboard');
});

router.get('/admin', (req, res) => {
    res.render('admin-dashboard');
});

// Páginas de error
router.get('/403', (req, res) => {
    res.status(403).render('403');
});

router.get('/404', (req, res) => {
    res.status(404).render('404');
});

// Cerrar sesión
router.get('/logout', (req, res) => {
    res.redirect('/signin');
});

// Manejar rutas no encontradas
router.get('*', (req, res) => {
    res.status(404).render('404');
});

export default router;