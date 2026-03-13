// =====================================
// CONTROLE DE LOGIN
// =====================================

// Login e senha corretos
// (você pode mudar aqui)
const USUARIO_CORRETO = 'admin';
const SENHA_CORRETA = '1234';

// =====================================
// FUNÇÃO DE LOGIN
// =====================================

// Quando a página carregar
document.addEventListener(
  'DOMContentLoaded', 
  function() {
    
    // Pega o formulário
    const formLogin = document
      .getElementById('form-login');
    
    // Se existir formulário
    if (formLogin) {
      
      // Quando enviar o formulário
      formLogin.addEventListener(
        'submit', 
        function(evento) {
          
          // Impede recarregar página
          evento.preventDefault();
          
          // Chama função de verificar
          verificarLogin();
          
        }
      );
      
    }
    
  }
);

// =====================================
// VERIFICA USUÁRIO E SENHA
// =====================================

function verificarLogin() {
    // Pega o que foi digitado
  const usuarioDigitado = document
    .getElementById('usuario')
    .value;
  
  const senhaDigitada = document
    .getElementById('senha')
    .value;
  
  // Elemento da mensagem de erro
  const mensagemErro = document
    .getElementById('mensagem-erro');
  
  // Verifica se está correto
  if (usuarioDigitado === USUARIO_CORRETO && 
      senhaDigitada === SENHA_CORRETA) {
    
    // Login correto!
    // Salva que está logado
    localStorage.setItem(
      'estaLogado', 
      'sim'
    );
    
    // Vai para página de gastos
    window.location.href = 'gastos.html';
    
  } else {
    
    // Login errado!
    // Mostra mensagem de erro
    mensagemErro.textContent = 
      '❌ Usuário ou senha incorretos!';
    
    // Deixa vermelho
    mensagemErro.style.color = 'red';
    mensagemErro.style.fontWeight = 'bold';
    
    // Limpa campos após 2 segundos
    setTimeout(function() {
      document.getElementById('usuario')
        .value = '';
      document.getElementById('senha')
        .value = '';
      mensagemErro.textContent = '';
    }, 2000);
    
  }
  
}
// =====================================
// FIM DO SCRIPT
// =====================================