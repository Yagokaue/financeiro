import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
    getAuth, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// 🔧 COLE AQUI SUAS CREDENCIAIS DO FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyBN3l4j7_0CUyKBYSu5FlyrJTDykv4h-PY",
  authDomain: "yago-financial.firebaseapp.com",
  projectId: "yago-financial",
  storageBucket: "yago-financial.firebasestorage.app",
  messagingSenderId: "512614367775",
  appId: "1:512614367775:web:5a6a837b68c9369efd4b2a"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const toggleSenha = document.getElementById('toggleSenha');
    const mensagem = document.getElementById('mensagem');
    const btnEntrar = document.getElementById('btnEntrar');

    // Menu mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }

    // Mostrar/ocultar senha
    toggleSenha.addEventListener('click', () => {
        const tipoAtual = senhaInput.type;
        senhaInput.type = tipoAtual === 'password' ? 'text' : 'password';
        toggleSenha.textContent = tipoAtual === 'password' ? '🙈' : '👁️';
    });

    function mostrarMensagem(texto, tipo) {
        mensagem.textContent = texto;
        mensagem.className = `mensagem ${tipo}`;
    }

    function limparMensagem() {
        mensagem.textContent = '';
        mensagem.className = 'mensagem';
    }

    // Submit do formulário
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        limparMensagem();

        const email = emailInput.value.trim();
        const senha = senhaInput.value.trim();

        // Validações
        if (!email) {
            mostrarMensagem('Por favor, digite seu e-mail.', 'erro');
            return;
        }

        if (!senha) {
            mostrarMensagem('Por favor, digite sua senha.', 'erro');
            return;
        }

        if (senha.length < 6) {
            mostrarMensagem('A senha deve ter pelo menos 6 caracteres.', 'erro');
            return;
        }

        btnEntrar.disabled = true;
        btnEntrar.textContent = 'Entrando...';

        try {
            // ✅ Agora usa o email digitado no campo
            await signInWithEmailAndPassword(auth, email, senha);

            mostrarMensagem('Login realizado com sucesso! Redirecionando...', 'sucesso');
            localStorage.setItem('usuarioLogado', 'true');
            localStorage.setItem('emailUsuario', email);

            setTimeout(() => {
                window.location.href = 'calculadora.html';
            }, 1000);

        } catch (error) {
            let mensagemErro = 'Erro ao fazer login. Tente novamente.';

            switch (error.code) {
                case 'auth/wrong-password':
                case 'auth/invalid-credential':
                    mensagemErro = 'E-mail ou senha incorretos.';
                    break;
                case 'auth/user-not-found':
                    mensagemErro = 'Usuário não encontrado. Verifique o e-mail.';
                    break;
                case 'auth/too-many-requests':
                    mensagemErro = 'Muitas tentativas. Aguarde alguns minutos.';
                    break;
                case 'auth/invalid-email':
                    mensagemErro = 'E-mail inválido.';
                    break;
                case 'auth/network-request-failed':
                    mensagemErro = 'Erro de conexão. Verifique sua internet.';
                    break;
            }

            mostrarMensagem(mensagemErro, 'erro');
        } finally {
            btnEntrar.disabled = false;
            btnEntrar.textContent = 'Entrar';
        }
    });
});