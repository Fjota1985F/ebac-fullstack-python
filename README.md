# Python • Scripting
Instale as dependências com `python -m pip install requests pandas matplotlib seaborn`.

Execute `python analise.py "CDI simulado"` ou use os scripts separados na ordem abaixo.

1. `python extracao.py`
2. `python visualizacao.py "CDI simulado"`

A consulta usa o último registro da série 4392 do Banco Central. As dez observações têm ruído aleatório para o exercício. Cada execução substitui o CSV anterior.

## Conferência com referência registrada

Se o endpoint estiver indisponível, execute `python analise.py "CDI simulado" --referencia-json referencia-bcb.json`. O arquivo contém a referência observada na execução anterior. A opção local preserva o fluxo de geração do CSV e do gráfico e informa no console que não houve consulta ao vivo.
