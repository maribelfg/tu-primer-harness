# Seguridad

Si encuentras un fallo de seguridad, **no abras un issue público**. Usa «Report a vulnerability» en la pestaña
Security de este repositorio: el informe nos llega solo a nosotros.

Esta herramienta son instrucciones (`AGENTS.md`), plantillas y un hook (`plantilla/hooks/bloquear-secretos.sh`). Lo
que prometen, y que está escrito como tests:

- El hook para al agente antes de leer, escribir o buscar en un `.env`, un `.pem` o una clave SSH.
- El agente no guarda nada en el ordenador de la persona sin decirle dónde y esperar su OK, ni toca los ajustes
  generales de su agente.
- Ninguna pieza lleva claves ni datos personales, y nadie pide claves, contraseñas ni tokens.

El hook es una red, no una caja fuerte: para lo más habitual, no cualquier forma de llegar a un archivo. Si ves una
forma corriente que se le escapa, cuéntanoslo por «Report a vulnerability».

Respondemos en cuanto podamos y te contamos qué vamos a hacer.
