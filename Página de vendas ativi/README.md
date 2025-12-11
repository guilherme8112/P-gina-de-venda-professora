# 🏖️ Landing Page de Vendas - Tema Maragogi

Landing page mobile-first para venda de Planos de Aula e Atividades Infantis, com tema inspirado nas belas praias de Maragogi, Alagoas.

## 🎨 Tema Visual

Cores inspiradas nas praias paradisíacas de Maragogi:
- **Turquesa**: `#00D4C5` - Águas cristalinas
- **Azul Caribe**: `#4ECDC4` - Mar tropical
- **Coral**: `#FF6B9D` - CTAs e destaques
- **Areia Dourada**: `#F4E4C1` - Backgrounds suaves

## ✨ Características

### Design
- ✅ **Mobile-First**: Otimizado para dispositivos móveis
- ✅ **Glassmorphism**: Efeitos de vidro fosco modernos
- ✅ **Gradientes Tropicais**: Cores vibrantes e harmônicas
- ✅ **Animações Suaves**: Micro-interações e transições premium

### Funcionalidades
- ✅ **Carrossel de Preview**: Auto-play com navegação manual e touch gestures
- ✅ **FAQ Accordion**: Perguntas e respostas interativas
- ✅ **Scroll Animations**: Elementos aparecem ao rolar a página
- ✅ **Carrossel de Depoimentos**: Scroll infinito automático
- ✅ **Smooth Scroll**: Navegação suave entre seções

## 📁 Estrutura do Projeto

```
Página de vendas ativi/
├── index.html                 # Arquivo principal
├── assets/
│   ├── css/
│   │   └── theme.css         # Estilos customizados
│   ├── js/
│   │   └── main.js           # JavaScript interativo
│   └── images/               # Imagens do projeto
└── README.md                 # Este arquivo
```

## 🚀 Como Usar

1. **Abrir o projeto**: Simplesmente abra o arquivo `index.html` em seu navegador
2. **Adicionar imagens**: Coloque suas imagens na pasta `assets/images/`
3. **Personalizar**: Edite o conteúdo diretamente no HTML ou ajuste cores no CSS

## 🖼️ Substituir Imagens

Os placeholders de imagem estão marcados com IDs para fácil identificação:

- `#hero-image` - Imagem principal do hero
- `#semanario-image` - Imagem do semanário editável
- Imagens do carrossel de preview
- Imagens dos bônus

Para adicionar suas próprias imagens, substitua os `<div>` placeholder por tags `<img>`:

```html
<!-- Antes -->
<div id="hero-image" class="w-full h-64 md:h-96 bg-gradient...">

<!-- Depois -->
<img src="./assets/images/hero.jpg" alt="Professora ensinando" class="w-full h-64 md:h-96 object-cover rounded-2xl">
```

## 🎯 Seções da Página

1. **Hero**: Oferta principal com preço e CTA
2. **Benefícios**: 3 principais vantagens do produto
3. **Preview**: Carrossel com exemplos de atividades
4. **O que você recebe**: Lista de conteúdos inclusos
5. **Bônus**: Materiais exclusivos
6. **Pricing**: 2 opções de compra (básico e completo)
7. **Depoimentos**: Avaliações de clientes
8. **Sobre a Autora**: Credibilidade e autoridade
9. **FAQ**: Perguntas frequentes
10. **Footer**: Informações legais

## 🎨 Personalização

### Cores
Edite as variáveis CSS em `assets/css/theme.css`:

```css
:root {
    --color-turquoise: #00D4C5;
    --color-caribbean: #4ECDC4;
    --color-coral: #FF6B9D;
    /* ... */
}
```

### Fontes
As fontes atuais são:
- **Títulos**: Poppins (Google Fonts)
- **Corpo**: Inter (Google Fonts)

### Animações
Para desabilitar animações, adicione ao início do CSS:
```css
* {
    animation: none !important;
    transition: none !important;
}
```

## 📱 Responsividade

A página foi desenvolvida com abordagem mobile-first e é totalmente responsiva:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🛠️ Tecnologias

- **HTML5**: Estrutura semântica
- **Tailwind CSS**: Framework CSS via CDN
- **CSS3**: Customizações e animações
- **JavaScript Vanilla**: Interações sem dependências

## 📋 Checklist de Lançamento

Antes de publicar, verifique:

- [ ] Substituir todos os placeholders de imagem
- [ ] Adicionar links de compra nos botões CTA
- [ ] Configurar integração com gateway de pagamento
- [ ] Testar em diferentes navegadores
- [ ] Testar em dispositivos móveis reais
- [ ] Otimizar imagens para web
- [ ] Configurar Google Analytics (se necessário)
- [ ] Adicionar pixels de remarketing (se necessário)

## 🎯 Conversão

Elementos otimizados para conversão:
- CTAs em destaque com animação pulse
- Prova social (depoimentos)
- Escassez (badge Black Friday)
- Garantia de 7 dias
- Preço com desconto visível
- Badge "MAIS VENDIDO" no plano premium

## 📞 Suporte

Para dúvidas ou personalizações adicionais, consulte a documentação do Tailwind CSS: https://tailwindcss.com/docs

---

**Desenvolvido com ❤️ para educadores**
