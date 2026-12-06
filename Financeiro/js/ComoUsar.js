// ============================================================
// 🔒 PROTEÇÃO DE ROTA - Verifica se o usuário está logado
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = localStorage.getItem('usuarioLogado');

    if (usuarioLogado !== 'true') {
        // Redireciona para login se não estiver autenticado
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

    // Links das outras seções (placeholder por enquanto)
    const secoes = ['dicas', 'sobre', 'calculadora'];
    secoes.forEach(id => {
        const link = document.querySelector(`a[href="#${id}"]`);
        if (link) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                alert(`Seção "${link.textContent}" em desenvolvimento.`);
            });
        }
    });
});