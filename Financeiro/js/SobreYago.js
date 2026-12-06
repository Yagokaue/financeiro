// ============================================================
// 🔒 PROTEÇÃO DE ROTA - Verifica se o usuário está logado
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = localStorage.getItem('usuarioLogado');

    if (usuarioLogado !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Menu mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Link da calculadora (ainda em desenvolvimento)
    const linkCalc = document.querySelector('a[href="#calculadora"]');
    if (linkCalc) {
        linkCalc.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Seção "Calculadora e histórico" em desenvolvimento.');
        });
    }
});