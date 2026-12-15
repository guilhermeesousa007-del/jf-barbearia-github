# JF Barbearia — Landing Page

Landing page profissional da **JF Barbearia**, no visual preto e vermelho neon da arte de divulgação.
Site estático (HTML, CSS e JavaScript puro), publicado no GitHub Pages — sem instalação e sem compilação.

**Site no ar:** https://guilhermeesousa007-del.github.io/jf-barbearia-github/

## O que tem na página

- Tela inicial impactante com o slogan e botão “Garanta seu horário”
- Serviços: **corte, barba e sobrancelha** (cada card já leva ao agendamento)
- Variedades: **Havaianas, bonés, carregadores, fones de ouvido e cintos**, com consulta pelo WhatsApp
- Galeria de fotos com ampliação ao tocar
- Atendimento: aberto a partir de terça, com agendamento; localização no Google Maps (Av. Castelo Branco Ou Castro Alves, Balsas/MA — cadastro "JF Cabeleireiro", a reivindicar/otimizar)
- Formulário rápido que monta a mensagem de agendamento no WhatsApp
- Botão flutuante do WhatsApp, menu de celular e animações ao rolar

## Estrutura

```text
├── index.html   (conteúdo e seções)
├── style.css    (visual preto/vermelho, responsivo)
├── script.js    (WhatsApp, formulário, galeria, animações)
└── README.md
```

## Como trocar o WhatsApp

Edite a constante `WHATSAPP_NUMBER` no início do `script.js`
(código do país + DDD + número, só dígitos). Número atual: `+55 99 98829-7623`,
confirmado pelo dono em 15/12/2026.

## Pendente de confirmação do dono

- Reivindicar e otimizar o perfil "JF Cabeleireiro" no Google (nome, fotos, horários, serviços)
- Horários detalhados de cada dia
- Preços dos serviços e das variedades
- Instagram oficial

Assim que esses dados forem confirmados, é só atualizar o `index.html`.
