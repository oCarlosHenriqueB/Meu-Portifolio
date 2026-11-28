# Portfólio — Carlos Henrique

Portfólio pessoal em página única, feito com HTML, CSS e JavaScript puros (sem dependências nem build).

🔗 **Site:** https://ocarloshenriqueb.github.io/Meu-Portifolio/

## Seções

- **Início**: apresentação e chamadas para os projetos e o contato
- **Sobre**: trajetória e motivação
- **Habilidades**: stack agrupada por área
- **Projetos**: Orbis OS em destaque, além de Timesheet, Second Brain Agent, Cupcake Gourmet e Número Secreto
- **Trajetória**: formação e experiência
- **Contato**

## Recursos

- Tema escuro e claro (segue o sistema e guarda a escolha no `localStorage`)
- Menu mobile acessível, cabeçalho fixo e destaque do link da seção atual
- Animações de entrada que respeitam `prefers-reduced-motion`
- HTML semântico, link "pular para o conteúdo" e foco visível

## Estrutura

```
index.html   página única
style.css    estilos (variáveis de tema no topo)
script.js    tema, menu, link ativo e animações
about.html   redireciona para index.html#sobre (mantém links antigos)
assets/      imagens
```

## Rodar localmente

Abra o `index.html` no navegador ou sirva a pasta:

```bash
python3 -m http.server 8000
```
