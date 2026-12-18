// main.ts — CLI of ARA 1473 Double Star Splitter.
//
//   bin/ara1473 demo [--json]
//   bin/ara1473 split exemplo/double.json [--json]
//   bin/ara1473 grafico [file.svg]
//   bin/ara1473 serve [--porta 14730]
//   bin/ara1473 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { split, splitMany, ErroDouble } from "./doubles.ts";
import { executarDemo, relatorioDemo, relatorioSplit } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1473 · Double Star Splitter ${VERSAO}
Double-star separation and telescope resolution calculator — local and private.

Give it aperture, separation, both magnitudes and seeing (plus optional
focal length and eyepiece) and it returns the Dawes limit (116/D), the
Rayleigh criterion (138/D), an effective limit that also weighs seeing
and the contrast penalty of unequal magnitudes, a split / marginal /
unresolved verdict with a score, magnification and exit pupil, the
minimum recommended separation and a table for common apertures.
Rules of thumb only: optics, collimation and the observer still decide.

Usage:
  ./bin/ara1473 demo                          offline demo (fictional pairs)
  ./bin/ara1473 demo --json                   the same demo as JSON
  ./bin/ara1473 split exemplo/double.json     evaluate a pair from a JSON file
  ./bin/ara1473 split file.json --json        full result as JSON
  ./bin/ara1473 grafico                       print assets/grafico.svg
  ./bin/ara1473 grafico out.svg               write the chart to out.svg
  ./bin/ara1473 serve                         reticle at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1473 --version                     version
  ./bin/ara1473 help                          this help

Input JSON: one pair object, an array, or {"pairs":[...]}. Fields
(snake_case or camelCase): aperture_mm, separation_arcsec,
magnitude_primary / magnitude_secondary (or magnitudes:[m1,m2]),
seeing_arcsec (default 2.0), optional focal_mm + eyepiece_mm, name.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1473 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "split") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroDouble("usage: ara1473 split <double.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroDouble(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const isMany = Array.isArray(parsed) ||
        (parsed !== null && typeof parsed === "object" && "pairs" in (parsed as object));
      if (isMany) {
        const results = splitMany(parsed);
        console.log(rest.includes("--json")
          ? JSON.stringify({ pairs: results }, null, 2)
          : results.map((r) => relatorioSplit(r).trimEnd()).join("\n\n"));
      } else {
        const result = split(parsed);
        console.log(rest.includes("--json") ? JSON.stringify(result, null, 2) : relatorioSplit(result).trimEnd());
      }
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroDouble("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
