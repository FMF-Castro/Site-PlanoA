# Site Plano A — Administradora de Planos de Saúde

Site institucional do Plano A construído em **HTML + CSS + JavaScript puro**, sem frameworks nem etapa de build. Pronto para hospedagem compartilhada (Hostinger, HostGator, Locaweb etc.) via upload por FTP.

---

## 📁 Estrutura do projeto

```
plano-a-site/
├── index.html                 → Página inicial (única por enquanto)
├── css/
│   ├── variables.css          → 🎨 CORES, FONTES, ESPAÇAMENTOS (edite aqui)
│   ├── reset.css              → Normalização de estilos padrão
│   ├── style.css              → Estilos principais de cada seção
│   └── responsive.css         → Adaptações para tablet e celular
├── js/
│   └── main.js                → Menu, FAQ, formulário, animações
├── images/
│   ├── logos/                 → Logos do Plano A + selo ANS + favicon
│   └── placeholders/          → Espaço para imagens reais (fotos, operadoras)
└── README.md                  → Este arquivo
```

---

## 🚀 Como visualizar localmente (antes de publicar)

**Opção 1 — Mais simples:** dê duplo clique em `index.html`. O site abre no navegador.

**Opção 2 — Com servidor local (mais fiel ao que o usuário vai ver):**
Se tiver Python instalado, abra o terminal na pasta do projeto e execute:
```bash
python -m http.server 8000
```
Depois acesse `http://localhost:8000` no navegador.

---

## 🎨 Como alterar cores, fontes e identidade visual

Tudo está centralizado em `css/variables.css`. Exemplos:

### Mudar a cor principal (azul do Plano A)
```css
--cor-primaria: #104591;     /* ← mude este valor */
```

### Mudar a cor do botão de destaque (laranja CTA)
```css
--cor-destaque: #FF7A1A;     /* ← mude este valor */
```

### Mudar a fonte
1. Vá em `index.html` e troque o link do Google Fonts (linha ~40).
2. Em `css/variables.css`, atualize:
   ```css
   --fonte-titulo: 'NovaFonte', sans-serif;
   --fonte-corpo: 'NovaFonte', sans-serif;
   ```

---

## 📝 Como editar textos

Todos os textos visíveis estão no `index.html`. Use **Ctrl+F** no seu editor (VS Code, Sublime, Notepad++) para buscar trechos.

Seções marcadas por comentários. Procure por:
- `[HERO]` — banner principal
- `[SOBRE]` — quem somos
- `[PLANOS]` — modalidades
- `[DIFERENCIAIS]` — por que escolher
- `[OPERADORAS]` — parceiros
- `[DEPOIMENTOS]` — clientes
- `[FAQ]` — perguntas frequentes
- `[FORMULARIO]` — cotação
- `[FOOTER]` — rodapé

---

## 📞 Configurar número do WhatsApp

Procure em `index.html` e `js/main.js` por `5592XXXXXXXXX` e substitua pelo seu número **no formato internacional**:

- Código do país: `55` (Brasil)
- Código da cidade: `92` (Manaus)
- Número: `9XXXXXXXX`

Exemplo: `5592987654321`

**Locais onde aparece:**
1. `index.html` — botão do header
2. `index.html` — botão do hero
3. `index.html` — botão flutuante (canto inferior direito)
4. `index.html` — link "WhatsApp" nas redes sociais do footer
5. `js/main.js` — se decidir que o formulário abre WhatsApp (ver função `enviarFormulario`)

**Substituição rápida (VS Code):** Ctrl+Shift+H → buscar `5592XXXXXXXXX` → substituir pelo seu número.

---

## ✉️ Configurar o formulário de cotação

**Situação atual:** o formulário valida os dados e mostra mensagem de sucesso, mas **não envia para lugar nenhum ainda** (é só frontend).

Você tem 3 caminhos para fazer o envio funcionar:

### Opção A — Abrir WhatsApp com dados preenchidos (mais simples, sem backend)
No arquivo `js/main.js`, função `enviarFormulario`, **descomente o bloco** indicado no comentário e coloque seu número.

### Opção B — Enviar por e-mail via PHP (precisa de PHP na Hostinger)
1. Crie um arquivo `enviar.php` na raiz do projeto (posso gerar depois se quiser)
2. Em `js/main.js`, substitua o `setTimeout` por uma chamada `fetch('enviar.php', ...)`.

### Opção C — Usar serviço externo (Formspree, FormSubmit, EmailJS)
Sites como [formsubmit.co](https://formsubmit.co) funcionam apenas mudando o atributo `action` do formulário. Sem código PHP.

**Me avise qual opção prefere e eu implemento.**

---

## 🖼️ Como trocar imagens

### Logos (já estão prontos)
Os logos do Plano A já estão em `images/logos/`:
- `logo-azul-horizontal.png` → usado no header
- `logo-branca-horizontal.png` → usado no footer
- `favicon.png` → ícone da aba do navegador
- `selo-ans.png` → selo ANS no footer

### Imagem do "Sobre" (atualmente é placeholder)
1. Coloque sua foto em `images/placeholders/sobre.jpg`
2. Em `index.html`, procure `[SOBRE]` e substitua a div com classe `sobre__imagem-placeholder` por:
   ```html
   <img src="images/placeholders/sobre.jpg" alt="Equipe Plano A">
   ```

### Logos das operadoras (atualmente são textos)
1. Salve os logos em `images/placeholders/operadoras/bradesco.png`, etc.
2. Em `index.html`, procure `[OPERADORAS]` e substitua cada `<div class="operadora">Nome</div>` por:
   ```html
   <div class="operadora"><img src="images/placeholders/operadoras/bradesco.png" alt="Bradesco Saúde"></div>
   ```

---

## 📱 Responsividade

O site já está adaptado para 3 tamanhos de tela:
- **Desktop:** acima de 1024px — layout completo
- **Tablet:** até 1024px — 2 colunas nos grids
- **Mobile:** até 768px — 1 coluna + menu hambúrguer
- **Mobile pequeno:** até 480px — ajustes finos

Para testar: abra o navegador, aperte **F12**, clique no ícone de celular no canto superior esquerdo.

---

## ➕ Como adicionar uma nova seção à página

Exemplo: adicionar uma seção "Blog" entre "Depoimentos" e "FAQ".

**Passo 1 — HTML:** em `index.html`, adicione entre as seções existentes:
```html
<section class="blog" id="blog">
  <div class="container">
    <h2 class="titulo-secao">Últimas do Blog</h2>
    <p class="subtitulo-secao">Informações úteis sobre saúde e planos.</p>
    <!-- seu conteúdo aqui -->
  </div>
</section>
```

**Passo 2 — CSS:** em `css/style.css`, adicione os estilos com o prefixo `.blog`.

**Passo 3 — Menu:** em `index.html`, adicione no menu:
```html
<li><a href="#blog">Blog</a></li>
```

---

## ➕ Como adicionar uma nova página ao site

Quando quiser criar uma página separada (ex: `sobre.html`, `contato.html`, `blog.html`):

1. **Copie** o `index.html` e renomeie para, por exemplo, `sobre.html`.
2. **Mantenha** o header e o footer iguais ao index.
3. **Altere** o miolo (entre o header e o footer) com o conteúdo da nova página.
4. **No menu** do header e do footer, troque as âncoras `#sobre` por `sobre.html`.

Dica: no futuro, quando o site tiver 3+ páginas, considere extrair o header e o footer para um arquivo só usando PHP (`<?php include 'header.php'; ?>`). Isso evita ter que atualizar várias páginas toda vez. Posso fazer isso quando for necessário.

---

## 🌐 Como publicar na Hostinger

1. Acesse o painel da Hostinger (hPanel).
2. Vá em **"Arquivos" → "Gerenciador de Arquivos"**.
3. Entre na pasta `public_html` (essa é a pasta pública do seu domínio).
4. **Apague** os arquivos padrão (geralmente `default.php` e `.htaccess`).
5. **Suba todos os arquivos** do projeto (incluindo as pastas `css/`, `js/`, `images/`).
   - Pode arrastar a pasta inteira para dentro do gerenciador
   - Ou compactar tudo em `.zip`, fazer upload e descompactar lá
6. Acesse seu domínio (`www.admplanoa.com`) e pronto.

**Importante:** o arquivo `index.html` precisa estar na **raiz** de `public_html`, não dentro de outra pasta.

---

## 📋 Checklist antes de publicar

- [ ] Substituir `5592XXXXXXXXX` pelo número real do WhatsApp (5 ocorrências)
- [ ] Substituir `(92) XXXX-XXXX` pelo telefone real no footer
- [ ] Substituir `contato@admplanoa.com` pelo e-mail real no footer
- [ ] Substituir `XX.XXX.XXX/0001-XX` pelo CNPJ real no footer
- [ ] Substituir "Manaus - AM (endereço a definir)" pelo endereço real
- [ ] Adicionar os links reais do Instagram e Facebook no footer
- [ ] Trocar placeholder de imagem do "Sobre" por foto real
- [ ] Trocar textos das operadoras parceiras por logos reais (se tiver os arquivos)
- [ ] Revisar todos os textos (especialmente depoimentos — os nomes são fictícios)
- [ ] Decidir e implementar o envio do formulário (ver seção "Configurar formulário")

---

## 🐛 Problemas comuns

**"As imagens não carregam quando abro o index.html direto"**
→ Alguns navegadores bloqueiam carregamento local por segurança. Use um servidor local (veja seção "Como visualizar").

**"O formulário não envia nada"**
→ Correto, isso é esperado por enquanto. Veja a seção "Configurar o formulário".

**"O site está desalinhado no celular"**
→ Verifique se o arquivo `css/responsive.css` foi incluído e se o `<meta name="viewport">` está no `<head>` do HTML (já está).

**"Mudei uma cor em `variables.css` e não atualizou"**
→ Limpe o cache do navegador: **Ctrl+F5** (Windows) ou **Cmd+Shift+R** (Mac).

---

## 💡 Próximos passos sugeridos

Quando quiser evoluir o projeto:

1. **Página "Sobre nós"** dedicada com história da empresa e equipe
2. **Página "Planos"** com detalhes de cada modalidade e tabela comparativa
3. **Blog** com sistema de posts (CMS simples em PHP ou Markdown)
4. **Área do Cliente** com login (aí sim, precisa de banco de dados)
5. **Formulário de cotação inteligente** com múltiplos passos (wizard)
6. **Integração com Google Analytics / Meta Pixel** para rastrear conversões

---

Qualquer dúvida, é só me chamar.
