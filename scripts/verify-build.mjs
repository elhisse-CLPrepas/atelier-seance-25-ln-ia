import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const index = readFileSync(new URL('index.html', dist), 'utf8');

assert.match(index, /<html lang="fr">/);
assert.match(index, /18 décembre 2026/);

for (const match of index.matchAll(/(?:href|src)="(\.\/[^"#]+)"/g)) {
  assert.ok(existsSync(new URL(match[1], dist)), `Fichier absent du build : ${match[1]}`);
}
assert.match(index, /<script[^>]+src="\.\/assets\//);
assert.match(index, /<link[^>]+href="\.\/assets\/[^"]+\.css"/);

const requiredAssets = [
  'images/logo-ln-ia.webp',
  'images/s25-hero.webp',
  'demo/01-capture-etat-initial.webp',
  'demo/02-mini-site-corrige/index.html',
  'demo/03-fiche-preuve-correction-bouton.html',
  'module-07/README.md',
  'module-07/programme-cadre.md',
  'module-07/01-SEANCES/S25/fiche-candidat.md',
  'module-07/01-SEANCES/S25/prompts-candidats.md',
  'module-07/01-SEANCES/S25/preuve-25.md',
  'module-07/01-SEANCES/S26/README.md',
  'module-07/01-SEANCES/S27/README.md',
  'module-07/01-SEANCES/S28/README.md',
];

for (const path of requiredAssets) {
  assert.ok(existsSync(new URL(path, dist)), `Ressource obligatoire absente : ${path}`);
}

const programme = readFileSync(new URL('module-07/programme-cadre.md', dist), 'utf8');
for (const day of [18, 21, 25, 28]) {
  assert.ok(programme.includes(`${day} décembre 2026`), `Date absente du programme-cadre : ${day} décembre 2026`);
}

console.log('Version générée vérifiée. Ressources, dates du module et chemins relatifs disponibles.');

const posterManifest = JSON.parse(readFileSync(new URL('images/module-07/sources.json', dist), 'utf8'));
assert.equal(posterManifest.affiches.length, 7, 'Sept affiches distinctes attendues');
assert.equal(new Set(posterManifest.affiches.map(poster => poster.id)).size, 7);
for (const poster of posterManifest.affiches) {
  assert.ok(existsSync(new URL(`images/module-07/${poster.id}.webp`, dist)), `Aperçu absent : ${poster.id}`);
  const original = readFileSync(new URL(`images/module-07/${poster.id}.png`, dist));
  assert.equal(createHash('sha256').update(original).digest('hex'), poster.sha256, `Original modifié : ${poster.id}`);
}
console.log('Affiches Module 07 vérifiées : sept aperçus et sept originaux intègres.');

const integrated = new URL('demonstration-reelle/', dist);
const sync = JSON.parse(readFileSync(new URL('synchronisation.json', integrated), 'utf8'));
assert.equal(sync.base, './');
assert.equal(sync.version, '1.1.0');
assert.match(sync.commit, /^[a-f0-9]{40,64}$/);
for (const file of sync.files) {
  assert.ok(!file.path.includes('..') && !file.path.startsWith('/'), 'Chemin intégré invalide');
  assert.equal(createHash('sha256').update(readFileSync(new URL(file.path, integrated))).digest('hex'), file.sha256, `Copie intégrée modifiée : ${file.path}`);
}
const embedded = readFileSync(new URL('index.html', integrated), 'utf8');
assert.match(embedded, /src="\.\/assets\//);
assert.ok(!embedded.includes('src="/demonstration-challenge-automne-s25/'));
const proofs = JSON.parse(readFileSync(new URL('preuves/manifeste.json', integrated), 'utf8')).preuves;
assert.equal(proofs.length, 10);
assert.equal(new Set(proofs.map(item => item.id)).size, 10);
for (const name of ['AGENTS.md','INSTRUCTIONS-PRODUCTION-S25.md','PROMPT-MAITRE-PRODUCTION-S25.md']) {
  const text = readFileSync(new URL('pilotage-demonstration/'+name,dist),'utf8');
  assert.ok(text.length > 1000 && text.includes('réel'), 'Document de pilotage incomplet : '+name);
}
console.log(`Démonstration intégrée vérifiée : ${sync.files.length} fichiers intègres, dix preuves et trois documents de pilotage.`);
