# Proponer una mejora

Tu primer harness es de código abierto y se puede mejorar con un *pull request*. Si no lo has hecho nunca, pega en tu
asistente «Quiero proponer una mejora a Tu primer harness»: `AGENTS.md` le dice cómo prepararlo contigo, paso a paso,
sin enviar nada sin tu OK.

## Qué se acepta

- **Arreglos:** algo que sale mal (un agente que guarda las piezas donde no toca, un archivo de claves que el hook no
  para, uno normal que para sin motivo). Cuenta cómo pasó.
- **Más agentes:** dónde van las skills y los hooks en agentes que las instrucciones no prevén, con el enlace a su
  documentación.
- **Mejores plantillas** y **textos más claros**, en `AGENTS.md`, las plantillas o el README.

## Qué no

- Piezas que se inventen lo que la persona no ha contado.
- Que algo se guarde fuera de la carpeta que elige la persona, o toque los ajustes generales de su agente.
- Dependencias: ni en las piezas ni en los tests.
- Datos reales en el ejemplo: se inventan.

## Cómo

1. Una copia del repo en tu cuenta (*fork*) y una rama con un nombre que diga el cambio.
2. El cambio y, antes de enviarlo, `npm test` (sin dependencias, Node 18 o superior).
3. El *pull request*, con qué cambia y por qué.

Los revisa Cardan School. Un fallo de seguridad no va en un *pull request* ni en un issue: mira `SECURITY.md`.
