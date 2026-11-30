# Consulta de CEP

Projeto acadêmico de desenvolvimento web que consulta endereços brasileiros por meio da API REST pública ViaCEP.

## Funcionalidades
- Consulta de CEP com validação de oito dígitos.
- Exibição de logradouro, complemento, bairro, cidade, estado, UF e código IBGE.
- Formatação automática do CEP.
- Feedback de carregamento e tratamento de erros.
- Opção para copiar os dados do endereço.
- Interface responsiva e recursos básicos de acessibilidade.

## Tecnologias
- HTML5 semântico
- CSS3 (Flexbox e Grid)
- JavaScript ES6+ com módulos
- Fetch API, async/await
- API pública ViaCEP

## Publicação na Vercel
O projeto é estático e não precisa de build.

1. Envie os arquivos e pastas deste projeto para a raiz de um repositório Git.
2. Na Vercel, importe o repositório.
3. Selecione **Other** como framework preset.
4. Deixe Build Command e Output Directory sem configuração especial. A Vercel servirá o `index.html` da raiz.
5. Clique em Deploy.

Não há arquivo BAT, dependências para instalar ou variáveis de ambiente necessárias.

## Teste
Use `01001-000` para testar uma consulta válida. A API ViaCEP precisa estar acessível pela conexão do navegador.
