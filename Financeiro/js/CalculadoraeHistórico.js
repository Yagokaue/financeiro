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

    // Lógica dos botões (Placeholder para as próximas páginas)
    const btnHistorico = document.getElementById('btnHistorico');
    const btnInserir = document.getElementById('btnInserir');

    if (btnHistorico) {
        btnHistorico.addEventListener('click', () => {
            // Redireciona para a página de histórico quando criada
            alert('Redirecionando para o Histórico...');
            // window.location.href = 'historico.html';
        });
    }

    if (btnInserir) {
        btnInserir.addEventListener('click', () => {
            // Redireciona para a página de inserção quando criada
            alert('Redirecionando para Inserir Informações...');
            // window.location.href = 'inserir-infos.html';
        });
    }
});