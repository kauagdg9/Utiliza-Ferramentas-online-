# Utiliza Ferramentas Online

MVP estático, responsivo e modular para publicação no GitHub Pages ou Netlify.

## Estrutura

- `index.html`: página inicial.
- `ferramentas.html`: catálogo de ferramentas.
- `ferramentas/`: páginas individuais.
- `assets/css/styles.css`: estilos globais.
- `assets/js/main.js`: navegação e pesquisa.
- `assets/js/tools.js`: lógica das ferramentas.
- `robots.txt` e `sitemap.xml`: arquivos básicos de SEO.
- `netlify.toml`: configuração de publicação e cabeçalhos de segurança.

## Publicação no Netlify

1. Envie toda a pasta para um repositório do GitHub.
2. No Netlify, escolha **Add new site > Import an existing project**.
3. Conecte o GitHub e selecione o repositório.
4. Em `Publish directory`, utilize `.`.
5. Não é necessário comando de build.

## Publicação no GitHub Pages

1. Envie os arquivos para o repositório.
2. Acesse `Settings > Pages`.
3. Escolha `Deploy from a branch`.
4. Selecione a branch `main` e a pasta `/root`.

## Ajustes obrigatórios

Substitua todas as ocorrências de:

- `https://seudominio.com`
- `SEU_EMAIL_AQUI`

Depois, atualize `robots.txt`, `sitemap.xml` e as tags canonical.

## Limitações do MVP

- O gerador de QR Code utiliza serviço externo.
- A calculadora de massa molar contempla um conjunto inicial de elementos.
- O formulário de contato depende do FormSubmit.
- Não há backend, autenticação, banco de dados ou painel administrativo.

## Próxima evolução recomendada

- migrar para Next.js;
- adicionar CMS;
- implementar analytics;
- criar páginas de conteúdo para SEO;
- adicionar testes;
- integrar banco de dados;
- inserir monetização após atingir tráfego consistente.
