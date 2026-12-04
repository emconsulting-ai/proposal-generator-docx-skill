---
name: movimento-ai-proposta
description: Gera propostas comerciais (.docx) no visual de marca da movimento.ai — barra preta com o logo, caixa verde de título, box de destinatário/data, tabelas com cabeçalho preto e caixas de destaque em verde-claro. Use esta skill sempre que o usuário pedir para montar, criar ou redigir uma "proposta comercial", "proposta da movimento.ai", "orçamento" ou "cotação" para um cliente — seja para treinamentos/workshops, implementação de agentes de IA, consultoria ou qualquer outro tipo de engajamento — mesmo que ele não mencione o nome "movimento.ai" explicitamente ou não anexe um modelo, desde que o contexto deixe claro que é uma proposta dessa empresa/consultoria. Dispare também quando o usuário pedir para "seguir o modelo de proposta" ou colar/anexar uma proposta anterior como referência de layout.
---

# Proposta comercial movimento.ai

Gera o `.docx` de uma proposta comercial no padrão visual da movimento.ai a partir de um JSON de
conteúdo. O visual (cores, tabelas, caixas de destaque) já está implementado em
`scripts/generate_proposal.js` — seu trabalho é reunir as informações do engajamento e montar o
JSON, não escrever docx-js do zero.

## Fluxo

1. **Reúna o conteúdo antes de tocar no script.** Uma proposta precisa de: para quem é (nome/empresa
   do destinatário), contexto/objetivo do projeto, escopo (o que será entregue), prazo, investimento
   (valor, forma de pagamento, parcelamento) e próximos passos. Se o usuário já descreveu isso na
   conversa, extraia dali. Se faltar algo essencial — principalmente valores, prazos ou o nome do
   cliente — pergunte antes de inventar. Não estime preços ou datas que não foram informados.

2. **Leia `references/schema.md`** para o formato exato do JSON (tipos de seção disponíveis:
   `text`, `table` com estilos `header`/`label_value`/`value_props`, `callout`, `numbered_list`).

3. **Escolha um exemplo de partida.** `references/example-implementacao-agentes.json` (projeto de implementação de
   agentes de IA, com preço fatiado por marco de entrega e mensalidade recorrente pós-entrega) e
   `references/example-treinamento.json` (treinamento presencial, com tabela de módulos, cronograma e
   preço fechado) cobrem a maioria dos casos. Copie o mais parecido com o pedido atual e adapte —
   isso é mais rápido e mais seguro do que escrever o JSON do zero, e garante que a estrutura de
   seções (numeração, ordem) fique consistente com o padrão da empresa.

4. **Monte o JSON do projeto atual** em um arquivo à parte (não edite os exemplos). Mantenha
   `brand`, `byline` e `footer` como estão nos exemplos, a menos que o usuário peça outro
   signatário ou marca.

5. **Gere o docx:**
   ```bash
   cd scripts && node generate_proposal.js /caminho/para/config.json /caminho/para/saida.docx
   ```
   `docx` já vem instalado no ambiente padrão — só rode `npm install docx` dentro de `scripts/` se
   o `require("docx")` falhar.

6. **Confira visualmente antes de entregar.** Esse é um documento de marca — um erro de layout é
   mais visível aqui do que num documento genérico. Converta e olhe as páginas:
   ```bash
   python3 <caminho-do-skill-docx>/scripts/office/soffice.py --headless --convert-to pdf saida.docx
   pdftoppm -jpeg -r 100 saida.pdf page
   ```
   Leia as imagens `page-*.jpg` geradas. Verifique em especial: os totais da tabela de investimento
   batem com a soma das parcelas/itens declarados no JSON; a linha de total aparece em verde sólido
   destacado; nenhuma caixa de destaque ficou com glifo quebrado (sinal de que um emoji foi usado no
   `label` em vez de texto — troque por algo como `"Nota —"`).

7. **Entregue o arquivo final** ao usuário (não os JSONs/scripts intermediários, a menos que peçam).

## Logo

`assets/logo-icon.png` traz o ícone da marca (setas verdes encadeadas) no canto superior
esquerdo da barra preta, ao lado do texto "MOVIMENTO.AI". É uma recriação aproximada por vetor —
o arquivo original enviado pelo usuário não chegou a este ambiente como arquivo (só como imagem
inline no chat), então o ícone foi redesenhado a partir da referência visual. Se o usuário anexar
o arquivo real da logo (PNG/JPG de verdade, via anexo, não colado no chat), substitua
`assets/logo-icon.png` por ele antes de gerar novas propostas — isso deixa o resultado fiel ao
arquivo oficial em vez da aproximação.

## Erros comuns a evitar

- **Não usar emoji nos `label` de callout.** Muitos renderizadores (LibreOffice, alguns visualizadores
  de PDF) não têm fonte de emoji colorido e mostram um quadrado quebrado. Use um rótulo em negrito
  terminado em travessão, como nos exemplos.
- **Não inventar números.** Se o usuário não disse o valor total, o prazo ou a forma de parcelamento,
  pergunte — não preencha com um placeholder plausível.
- **Conferir a matemática.** Quando o investimento é fatiado em parcelas/percentuais, some as partes e
  confirme que batem com o total antes de gerar o arquivo.
- **Manter a numeração de seções sequencial** (1., 2., 3. ...) mesmo que você remova ou adicione
  seções em relação aos exemplos.
