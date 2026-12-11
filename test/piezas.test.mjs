// Las piezas: skills con cabecera válida y sin publicidad, plantillas sin inventar, ejemplo inventado y el hook,
// ejecutado de verdad con el JSON que le pasaría Claude Code (rutas inventadas; ningún archivo se lee de verdad).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/\s+/g, ' ');
const cabecera = (md) => {
  const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(fm, 'empieza con la cabecera entre ---');
  return (k) => (fm[1].match(new RegExp(`^${k}: (.+)$`, 'm')) || [])[1];
};
const piezas = ['plantilla/AGENTS.md', 'plantilla/skills/cierre-de-sesion/SKILL.md', 'plantilla/skills/tu-tarea/SKILL.md',
  'plantilla/hooks/bloquear-secretos.sh', 'plantilla/hooks/settings.json', 'ejemplo/AGENTS.md', 'ejemplo/skills/resumen-semanal/SKILL.md'];

test('ninguna pieza lleva enlaces ni la publicidad de Cardan School', () => {
  for (const f of piezas) {
    const t = rd(f);
    assert.ok(!/https?:\/\//.test(t), f);
    assert.ok(!/cardan/i.test(t), f);
  }
});

test('la skill de cierre: cabecera válida y las reglas que no se pueden perder', () => {
  const md = rd('plantilla/skills/cierre-de-sesion/SKILL.md');
  const c = cabecera(md);
  assert.equal(c('name'), 'cierre-de-sesion');
  assert.ok(c('description').length <= 1024 && c('description').includes('«cerramos»'));
  const p = plano(md);
  for (const t of ['Propón hasta tres reglas', 'espera su OK', 'Nada que no haya pasado.', 'mejor ninguna regla que una de relleno',
    'Ni claves ni datos personales', 'no dejes las dos', 'convertirla en una skill'])
    assert.ok(p.includes(t), `falta «${t}»`);
});

test('las plantillas dicen que lo que falta se borra o se pregunta, nunca se inventa', () => {
  assert.ok(plano(rd('plantilla/AGENTS.md')).includes('se borra la línea: nada inventado'));
  const tarea = plano(rd('plantilla/skills/tu-tarea/SKILL.md'));
  for (const t of ['Los pasos los cuenta la persona en la entrevista: no se inventan.', 'No envías ni publicas nada', 'No te inventas cifras'])
    assert.ok(tarea.includes(t), `falta «${t}»`);
});

test('el ejemplo es inventado y su skill tiene cabecera válida', () => {
  assert.ok(rd('ejemplo/AGENTS.md').includes('Ejemplo inventado'));
  const md = rd('ejemplo/skills/resumen-semanal/SKILL.md');
  assert.equal(cabecera(md)('name'), 'resumen-semanal');
  assert.ok(md.includes('Ejemplo inventado'));
  assert.ok(rd('ejemplo/AGENTS.md').split('\n').length <= 40, 'el AGENTS.md del ejemplo cumple su propio límite');
});

test('settings.json es JSON válido y engancha el hook antes de leer, escribir, buscar y la terminal', () => {
  const s = JSON.parse(rd('plantilla/hooks/settings.json'));
  const h = s.hooks.PreToolUse[0];
  for (const t of ['Read', 'Edit', 'Write', 'Grep', 'Bash']) assert.ok(h.matcher.split('|').includes(t), t);
  assert.ok(h.hooks[0].command.includes('.claude/hooks/bloquear-secretos.sh'));
});

const hook = path.join(root, 'plantilla/hooks/bloquear-secretos.sh');
const pasa = (tool, input) => spawnSync('sh', [hook], { input: JSON.stringify({ tool_name: tool, tool_input: input }) });

test('el hook para los archivos de claves (sale con 2 y lo explica)', () => {
  const casos = [
    ['Read', { file_path: '/Users/lucia/raqueta/.env' }],
    ['Read', { file_path: '/Users/lucia/raqueta/.env.local' }],
    ['Edit', { file_path: '/Users/lucia/raqueta/.env.production', old_string: 'a', new_string: 'b' }],
    ['Write', { file_path: '/Users/lucia/.ssh/id_rsa', content: 'x' }],
    ['Read', { file_path: '/Users/lucia/certs/servidor.pem' }],
    ['Grep', { pattern: 'KEY', path: '.env' }],
    ['Bash', { command: 'cat .env' }],
    ['Bash', { command: 'cat .env | grep KEY' }],
    ['Bash', { command: 'cp ~/.ssh/id_ed25519 /tmp/' }],
  ];
  for (const [tool, input] of casos) {
    const r = pasa(tool, input);
    assert.equal(r.status, 2, `${tool} ${JSON.stringify(input)}`);
    assert.ok(r.stderr.toString().includes('Parado por tu harness'));
  }
});

test('el hook deja pasar lo normal y los archivos de ejemplo', () => {
  const casos = [
    ['Read', { file_path: '/Users/lucia/raqueta/AGENTS.md' }],
    ['Read', { file_path: '/Users/lucia/raqueta/.env.example' }],
    ['Read', { file_path: '/Users/lucia/raqueta/src/environment.ts' }],
    ['Write', { file_path: '/Users/lucia/raqueta/notas/lunes.md', content: 'Revisar el envío de facturas' }],
    ['Bash', { command: 'ls -la' }],
    ['Bash', { command: 'git status' }],
  ];
  for (const [tool, input] of casos) assert.equal(pasa(tool, input).status, 0, `${tool} ${JSON.stringify(input)}`);
});
