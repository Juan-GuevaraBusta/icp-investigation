#!/usr/bin/env node
/**
 * Exporta respuestas de DynamoDB (tabla SurveyResponse-*) a CSV.
 * Solo lectura. Perfil: davidarcer343, región us-east-2.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PROFILE = 'davidarcer343';
const REGION = 'us-east-2';
const incluirPruebas = process.argv.includes('--incluir-pruebas');

const aws = (args) =>
  execFileSync('aws', [...args, '--profile', PROFILE, '--region', REGION], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });

const list = JSON.parse(aws(['dynamodb', 'list-tables']));
// Producción por defecto: la tabla del sandbox se elige con --tabla=<nombre>.
const PROD_TABLE = 'SurveyResponse-6ord4lffxfhv3htaierdk2odte-NONE';
const tablaArg = process.argv.find((a) => a.startsWith('--tabla='))?.slice('--tabla='.length);
const wanted = tablaArg ?? PROD_TABLE;
const table = (list.TableNames ?? []).find((n) => n === wanted);
if (!table) {
  console.error('No se encontró ninguna tabla SurveyResponse-* en', REGION);
  process.exit(1);
}

const painCols = (i) => [
  `dolor${i}_code`,
  `dolor${i}_rank`,
  `dolor${i}_q1`,
  `dolor${i}_q1Other`,
  `dolor${i}_q2`,
  `dolor${i}_q2Other`,
  `dolor${i}_t1`,
  `dolor${i}_t1Other`,
  `dolor${i}_t2`,
  `dolor${i}_t3Range`,
  `dolor${i}_t3Destino`,
  `dolor${i}_t3DestinoOther`,
  `dolor${i}_t4`,
];

const headers = [
  'id',
  'createdAt',
  'contactName',
  'businessName',
  'cityCountry',
  'email',
  'phone',
  'b1',
  'b2',
  'b2Other',
  'b3',
  'b3Other',
  'b4',
  'b5',
  'b6',
  'b7',
  'b8',
  'b9',
  'b9Other',
  'b10',
  'b10Other',
  'noPains',
  'c1',
  'c1Other',
  'durationSec',
  'isTest',
  'userAgent',
  'locale',
  ...painCols(1),
  ...painCols(2),
  ...painCols(3),
];

const esc = (v) => {
  if (v === undefined || v === null) return '';
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const fromAttr = (a) => {
  if (!a) return undefined;
  if ('S' in a) return a.S;
  if ('N' in a) return a.N;
  if ('BOOL' in a) return a.BOOL;
  if ('L' in a) return a.L.map(fromAttr);
  if ('NULL' in a) return undefined;
  return undefined;
};

const rowFromItem = (item) => {
  const g = (k) => fromAttr(item[k]);
  const painsRaw = g('pains');
  let pains = [];
  try {
    pains = typeof painsRaw === 'string' ? JSON.parse(painsRaw) : [];
  } catch {
    pains = [];
  }

  const flat = {};
  for (let i = 1; i <= 3; i++) {
    const p = pains[i - 1];
    flat[`dolor${i}_code`] = p?.code;
    flat[`dolor${i}_rank`] = p?.rank;
    flat[`dolor${i}_q1`] = p?.q1;
    flat[`dolor${i}_q1Other`] = p?.q1Other;
    flat[`dolor${i}_q2`] = p?.q2;
    flat[`dolor${i}_q2Other`] = p?.q2Other;
    flat[`dolor${i}_t1`] = Array.isArray(p?.t1) ? p.t1.join(';') : p?.t1;
    flat[`dolor${i}_t1Other`] = p?.t1Other;
    flat[`dolor${i}_t2`] = p?.t2;
    flat[`dolor${i}_t3Range`] = p?.t3Range;
    flat[`dolor${i}_t3Destino`] = p?.t3Destino;
    flat[`dolor${i}_t3DestinoOther`] = p?.t3DestinoOther;
    flat[`dolor${i}_t4`] = p?.t4;
  }

  const b10 = g('b10');
  return {
    id: g('id'),
    createdAt: g('createdAt'),
    contactName: g('contactName'),
    businessName: g('businessName'),
    cityCountry: g('cityCountry'),
    email: g('email'),
    phone: g('phone'),
    b1: g('b1'),
    b2: g('b2'),
    b2Other: g('b2Other'),
    b3: g('b3'),
    b3Other: g('b3Other'),
    b4: g('b4'),
    b5: g('b5'),
    b6: g('b6'),
    b7: g('b7'),
    b8: g('b8'),
    b9: g('b9'),
    b9Other: g('b9Other'),
    b10: Array.isArray(b10) ? b10.join(';') : b10,
    b10Other: g('b10Other'),
    noPains: g('noPains'),
    c1: g('c1'),
    c1Other: g('c1Other'),
    durationSec: g('durationSec'),
    isTest: g('isTest'),
    userAgent: g('userAgent'),
    locale: g('locale'),
    ...flat,
  };
};

const rows = [];
let startKey;
do {
  const scanArgs = ['dynamodb', 'scan', '--table-name', table, '--output', 'json'];
  if (startKey) {
    scanArgs.push('--exclusive-start-key', JSON.stringify(startKey));
  }
  const page = JSON.parse(aws(scanArgs));
  for (const item of page.Items ?? []) {
    const row = rowFromItem(item);
    if (!incluirPruebas && row.isTest === true) continue;
    rows.push(row);
  }
  startKey = page.LastEvaluatedKey;
} while (startKey);

const ymd = new Date().toISOString().slice(0, 10).replace(/-/g, '');
const outDir = join(process.cwd(), 'exports');
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, `respuestas-${ymd}.csv`);

const lines = [headers.join(',')];
for (const row of rows) {
  lines.push(headers.map((h) => esc(row[h])).join(','));
}
writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');

console.log(`Tabla: ${table}`);
console.log(`Filas exportadas: ${rows.length}`);
console.log(`Archivo: ${outPath}`);