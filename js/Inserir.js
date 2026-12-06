import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
    getAuth, onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { 
    getFirestore, doc, updateDoc, arrayUnion, onSnapshot, setDoc 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// 🔧 SUA CONFIGURAÇÃO DO FIREBASE AQUI
const firebaseConfig = {
    apiKey: "SUA_API_KEY",
    authDomain: "SEU_PROJETO.firebaseapp.com",
    projectId: "SEU_PROJECT_ID",
    storageBucket: "SEU_PROJETO.appspot.com",
    messagingSenderId: "SEU_SENDER_ID",
    appId: "SEU_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Formatações
const formatBRL = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
const formatDateBR = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
};

document.addEventListener('DOMContentLoaded', () => {
    // 🔒 Verifica autenticação em tempo real
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = 'login.html';
            return;
        }

        const userEmail = user.email;
        const userDocRef = doc(db, "usuarios", userEmail);

        // 👂 OUVIDOR EM TEMPO REAL (Realtime Listener)
        // Sempre que alguém (você ou outro dispositivo) alterar os dados, 
        // essa função roda automaticamente e atualiza a tela.
        onSnapshot(userDocRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                renderUI(data.salary || 0, data.expenses || [], data.bills || []);
            } else {
                // Se for a primeira vez, cria o documento vazio
                setDoc(userDocRef, { salary: 0, expenses: [], bills: [] });
            }
        });

        setupEventListeners(userDocRef);
    });

    function renderUI(salary, expenses, bills) {
        // Atualiza input de salário (apenas se não estiver focado para não atrapalhar digitação)
        const salaryInput = document.getElementById('salaryInput');
        if (document.activeElement !== salaryInput) {
            salaryInput.value = salary;
        }

        // Renderiza Compras (Últimas 5)
        const expenseList = document.getElementById('recentExpensesList');
        expenseList.innerHTML = expenses.slice(-5).reverse().map(exp => `
            <li class="transaction-item">
                <div class="item-info">
                    <div class="icon-circle icon-green">✓</div>
                    <div class="item-details">
                        <span class="item-name">${exp.desc}</span>
                        <span class="item-cat">${exp.cat}</span>
                    </div>
                </div>
                <div class="item-values">
                    <span class="item-price">${formatBRL(exp.val)}</span>
                    <span class="item-date">${formatDateBR(exp.date)}</span>
                </div>
            </li>
        `).join('');

        // Renderiza Contas
        const billList = document.getElementById('pendingBillsList');
        billList.innerHTML = bills.map(bill => `
            <li class="transaction-item">
                <div class="item-info">
                    <div class="icon-circle icon-orange">🕒</div>
                    <div class="item-details">
                        <span class="item-name">${bill.desc}</span>
                    </div>
                </div>
                <div class="item-values">
                    <span class="item-price">${formatBRL(bill.val)}</span>
                    <span class="badge-due">Vence ${formatDateBR(bill.date)}</span>
                </div>
            </li>
        `).join('');
    }

    function setupEventListeners(docRef) {
        // 1. Salário
        document.getElementById('btnConfirmSalary').addEventListener('click', async () => {
            const val = parseFloat(document.getElementById('salaryInput').value);
            if (!isNaN(val)) {
                await updateDoc(docRef, { salary: val });
            }
        });

        // 2. Adicionar Compra
        document.getElementById('btnAddExpense').addEventListener('click', async () => {
            const desc = document.getElementById('expenseDesc').value;
            const cat = document.getElementById('expenseCategory').value;
            const val = parseFloat(document.getElementById('expenseValue').value);
            const date = document.getElementById('expenseDate').value;

            if (desc && cat && !isNaN(val) && date) {
                // arrayUnion adiciona sem sobrescrever o resto do array
                await updateDoc(docRef, {
                    expenses: arrayUnion({ desc, cat, val, date })
                });
                
                // Limpar campos
                document.getElementById('expenseDesc').value = '';
                document.getElementById('expenseValue').value = '';
                document.getElementById('expenseDate').value = '';
            }
        });

        // 3. Adicionar Conta
        document.getElementById('btnAddBill').addEventListener('click', async () => {
            const desc = document.getElementById('billDesc').value;
            const cat = document.getElementById('billCategory').value;
            const val = parseFloat(document.getElementById('billValue').value);
            const date = document.getElementById('billDate').value;

            if (desc && cat && !isNaN(val) && date) {
                await updateDoc(docRef, {
                    bills: arrayUnion({ desc, cat, val, date })
                });

                // Limpar campos
                document.getElementById('billDesc').value = '';
                document.getElementById('billValue').value = '';
                document.getElementById('billDate').value = '';
            }
        });
    }
});