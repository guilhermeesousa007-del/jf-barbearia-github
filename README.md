# JF Barbearia — Landing Page

Landing page profissional da **JF Barbearia**, no visual preto e vermelho neon da arte de divulgação.
Site estático (HTML, CSS e JavaScript puro), publicado no GitHub Pages — sem instalação e sem compilação.

**Site no ar:** https://guilhermeesousa007-del.github.io/jf-barbearia-github/

## O que tem na página

- Tela inicial impactante com o slogan e botão “Garanta seu horário”
- Serviços: **corte, barba e sobrancelha** (cada card já leva ao agendamento)
- Variedades: **Havaianas, bonés, carregadores, fones de ouvido e cintos**, com consulta pelo WhatsApp
- Galeria de fotos com ampliação ao tocar
- Atendimento: aberto a partir de terça, com agendamento; botão para pedir a localização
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
(código do país + DDD + número, só dígitos). Número atual: `+55 99 8829-7623`,
o mesmo que já estava configurado na versão anterior do site.

## Pendente de confirmação do dono

- Endereço/localização oficial (hoje o site pede a localização pelo WhatsApp)
- Horários detalhados de cada dia
- Preços dos serviços e das variedades
- Instagram oficial

Assim que esses dados forem confirmados, é só atualizar o `index.html`.
