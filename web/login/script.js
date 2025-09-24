const passwordDisplay = document.getElementById('passwordDisplay');
const buttons = document.querySelectorAll('.keypad button');
let mensagem = document.getElementById('mensagem');


let senha = '';


const senhasValidas = [
    '123456',
    '654321',
    '111111',
    '222222'
];

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
            senha = '';
        } else if (value === '↩') {
          
            if (senha === '222222' || senha === '111111') {
                window.location.href = '../equipamentosADM1.html';
            } else if (senha === '654321' || senha === '12345') {
                window.location.href = '../usuario1.html';
            } else {
                senha = senha.slice(0, -1);
            }
        } else if (senha.length < 6) {
            senha += value;
        }

        passwordDisplay.textContent = '*'.repeat(senha.length);

        if (senha.length === 6 && senhasValidas.includes(senha)) {
            mensagem.textContent = 'Senha correta!';
            mensagem.style.color = '#35797d';
            // Salva usuário logado na sessão
            let usuario = {};
            if (senha === '111111' || senha === '222222') {
                usuario = { nome: 'Administrador', perfilId: 2 };
                sessionStorage.setItem('usuarioLogado', JSON.stringify(usuario));
                setTimeout(() => {
                    window.location.href = '../equipamentosADM1.html';
                }, 800);
            } else if (senha === '654321' || senha === '123456') {
                usuario = { nome: 'Usuário', perfilId: 1 };
                sessionStorage.setItem('usuarioLogado', JSON.stringify(usuario));
                setTimeout(() => {
                    window.location.href = '../usuario1.html';
                }, 800);
            }
        } else if (senha.length === 6) {
            mensagem.textContent = 'Senha incorreta!';
            mensagem.style.color = 'red';
            senha = '';
            passwordDisplay.textContent = '';
        } else {
            mensagem.textContent = '';
        }
    });
});

async function login() {
    try {
        const response = await fetch('http://localhost:3000/usuarioslgn', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ senha })
        });

        const data = await response.json();

        if (response.status === 200) {
            sessionStorage.setItem('usuarioLogado', JSON.stringify(data));
            window.location.href = '../ui/index.html';
        } else {
            alert(data.message || 'Senha incorreta!');
            senha = '';
            passwordDisplay.textContent = '';
        }
    } catch (err) {
    
    }
}
