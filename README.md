# Proposal Generator (.docx) Skill

> Gera propostas comerciais em .docx a partir de um JSON: barra com logo, caixa de título, destinatário/data, tabelas e caixas de destaque.

**Vendas consultivas · Documentos** · Open source por [Movimento.ai](https://www.movimento.ai)

*English:* Generates branded commercial proposals in .docx from a JSON spec: logo bar, title box, recipient/date, tables and highlight boxes.

## O que faz

- Gerador em Node (`scripts/generate_proposal.js`)
- Esquema JSON documentado (`references/schema.md`)
- Dois exemplos anonimizados: implementação de agentes de IA e treinamento executivo
- Troque logo, cores e assinatura para a sua marca

## Como usar

Este repositório é uma **Agent Skill** (formato `SKILL.md`), pronta para o Claude e outros agentes compatíveis.

1. Baixe o repositório como `.zip` (ou `git clone`).
2. No Claude, adicione a pasta como skill (Configurações → Capabilities → Skills), ou copie para `~/.claude/skills/` no Claude Code.
3. Peça a tarefa em linguagem natural; a skill é acionada pela descrição no `SKILL.md`.

Os scripts também rodam isoladamente; veja o `SKILL.md` para os comandos e dependências.

## Arquivos

- `SKILL.md`
- `references/example-implementacao-agentes.json`
- `references/example-treinamento.json`
- `references/schema.md`
- `references/style-guide.md`
- `scripts/generate_proposal.js`
- `scripts/package.json`

## Privacidade

Todos os exemplos, parâmetros e nomes deste repositório são fictícios ou foram anonimizados. Nenhum dado de cliente está incluído. Substitua os campos de exemplo (`Seu Nome`, `Sua Empresa`, `CLIENTE EXEMPLO`) pelos seus.

## Sobre a Movimento.ai

A [Movimento.ai](https://www.movimento.ai) é uma consultoria de estratégia e implementação de IA: assessment, governança, agentes, skills e treinamento. Quer adaptar esta skill para a sua operação? [Agende uma conversa](https://calendly.com/eniomoraes/30min).

## Licença

[MIT](LICENSE) © 2026 Movimento.ai
