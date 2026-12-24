# Sentinel · Diagnóstico de sistemas

Por quanto tempo o disco precisa ficar cheio para merecer atenção? Este painel em português permite observar como um alerta surge, persiste e desaparece.

**Demonstração offline** · HTML, CSS, JavaScript e SVG · Sem dependências de execução

## Experimente em 30 segundos

1. Baixe o projeto, descompacte e abra [index.html](index.html) no navegador.
2. Clique em **Simular disco cheio**. O uso passa de 68% a 96%. O alerta só aparece na terceira amostra consecutiva acima do limite, cerca de quatro segundos após o clique.
3. Clique em **Normalizar disco**. O aviso desaparece na primeira leitura normal.
4. Pause, filtre pelo PID 3188 e exporte o CSV. Troque para **Serviços** e pesquise por Impressão. Para salvar em PDF, use a impressão do navegador.

## Como funciona

| Recurso | Limite inclusivo | Leituras consecutivas |
|---|---:|---:|
| CPU | 90% | 3 |
| Memória | 90% | 3 |
| Disco | 95% | 3 |

A cada dois segundos o simulador produz uma amostra. Cada gráfico mantém até 60 valores. O CSV contém a leitura atual e apenas as linhas que passaram pelo filtro. A troca de cenário retoma o painel se estiver pausado.

Esta versão pública usa dados fictícios. Ela não consulta o sistema operacional, não envia telemetria e não precisa de um servidor. Um alerta sinaliza pressão sobre um recurso, sem identificar sua causa.

## Testes

Com Node.js 24, na raiz do projeto, execute:

```sh
node --test --test-isolation=none tests/demo.test.cjs
```

Os testes usam uma simulação mínima do DOM para validar limites, recuperação, histórico, pausa e buscas. O fluxo do GitHub Actions repete a verificação em pushes e pull requests. A impressão e o download devem ser conferidos no navegador.
