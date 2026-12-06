document.addEventListener('DOMContentLoaded', () => {
    // 🔒 PROTEÇÃO DE ROTA
    if (localStorage.getItem('usuarioLogado') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Menu Mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }

    // ============================================================
    // 💾 LEITURA DE DADOS (LOCALSTORAGE - MOCK PARA AGORA)
    // ============================================================
    
    // Lê os dados salvos pela página "Inserir Infos"
    const appData = JSON.parse(localStorage.getItem('yagoFinanceData')) || {
        salary: 0,
        expenses: [],
        bills: []
    };

    // Formatações
    const formatBRL = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
    const formatDateBR = (dateStr) => {
        if (!dateStr) return '--/--';
        const [y, m, d] = dateStr.split('-');
        return `${d}/${m}`; // Formato curto da tabela (ex: 05/12)
    };

    // ============================================================
    // 🖥️ RENDERIZAÇÃO DO DASHBOARD
    // ============================================================

    function renderDashboard() {
        // 1. Cálculos
        const totalExpenses = appData.expenses.reduce((acc, curr) => acc + curr.val, 0);
        const balance = appData.salary - totalExpenses;
        const expensePercentage = appData.salary > 0 ? (totalExpenses / appData.salary) * 100 : 0;

        // 2. Atualiza Resumo Financeiro
        document.getElementById('displaySalary').textContent = formatBRL(appData.salary);
        document.getElementById('displayExpenses').textContent = formatBRL(totalExpenses);
        
        const balanceEl = document.getElementById('displayBalance');
        balanceEl.textContent = formatBRL(balance);
        balanceEl.style.color = balance >= 0 ? '#000' : '#d32f2f'; // Vermelho se negativo

        // Atualiza Barra de Progresso
        const progressBar = document.getElementById('progressBar');
        progressBar.style.width = `${Math.min(expensePercentage, 100)}%`;
        
        // Muda cor da barra se ultrapassar 90% do salário
        if (expensePercentage > 90) progressBar.style.background = '#d32f2f';
        else if (expensePercentage > 70) progressBar.style.background = '#f57c00';
        else progressBar.style.background = '#000';

        // 3. Atualiza Tabela de Histórico
        const tableBody = document.getElementById('transactionsTableBody');
        tableBody.innerHTML = '';

        // Ordena por data (mais recente primeiro)
        const sortedExpenses = [...appData.expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

        sortedExpenses.forEach(exp => {
            tableBody.innerHTML += `
                <tr>
                    <td>${formatDateBR(exp.date)}</td>
                    <td class="bold">${exp.desc}</td>
                    <td>${exp.cat}</td>
                    <td class="text-right val-positive">${formatBRL(exp.val)}</td>
                </tr>
            `;
        });

        // Atualiza Paginação
        const paginationInfo = document.getElementById('paginationInfo');
        const totalTransactions = sortedExpenses.length;
        paginationInfo.textContent = totalTransactions > 0 
            ? `Mostrando 1-${totalTransactions} de ${totalTransactions} transações`
            : 'Nenhuma transação registrada';

        // Atualiza Mês Atual (Baseado na última transação ou data atual)
        const now = new Date();
        const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
        document.getElementById('currentMonthDisplay').textContent = `${months[now.getMonth()]} ${now.getFullYear()}`;
    }

    // Inicializa
    renderDashboard();
});