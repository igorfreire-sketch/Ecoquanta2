// Rodar: npx tsx src/lib/adminMerge.check.ts
import assert from 'node:assert/strict';
import { mergeItemsByKey } from './adminMerge';
import { fetchFirebaseAppDataStrict } from './firebaseDb';

const k = (i: { nome: string; v: number }) => i.nome;
// uniao + local vence
const merged = mergeItemsByKey(
  [{ nome: 'A', v: 1 }, { nome: 'B', v: 1 }],
  [{ nome: 'B', v: 0 }, { nome: 'C', v: 0 }],
  k,
);
assert.deepEqual(merged.map((i: any) => `${i.nome}${i.v}`), ['A1', 'B1', 'C0']);
// apagado localmente continua apagado
assert.deepEqual(mergeItemsByKey(['A'], ['A', 'B', 'C'], (s) => s, new Set(['B'])), ['A', 'C']);
// remoto desconhecido (leitura falhou) aborta: lanca, nunca devolve null
await assert.rejects(fetchFirebaseAppDataStrict('admin'));
console.log('adminMerge.check OK');
