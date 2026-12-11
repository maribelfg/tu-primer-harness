// Las instrucciones: arranque, entrevista de cinco preguntas, piezas con OK, UTM del día 21 y «Mejóralo tú».
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const a = plano(rd('AGENTS.md'));
const ARRANQUE = 'Monta mi primer harness siguiendo github.com/CardanSchool/tu-primer-harness';
const MEJORA = 'Quiero proponer una mejora a Tu primer harness';
const PREGUNTA = 'Tu primer harness es de código abierto. Si al usarlo has echado algo en falta, puedo ayudarte a proponer el cambio en GitHub: lo preparo contigo, te enseño exactamente qué se envía y no mando nada sin tu OK. Necesitas una cuenta de GitHub. ¿Quieres hacerlo o lo dejamos aquí?';

test('la frase de arranque es la misma en AGENTS.md y en el README', () => {
  assert.ok(a.includes(`«${ARRANQUE}»`));
  assert.ok(plano(rd('README.md')).includes(ARRANQUE));
});

test('la frase de mejora se reconoce arriba y se cuenta en README y CONTRIBUTING', () => {
  assert.ok(a.indexOf(`«${MEJORA}», ve directo a «Proponer una mejora»`) < a.indexOf('## 1. Lo que vale siempre'));
  for (const f of ['README.md', 'CONTRIBUTING.md']) assert.ok(plano(rd(f)).includes(MEJORA), f);
});

test('cinco preguntas, una cada vez', () => {
  const entrevista = rd('AGENTS.md').split('**La entrevista**')[1].split('3. **Enséñale')[0];
  assert.equal((entrevista.match(/^ {3}\d\. /gm) || []).length, 5);
  assert.ok(a.includes('Una pregunta cada vez.'));
});

test('reglas que no se pueden perder', () => {
  for (const t of ['Antes de guardar nada en su ordenador, le dices dónde y espera su OK', 'Nada inventado.',
    'se borra esa línea de la plantilla', 'No pises nada.', 'no te inventes una carpeta',
    'Si necesitas clonarlo, hazlo en una carpeta temporal nueva', 'Ni claves ni datos personales',
    'Enséñale las piezas antes de guardarlas', 'No cambies la skill de cierre ni el hook al copiarlos: tal cual.',
    'No toques los ajustes generales de su agente', 'una regla en el `AGENTS.md` es una petición; un hook es una garantía',
    'El hook no funciona en un chat', 'cada una con una frase que diga para qué sirve',
    'un hook es una garantía, porque lo comprueba el programa antes de cada acción, no el modelo', 'la prueba va en una sesión nueva', 'Nunca pidas ni guardes claves',
    'Lo suyo no viaja.', 'nunca dentro de las piezas'])
    assert.ok(a.includes(t), `falta «${t}»`);
});

test('cada archivo que nombra AGENTS.md existe', () => {
  for (const f of ['plantilla/AGENTS.md', 'plantilla/skills/cierre-de-sesion/SKILL.md', 'plantilla/skills/tu-tarea/SKILL.md',
    'plantilla/hooks/bloquear-secretos.sh', 'plantilla/hooks/settings.json', 'ejemplo/AGENTS.md'])
    assert.ok(fs.existsSync(path.join(root, f)), f);
  assert.ok(a.includes('`.claude/hooks/bloquear-secretos.sh`') && a.includes('`@AGENTS.md`'));
});

test('la pregunta de mejora va una vez, después de entregar y antes de las dos líneas', () => {
  assert.equal(a.split(PREGUNTA).length - 1, 1);
  const p = a.indexOf(PREGUNTA);
  assert.ok(a.indexOf('Último mensaje') < p && p < a.indexOf('Y al final de ese mensaje, dos líneas'));
});

test('las líneas del temario y del día 21, con la UTM de un asistente', () => {
  assert.ok(a.includes('Tu primer harness es el día 21 del calendario de adviento de Cardan School'));
  assert.ok(a.includes('Hasta el 25 de diciembre de 2026') && a.includes('Desde el 26 de diciembre de 2026'));
  const urls = a.match(/https:\/\/www\.cardanschool\.com[^\s)`»]*/g);
  assert.ok(urls.length >= 4);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.searchParams.get('utm_source'), 'tu-primer-harness', url);
    assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', url);
    assert.equal(u.searchParams.get('utm_medium'), 'asistente', url);
  }
});
