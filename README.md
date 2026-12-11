# Tu primer harness

Tu agente de código trabaja mejor cuando sabe quién eres, cómo trabajas y qué no debe tocar. Eso que lo rodea es su
**harness**. Aquí lo montas en una entrevista de cinco preguntas, unos diez minutos, y te quedan cuatro piezas en una
carpeta tuya:

- 📄 Un **`AGENTS.md`** con quién eres, con qué trabajas y tus reglas.
- 🔁 La skill **`cierre-de-sesion`**: al acabar, propone reglas nuevas a partir de lo que le has corregido. Así tu
  harness mejora con el uso.
- ⚡ Una **skill de tu tarea**: esa que haces cada semana y quieres pedir con una frase.
- 🔒 Un **hook** que para al agente antes de tocar un `.env` o una clave. Una regla es una petición; un hook es una
  garantía.

Es el **día 21 del calendario de adviento de [Cardan School](https://www.cardanschool.com/adviento?utm_source=tu-primer-harness&utm_medium=readme&utm_campaign=adviento-2026)**.

## Cómo se usa

Pega esto en tu agente (Claude Code, Codex, Antigravity…) o en tu asistente (Claude, ChatGPT…):

> Monta mi primer harness siguiendo github.com/CardanSchool/tu-primer-harness

Te hace las cinco preguntas, te enseña cada pieza antes de guardarla y lo prueba contigo. En un chat no se puede
guardar nada: te da las piezas para que las pegues tú, y el hook no funciona.

Para verlo montado sin hacer nada, mira [`ejemplo/`](ejemplo/): el harness de Lucía, una PM inventada.

## Qué hay

| Archivo | Qué es |
|---|---|
| `AGENTS.md` | Las instrucciones que sigue tu agente para montarlo |
| `plantilla/` | Las cuatro piezas: el `AGENTS.md` y la skill de tu tarea se rellenan con tus respuestas; la skill de cierre y el hook van tal cual |
| `ejemplo/` | Un harness ya montado, inventado |
| `test/` | Los tests: `npm test`, sin dependencias (Node 18 o superior). También prueban el hook de verdad |

## Tu privacidad

Todo se queda en la carpeta que elijas. Ninguna pieza lleva claves ni datos personales, y tu agente no toca nada sin
enseñártelo antes.

## Mejóralo tú

Es de código abierto. Pega en tu asistente «Quiero proponer una mejora a Tu primer harness» y te ayuda a preparar el
*pull request* paso a paso, sin enviar nada sin tu OK. Ideas: el hook para más agentes, más skills de partida, un
modo para equipos. Lo que se acepta, en [`CONTRIBUTING.md`](CONTRIBUTING.md).

Licencia MIT.
