// 1. Mensagem de boas-vindas baseada no horário
const saudacao = () => {
  const hora = new Date().getHours();
  let texto = "";

  if (hora >= 5 && hora < 12) texto = "Bom dia!";
  else if (hora >= 12 && hora < 18) texto = "Boa tarde!";
  else texto = "Boa noite!";

  console.log(`${texto} Bem-vindo ao meu portfólio.`);
};

// 2. Efeito de revelação ao rolar a página (Scroll Reveal)
const revelarAoRolar = () => {
  const secoes = document.querySelectorAll('section');
  
  secoes.forEach(secao => {
    const topoSecao = secao.getBoundingClientRect().top;
    const visivel = topoSecao < window.innerHeight - 100;

    if (visivel) {
      secao.style.opacity = "1";
      secao.style.transform = "translateY(0)";
    }
  });
};

// Configuração inicial de estilo para a animação
document.querySelectorAll('section').forEach(s => {
  s.style.opacity = "0";
  s.style.transform = "translateY(30px)";
  s.style.transition = "all 0.8s ease-out";
});

// Inicialização
window.addEventListener('scroll', revelarAoRolar);
window.addEventListener('load', () => {
  saudacao();
  revelarAoRolar(); // Checa se já existem seções visíveis ao carregar
});