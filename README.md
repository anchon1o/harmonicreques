# Harmonicreques

Minixogos de harmonía para o alumnado do conservatorio: **Cifra!**, **Baixo cifrado**, **Que cadencia é?** e **Cazaquintas**, en 10 niveis, máis un apartado de **Teoría** explicado polos calcetíns.

Idiomas: galego, castelán, catalán e éuscaro.

## Estrutura

- `index.html` — a app completa nun só ficheiro (é o que se publica).
- `src/engine.js` — motor harmónico (xeración de progresións, disposicións e detección de erros).
- `src/ui.js` — interface, textos, partitura, son e teoría.
- `src/shell.html` — estilos e esqueleto HTML.
- `src/glyphs.json` — glifos musicais (clave, notas, alteracións) extraídos da fonte Bravura (SIL Open Font License).

Para rexenerar `index.html` despois de editar `src/`: `python3 build.py`

by ancho
