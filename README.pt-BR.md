# ARA 1473 · Divisor de Estrelas Duplas

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1473 Divisor de Estrelas Duplas](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1473" width="96" align="left">

**Seu telescópio separa este par esta noite? Uma calculadora local de
separação de estrelas duplas versus resolução do telescópio.**

O ARA 1473 recebe abertura, separação, as duas magnitudes e o seeing
(mais distância focal e ocular opcionais) e devolve o limite de Dawes
(116/D), o critério de Rayleigh (138/D), um limite efetivo que também
pesa o seeing e a penalidade de contraste de magnitudes desiguais, um
veredito separa / marginal / não separa com índice, ampliação e
pupila de saída, a magnitude limite, a separação mínima recomendada e
uma tabela de vereditos para aberturas comuns (60–300 mm). Tudo roda
na sua máquina: sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

![Página do retículo de estrelas gêmeas](assets/print.png)

## O que ele faz

- **Limites de resolução** — Dawes `116/D` e Rayleigh `138/D`
  (D em mm, resultado em segundos de arco), as regras práticas
  clássicas das estrelas duplas visuais.
- **Limite efetivo** — o mais duro entre a difração com penalidade de
  contraste para magnitudes desiguais (`1 + 0,45·Δmag`, regra prática
  documentada) e o seeing informado.
- **Veredito + índice** — separa (fácil/limpo), marginal ou não
  separa, com índice de separação 0–100 e a separação mínima
  recomendada.
- **Matemática da ocular** — ampliação, pupila de saída, ampliação
  recomendada (limitada à faixa útil), magnitude limite e se a
  companheira é visível.
- **Tabela de aberturas** — Dawes/Rayleigh/veredito para 60, 80, 100,
  127, 150, 200, 254 e 300 mm para o mesmo par, para ver o que um
  telescópio maior (ou menor) faria.
- **Retículo trilíngue** — interface completa em inglês (padrão),
  português e espanhol, com seletor EN/PT/ES visível e preferência
  salva em `localStorage`. O herói é um retículo circular cujas duas
  estrelas se afastam com a separação; arraste o slider de abertura e
  veja o veredito mudar. Os chips carregam os pares fictícios da demo.

![Limites de resolução versus abertura, gerado pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1473 demo
ARA 1473 Double Star Splitter — demo (fictional pairs) (2026-12-18)
Telescope: 127 mm · Dawes 0.913" · Rayleigh 1.087"
Verdicts: split 4 · marginal 1 · unresolved 1

Pairs (separation / effective limit / verdict):
  Alma Twins    sep    14"  limit      2"  ratio     7  score 100  split      easy
  Rosa Pair     sep   4.6"  limit      2"  ratio   2.3  score  95  split      easy
  Ember Duo     sep   2.3"  limit    1.6"  ratio  1.44  score  72  split      clean
  Glare Test    sep   3.1"  limit  3.174"  ratio  0.98  score  49  marginal   marginal
  Needle Pair   sep   0.9"  limit    1.4"  ratio  0.64  score  31  unresolved unresolved
  Wide Meadow   sep    34"  limit    2.6"  ratio 13.08  score  100  split      easy
```

Avalie seu próprio par a partir de um arquivo JSON:

```console
$ ./bin/ara1473 split exemplo/double.json
ARA 1473 Double Star Splitter — Rosa Pair (example)
Aperture 127 mm · separation 4.6" · magnitudes 4.2/4.8 (Δ 0.6) · seeing 2"
Dawes limit 0.913" · Rayleigh 1.087" · contrast penalty x1.27
Effective limit 2" · min recommended separation 2.3"
Verdict: split (easy) · ratio 2.3 · score 95/100
```

JSON de entrada (snake_case ou camelCase): `aperture_mm`,
`separation_arcsec`, `magnitude_primary` / `magnitude_secondary`
(ou `magnitudes: [m1, m2]`), `seeing_arcsec` (padrão 2.0),
`focal_mm` + `eyepiece_mm` opcionais, `name` opcional. Um array ou
`{"pairs": [...]}` avalia vários pares de uma vez. Adicione `--json`
para o resultado completo legível por máquina.

## Como rodar

```console
./bin/ara1473 demo        # demo offline, pares fictícios
./bin/ara1473 split exemplo/double.json
./bin/ara1473 serve       # página do retículo em http://127.0.0.1:14730/
./bin/ara1473 grafico     # gráfico SVG determinístico
make check                # testes + diff do gráfico + demo + exemplo
```

Requer Node 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação, sem dependências.

## API (só local, 127.0.0.1:14730)

- `GET /api/health` → `{"ok":true,"agente":"ara1473","porta":14730}`
- `GET /api/demo` → a demo fictícia determinística em JSON
- `POST /api/split` → um objeto de par, um array ou `{"pairs":[...]}`
  na entrada, veredito(s) na saída; entrada inválida retorna HTTP 400

## Testes

```console
node --test tests/*.test.ts
```

Matemática do núcleo (Dawes/Rayleigh, dominância do seeing,
penalidade de contraste, ampliação/pupila de saída, tabela de
aberturas, validação), contrato do servidor e cobertura trilíngue:
os dicionários EN/PT/ES têm exatamente o mesmo conjunto de chaves, a
página servida embute os três com o seletor e o padrão EN, e os três
READMEs se linkam.

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:14730`, não há
rede externa, CDN, telemetria nem conta. Seus pares nunca saem da sua
máquina.

## Limites honestos

Dawes e Rayleigh são regras práticas para observação visual, e a
penalidade de contraste para magnitudes desiguais é uma heurística,
não física. Separações reais também dependem da qualidade ótica, da
colimação, do equilíbrio térmico, do olho do observador e de como o
seeing se comporta minuto a minuto. Esta ferramenta não tem catálogo
de estrelas nem efemérides: ela raciocina só sobre os números que
você fornece, e os pares da demo são fictícios. Trate um veredito
"marginal" como convite para tentar, não como promessa.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
