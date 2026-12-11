# JF Barbearia — site completo

Landing page responsiva da JF Barbearia, feita com HTML, CSS e JavaScript puro. O projeto não precisa de instalação de dependências nem de etapa de compilação.

## Estrutura de arquivos

```text
jf-barbearia/
├── index.html
├── style.css
├── script.js
├── assets/
│   └── corte-masculino-moderno.png
└── README.md
```

## Como abrir no computador

1. Baixe e extraia o arquivo ZIP.
2. Abra a pasta `jf-barbearia`.
3. Abra `index.html` no navegador. Para testar com recarregamento automático, você também pode usar a extensão Live Server no Visual Studio Code.

## Como publicar do zero no GitHub Pages

1. Entre no GitHub e crie um repositório novo, por exemplo `jf-barbearia`.
2. Extraia o ZIP no seu computador.
3. Abra o repositório e escolha **Add file → Upload files**.
4. Envie os arquivos e a pasta `assets` que estão dentro de `jf-barbearia` (o `index.html` deve ficar diretamente na raiz do repositório, não dentro de outra pasta `jf-barbearia`).
5. Clique em **Commit changes**.
6. Abra **Settings → Pages**.
7. Em **Build and deployment**, selecione **Deploy from a branch**.
8. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
9. Aguarde o GitHub Pages publicar o endereço do site.

## Imagem substituída

A imagem da galeria **Corte Masculino Moderno** foi substituída por um arquivo local em `assets/corte-masculino-moderno.png`. O HTML e o visualizador ampliado usam esse mesmo arquivo local, então essa imagem não depende de um endereço externo para carregar.

As demais fotografias de serviços, produtos, capa e galeria continuam usando endereços externos do Unsplash e precisam de conexão com a internet.

## WhatsApp

O site está configurado com o número `+55 99 8829-7623` (código usado no link: `559988297623`). Se esse número precisar mudar, edite a constante `WHATSAPP_NUMBER` no arquivo `script.js`, usando apenas números, com código do país e DDD.

## Personalização

- Edite textos, serviços e seções em `index.html`.
- Altere cores, fontes, tamanhos e layout em `style.css`.
- Altere menu, filtros, lightbox e mensagens do WhatsApp em `script.js`.
- Substitua imagens locais dentro de `assets/`, mantendo o caminho atualizado no HTML.
