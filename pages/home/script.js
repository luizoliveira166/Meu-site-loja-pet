// Script para interação do formulário de email
(function() {
    const form = document.getElementById('newsletterForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();  // evitamos recarregar a página
        
        const emailInput = document.querySelector('.campo-email');
        const email = emailInput.value.trim();
        
        if (email.includes('@') && email.includes('.')) {
            alert('🐱 Oba! Seu e-mail ' + email + ' foi cadastrado com sucesso! (simulação)');
            emailInput.value = ''; // limpa o campo
        } else {
            alert('Por favor, insira um e-mail válido para ganhar um desconto 🦴');
        }
    });
})();