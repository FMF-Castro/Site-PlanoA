/* ================================================================
   MAIN.JS - JavaScript principal do site Plano A
   ================================================================
   Organizado em módulos. Cada função faz UMA coisa.
   Para adicionar funcionalidade, crie uma nova função e chame-a
   dentro do bloco 'DOMContentLoaded' no final do arquivo.
   ================================================================ */


/* ================================================================
   1. MENU MOBILE - abre e fecha o menu hambúrguer
   ================================================================ */
function inicializarMenuMobile() {
  const botao = document.querySelector('.header__mobile-toggle');
  const menu = document.querySelector('.header__menu');
  const linksMenu = document.querySelectorAll('.header__menu a');

  if (!botao || !menu) return;

  // Abre/fecha o menu ao clicar no botão
  botao.addEventListener('click', () => {
    botao.classList.toggle('ativo');
    menu.classList.toggle('aberto');

    // Bloqueia scroll do body quando menu está aberto (mobile)
    document.body.style.overflow = menu.classList.contains('aberto') ? 'hidden' : '';
  });

  // Fecha o menu ao clicar em qualquer link dele
  linksMenu.forEach(link => {
    link.addEventListener('click', () => {
      botao.classList.remove('ativo');
      menu.classList.remove('aberto');
      document.body.style.overflow = '';
    });
  });
}


/* ================================================================
   2. HEADER COM SOMBRA AO ROLAR
   ================================================================ */
function inicializarHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    // Adiciona sombra mais forte quando rolou mais de 50px
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 20px rgba(16, 69, 145, 0.12)';
    } else {
      header.style.boxShadow = '';
    }
  });
}


/* ================================================================
   3. SCROLL SUAVE PARA LINKS INTERNOS
   ================================================================ */
function inicializarScrollSuave() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (evento) => {
      const destino = link.getAttribute('href');

      // Ignora se for apenas "#"
      if (destino === '#') return;

      const elemento = document.querySelector(destino);
      if (!elemento) return;

      evento.preventDefault();

      // Calcula posição considerando altura do header fixo
      const alturaHeader = 80;
      const posicao = elemento.getBoundingClientRect().top + window.scrollY - alturaHeader;

      window.scrollTo({
        top: posicao,
        behavior: 'smooth'
      });
    });
  });
}


/* ================================================================
   4. FAQ - ACCORDION (expandir/recolher perguntas)
   ================================================================ */
function inicializarFAQ() {
  const itens = document.querySelectorAll('.faq-item');

  itens.forEach(item => {
    const botao = item.querySelector('.faq-item__pergunta');
    if (!botao) return;

    botao.addEventListener('click', () => {
      const estaAtivo = item.classList.contains('ativo');

      // Fecha todos os outros (comportamento de accordion clássico)
      itens.forEach(outro => outro.classList.remove('ativo'));

      // Se não estava aberto, abre este. Se estava, deixa fechado.
      if (!estaAtivo) {
        item.classList.add('ativo');
      }
    });
  });
}


/* ================================================================
   5. BOTÃO "VOLTAR AO TOPO"
   ================================================================ */
function inicializarVoltarTopo() {
  const botao = document.querySelector('.voltar-topo');
  if (!botao) return;

  // Mostra o botão após rolar 400px
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      botao.classList.add('visivel');
    } else {
      botao.classList.remove('visivel');
    }
  });

  // Volta ao topo ao clicar
  botao.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ================================================================
   6. ANIMAÇÃO DE APARECER AO ROLAR
   ================================================================ */
function inicializarAnimacoesScroll() {
  const elementos = document.querySelectorAll('.anim-fade');

  if (elementos.length === 0) return;

  // IntersectionObserver detecta quando um elemento entra na tela
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target); // anima só uma vez
      }
    });
  }, {
    threshold: 0.15,            // dispara quando 15% do elemento está visível
    rootMargin: '0px 0px -50px 0px'
  });

  elementos.forEach(el => observador.observe(el));
}


/* ================================================================
   7. MÁSCARA PARA TELEFONE (formata automaticamente)
   ================================================================ */
function inicializarMascaraTelefone() {
  const campo = document.querySelector('input[name="telefone"]');
  if (!campo) return;

  campo.addEventListener('input', (evento) => {
    let valor = evento.target.value.replace(/\D/g, ''); // só dígitos

    // Formata: (92) 98765-4321
    if (valor.length > 0) valor = '(' + valor;
    if (valor.length > 3) valor = valor.slice(0, 3) + ') ' + valor.slice(3);
    if (valor.length > 10) valor = valor.slice(0, 10) + '-' + valor.slice(10, 15);

    evento.target.value = valor.slice(0, 15); // limita em 15 chars (formato completo)
  });
}


/* ================================================================
   8. VALIDAÇÃO E ENVIO DO FORMULÁRIO
   ================================================================
   Por enquanto, o formulário apenas valida e mostra mensagem de sucesso.
   Quando você for integrar com PHP ou API, substitua a função
   "enviarFormulario" pelo envio real (fetch, XMLHttpRequest etc.)
   ================================================================ */

function inicializarFormulario() {
  const form = document.querySelector('#form-cotacao');
  if (!form) return;

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    // Limpa erros anteriores
    form.querySelectorAll('.campo').forEach(c => c.classList.remove('com-erro'));
    form.querySelectorAll('.campo__erro').forEach(e => e.textContent = '');

    // Coleta dados
    const dados = {
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      telefone: form.telefone.value.trim(),
      tipoPlano: form.tipoPlano.value,
      mensagem: form.mensagem.value.trim()
    };

    // Valida campos
    let erros = validarFormulario(dados);

    if (Object.keys(erros).length > 0) {
      // Mostra erros visualmente
      Object.keys(erros).forEach(campo => {
        const campoDiv = form.querySelector(`[name="${campo}"]`).closest('.campo');
        if (campoDiv) {
          campoDiv.classList.add('com-erro');
          const spanErro = campoDiv.querySelector('.campo__erro');
          if (spanErro) spanErro.textContent = erros[campo];
        }
      });
      return;
    }

    // Se passou na validação, envia
    enviarFormulario(dados, form);
  });
}

/* Função auxiliar: valida os dados do formulário */
function validarFormulario(dados) {
  const erros = {};

  if (dados.nome.length < 3) {
    erros.nome = 'Nome deve ter pelo menos 3 caracteres.';
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(dados.email)) {
    erros.email = 'Digite um e-mail válido.';
  }

  // Telefone deve ter pelo menos 14 caracteres: (XX) XXXXX-XXXX
  if (dados.telefone.length < 14) {
    erros.telefone = 'Digite um telefone válido.';
  }

  if (!dados.tipoPlano) {
    erros.tipoPlano = 'Selecione um tipo de plano.';
  }

  return erros;
}

/* Função auxiliar: envia o formulário
   ----------------------------------------------------
   POR ENQUANTO: apenas simula envio e mostra sucesso.
   QUANDO FOR INTEGRAR COM BACKEND:
     - Substitua o "setTimeout" por "fetch('/api/cotacao', ...)"
     - Ou use um serviço como Formspree, FormSubmit, EmailJS
     - Ou faça um script PHP no servidor que receba os dados
   ---------------------------------------------------- */
function enviarFormulario(dados, form) {
  const botao = form.querySelector('button[type="submit"]');
  const mensagemSucesso = form.querySelector('.formulario__sucesso');

  // Desabilita o botão durante o "envio"
  botao.disabled = true;
  botao.textContent = 'Enviando...';

  // Simula envio (2 segundos)
  setTimeout(() => {
    // Opção 1: Exibe mensagem de sucesso na página
    if (mensagemSucesso) {
      mensagemSucesso.classList.add('visivel');
    }

    // Opção 2: Abre WhatsApp com os dados preenchidos
    // Descomente as linhas abaixo para usar esse comportamento:
    /*
    const numero = '5592XXXXXXXXX'; // <-- COLOQUE SEU NÚMERO AQUI
    const mensagem = `Olá! Gostaria de uma cotação.%0A%0A*Nome:* ${dados.nome}%0A*E-mail:* ${dados.email}%0A*Telefone:* ${dados.telefone}%0A*Tipo de Plano:* ${dados.tipoPlano}%0A*Mensagem:* ${dados.mensagem || 'Sem mensagem adicional'}`;
    window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank');
    */

    // Reseta o formulário
    form.reset();
    botao.disabled = false;
    botao.textContent = 'Solicitar Cotação';

    // Esconde a mensagem de sucesso após 5 segundos
    setTimeout(() => {
      if (mensagemSucesso) mensagemSucesso.classList.remove('visivel');
    }, 5000);
  }, 2000);
}


/* ================================================================
   9. CONTADOR ANIMADO (stats do hero)
   ================================================================ */
function inicializarContadorStats() {
  const numeros = document.querySelectorAll('.hero__stat-numero[data-final]');

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return;

      const elemento = entrada.target;
      const final = parseInt(elemento.dataset.final, 10);
      const duracao = 2000; // 2 segundos
      const incremento = final / (duracao / 16); // 60fps
      let atual = 0;

      const intervalo = setInterval(() => {
        atual += incremento;
        if (atual >= final) {
          atual = final;
          clearInterval(intervalo);
        }
        elemento.textContent = '+' + Math.floor(atual).toLocaleString('pt-BR');
      }, 16);

      observador.unobserve(elemento);
    });
  }, { threshold: 0.5 });

  numeros.forEach(n => observador.observe(n));
}


/* ================================================================
   INICIALIZAÇÃO - roda tudo quando o DOM estiver pronto
   ================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Marca que o JS carregou (habilita animações do CSS)
  document.documentElement.classList.add('js-animacoes');

  inicializarMenuMobile();
  inicializarHeaderScroll();
  inicializarScrollSuave();
  inicializarFAQ();
  inicializarVoltarTopo();
  inicializarAnimacoesScroll();
  inicializarMascaraTelefone();
  inicializarFormulario();
  inicializarContadorStats();

  console.log('✅ Site Plano A inicializado com sucesso.');
});
