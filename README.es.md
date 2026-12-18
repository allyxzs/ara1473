# ARA 1473 · Divisor de Estrellas Dobles

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1473 Divisor de Estrellas Dobles](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1473" width="96" align="left">

**¿Tu telescopio separará este par esta noche? Una calculadora local
de separación de estrellas dobles frente a la resolución del
telescopio.**

ARA 1473 recibe apertura, separación, ambas magnitudes y el seeing
(más distancia focal y ocular opcionales) y devuelve el límite de
Dawes (116/D), el criterio de Rayleigh (138/D), un límite efectivo
que también pondera el seeing y la penalización de contraste de
magnitudes desiguales, un veredicto separa / marginal / no separa con
índice, aumento y pupila de salida, la magnitud límite, la separación
mínima recomendada y una tabla de veredictos para aperturas comunes
(60–300 mm). Todo corre en tu máquina: sin cuenta, sin telemetría,
sin red externa, cero dependencias (solo la biblioteca estándar de
Node 22+).

<br clear="left">

![Página del retículo de estrellas gemelas](assets/print.png)

## Qué hace

- **Límites de resolución** — Dawes `116/D` y Rayleigh `138/D`
  (D en mm, resultado en segundos de arco), las reglas prácticas
  clásicas de las estrellas dobles visuales.
- **Límite efectivo** — el más duro entre la difracción con
  penalización de contraste para magnitudes desiguales
  (`1 + 0,45·Δmag`, regla práctica documentada) y el seeing indicado.
- **Veredicto + índice** — separa (fácil/limpio), marginal o no
  separa, con índice de separación 0–100 y la separación mínima
  recomendada.
- **Matemática del ocular** — aumento, pupila de salida, aumento
  recomendado (limitado al rango útil), magnitud límite y si la
  compañera es visible.
- **Tabla de aperturas** — Dawes/Rayleigh/veredicto para 60, 80, 100,
  127, 150, 200, 254 y 300 mm para el mismo par, para ver qué haría
  un telescopio mayor (o menor).
- **Retículo trilingüe** — interfaz completa en inglés (por defecto),
  portugués y español, con selector EN/PT/ES visible y preferencia
  guardada en `localStorage`. El héroe es un retículo circular cuyas
  dos estrellas se alejan con la separación; arrastra el deslizador
  de apertura y mira cómo cambia el veredicto. Los chips cargan los
  pares ficticios de la demo.

![Límites de resolución frente a apertura, generado por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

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

Evalúa tu propio par desde un archivo JSON:

```console
$ ./bin/ara1473 split exemplo/double.json
ARA 1473 Double Star Splitter — Rosa Pair (example)
Aperture 127 mm · separation 4.6" · magnitudes 4.2/4.8 (Δ 0.6) · seeing 2"
Dawes limit 0.913" · Rayleigh 1.087" · contrast penalty x1.27
Effective limit 2" · min recommended separation 2.3"
Verdict: split (easy) · ratio 2.3 · score 95/100
```

JSON de entrada (snake_case o camelCase): `aperture_mm`,
`separation_arcsec`, `magnitude_primary` / `magnitude_secondary`
(o `magnitudes: [m1, m2]`), `seeing_arcsec` (por defecto 2.0),
`focal_mm` + `eyepiece_mm` opcionales, `name` opcional. Un array o
`{"pairs": [...]}` evalúa varios pares a la vez. Añade `--json` para
el resultado completo legible por máquina.

## Cómo ejecutarlo

```console
./bin/ara1473 demo        # demo sin conexión, pares ficticios
./bin/ara1473 split exemplo/double.json
./bin/ara1473 serve       # página del retículo en http://127.0.0.1:14730/
./bin/ara1473 grafico     # gráfico SVG determinístico
make check                # pruebas + diff del gráfico + demo + ejemplo
```

Requiere Node 22+ (type stripping nativo de TypeScript). Sin paso de
instalación, sin dependencias.

## API (solo local, 127.0.0.1:14730)

- `GET /api/health` → `{"ok":true,"agente":"ara1473","porta":14730}`
- `GET /api/demo` → la demo ficticia determinística en JSON
- `POST /api/split` → un objeto de par, un array o `{"pairs":[...]}`
  de entrada, veredicto(s) de salida; entrada inválida devuelve
  HTTP 400

## Pruebas

```console
node --test tests/*.test.ts
```

Matemática del núcleo (Dawes/Rayleigh, dominancia del seeing,
penalización de contraste, aumento/pupila de salida, tabla de
aperturas, validación), contrato del servidor y cobertura trilingüe:
los diccionarios EN/PT/ES comparten exactamente el mismo conjunto de
claves, la página servida incrusta los tres con el selector y el
inglés por defecto, y los tres README se enlazan entre sí.

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:14730`, no
hay red externa, CDN, telemetría ni cuenta. Tus pares nunca salen de
tu máquina.

## Límites honestos

Dawes y Rayleigh son reglas prácticas para la observación visual, y
la penalización de contraste para magnitudes desiguales es una
heurística, no física. Las separaciones reales también dependen de
la calidad óptica, la colimación, el equilibrio térmico, el ojo del
observador y de cómo se comporta el seeing minuto a minuto. Esta
herramienta no tiene catálogo de estrellas ni efemérides: razona solo
sobre los números que le das, y los pares de la demo son ficticios.
Trata un veredicto «marginal» como una invitación a intentarlo, no
como una promesa.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
