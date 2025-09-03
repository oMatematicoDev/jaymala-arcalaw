document.addEventListener('DOMContentLoaded', () => {
    const togglePasswordSpans = document.querySelectorAll('.toggle-password');

    togglePasswordSpans.forEach(span => {
        span.addEventListener('click', () => {
            const targetInputId = span.getAttribute('data-target');
            const targetInput = document.getElementById(targetInputId);
            
            const eyeOpenIcon = span.querySelector('.eye-open');
            const eyeClosedIcon = span.querySelector('.eye-closed');

            if (targetInput && eyeOpenIcon && eyeClosedIcon) {
                if (targetInput.type === 'password') {
                    targetInput.type = 'text';
                    eyeOpenIcon.style.display = 'none';
                    eyeClosedIcon.style.display = 'block';
                } else {
                    targetInput.type = 'password';
                    eyeOpenIcon.style.display = 'block';
                    eyeClosedIcon.style.display = 'none';
                }
            }
        });
    });

    const form = document.getElementById('cadastro-form');

    if (form) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const nome = document.getElementById('nome').value;
            const oab = document.getElementById('oab').value;
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;
            const confirmacaoSenha = document.getElementById('confirmarSenha').value;

            if (senha !== confirmacaoSenha) {
                alert('As senhas não coincidem!');
                return;
            }

            const dadosParaEnviar = { nome, oab, email, senha };
            console.log('Dados que serão enviados para a API:', dadosParaEnviar);
            
            const urlDaAPI = 'http://sua-api.com/api/advogados';

            try {
                const response = await fetch(urlDaAPI, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(dadosParaEnviar),
                });
                if (!response.ok) {
                    const erro = await response.json();
                    throw new Error(erro.message || 'Ocorreu um erro ao cadastrar.');
                }
                const resultado = await response.json();
                alert('Cadastro realizado com sucesso!');
                console.log('Resposta do servidor:', resultado);
                form.reset();
            } catch (error) {
                console.error('Erro ao enviar o formulário:', error);
                alert(`Erro: ${error.message}`);
            }
        });
    }
});