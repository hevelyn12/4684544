// Simulação de checkout
document.querySelectorAll('.produto button').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Redirecionando para checkout...');
        // Aqui você adicionaria lógica para carrinho e checkout
    });
});

// Para admin: Adicione validação de login em admin.html
// Exemplo: if (senha === 'hevelyn12%') { acesso admin }