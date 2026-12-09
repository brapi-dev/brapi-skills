# Skills da brapi

Skills oficiais para agentes da [brapi.dev](https://brapi.dev), a API de dados do mercado financeiro brasileiro.

## O que esta skill faz

A skill `brapi` ajuda agentes de código e assistentes de IA a escolher e usar a interface certa da brapi:

- REST para consultas determinísticas, dashboards, pipelines e clientes tipados.
- MCP Streamable HTTP para consultas conversacionais sobre dados do mercado.
- Schema da GPT Action para um Custom GPT com menos de 30 operações.
- OAuth, tokens Bearer, limites de uso, versionamento e novas tentativas seguras.
- Definições de campos e interpretação de respostas pelo dicionário da brapi.
- Cotações, históricos, dividendos, fundamentos, FIIs, fundos estruturados, opções, futuros, Tesouro Direto, câmbio, cripto e indicadores macroeconômicos do Brasil.

## Instalação

### Claude Code

```bash
npx skills add brapi-dev/brapi-skills
```

### Cursor

```bash
npx skills add brapi-dev/brapi-skills
```

### Codex

```bash
npx skills add brapi-dev/brapi-skills
```

### Kimi

No Kimi Work, digite `/`, escolha **Plugin Builder** e envie o link `https://github.com/brapi-dev/brapi-skills`. Depois, em **Plugins → Personal**, instale o brapi. No Kimi Code, use `/plugins install https://github.com/brapi-dev/brapi-skills`.

O plugin conecta o servidor MCP da brapi e entra com a sua conta brapi pelo navegador.

A skill é ativada quando a tarefa precisa de dados financeiros brasileiros ou de uma integração com a brapi.

## Use a skill publicada

- [`SKILL.md` publicado](https://brapi.dev/.well-known/agent-skills/brapi-market-data/SKILL.md) - arquivo da skill em formato legível por máquinas.
- [Índice de Agent Skills](https://brapi.dev/.well-known/agent-skills/index.json) - metadados de descoberta e resumo do arquivo.
- [Guia para agentes e desenvolvedores](https://brapi.dev/developers/llms.txt) - pontos de entrada para MCP, REST, SDKs e agentes.
- [Recursos para desenvolvedores](https://brapi.dev/developers) - documentação e ferramentas de integração.

## Guias de referência

- [Primeiros passos](skills/brapi/references/getting-started.md) - escolha REST, MCP ou GPT Action.
- [Mapa de endpoints](skills/brapi/references/endpoints.md) - escolha o endpoint v2 para cada grupo de dados.
- [Autenticação](skills/brapi/references/authentication.md) - configure tokens, OAuth e novas tentativas.

## Exemplos de pedidos

```text
Obtenha a cotação atual de PETR4 na brapi e explique os campos da resposta.
Crie um cliente tipado para o endpoint v2 de preços históricos da brapi.
Escolha entre REST e MCP para este fluxo de dados de mercado.
Configure um Custom GPT com o schema da GPT Action da brapi.
Adicione tratamento de limites de uso e descontinuação a esta integração com a brapi.
```

## Recursos oficiais

- [Índice para agentes](https://brapi.dev/llms.txt)
- [Recursos para desenvolvedores](https://brapi.dev/developers)
- [Contrato OpenAPI](https://brapi.dev/openapi.json)
- [Dicionário de campos](https://brapi.dev/api/v2/dictionary)
- [Schema da GPT Action](https://brapi.dev/swagger/gpt.json)
- [Configuração da GPT Action](https://brapi.dev/gpt.md)
- [Autenticação](https://brapi.dev/auth.md)
- [Cartão do servidor MCP](https://brapi.dev/.well-known/mcp/server-card.json)
- [Transporte MCP](https://brapi.dev/api/mcp/mcp)
- [Política de versionamento](https://brapi.dev/versioning.md)

## Desenvolvimento

Execute as verificações locais dos arquivos Markdown:

```bash
bun scripts/validate-skills.mjs
```

## Licença

Este projeto usa a [licença MIT](LICENSE).
