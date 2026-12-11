// Cálculo de indicadores por finca a partir del cuestionario v4 (códigos I, S, A, T, E, C).
// Método: Apollin y Eberhart (1999). Los valores en especie se valoran al precio de venta declarado.
const SBU = Number(process.env.SBU || 482);                                   // salario básico unificado 2026, USD/mes
const UMBRAL_REPOSICION = Number(process.env.UMBRAL_REPOSICION || SBU * 12);  // USD por UTH al año
const UMBRAL_SOBREVIVENCIA = process.env.UMBRAL_SOBREVIVENCIA ? Number(process.env.UMBRAL_SOBREVIVENCIA) : null;
const DIAS_LABORABLES = Number(process.env.DIAS_LABORABLES || 240);           // base para descontar días fuera (p. 146)
const JORNALES_UTH = Number(process.env.JORNALES_UTH || 220);                 // jornales por UTH (p. 145)
const EDAD_ANCIANO = Number(process.env.EDAD_ANCIANO || 65);                  // supuesto del estudio
const KG_CILINDRO = 15;
// UBA por categoría de A6.0 (norma bovina, p. 173); el resto de especies no entra en la carga de pastos
const UBA = { 1: 1, 2: 1, 3: 0.7, 4: 0.5, 5: 1 };
const FERTILIDAD = { 1: 'Descanso largo', 2: 'Transferencia animal', 3: 'Rotación pastos-cultivos', 4: 'Aportes químicos', 5: 'Compost o agroforestal' };

const n = (v) => {
  const x = Number(String(v ?? '').replace(',', '.'));
  return Number.isFinite(x) ? x : 0;
};
const hay = (v) => v !== undefined && v !== null && v !== '';
const arr = (v) => (Array.isArray(v) ? v : []);
const suma = (lista, f) => arr(lista).reduce((s, x, i) => s + f(x || {}, i), 0);
const div = (a, b) => (b ? a / b : null);
const pct = (a, b) => (b ? (a / b) * 100 : null);
const r = (v, d = 2) => (v === null || v === undefined || !Number.isFinite(v) ? null : Math.round(v * 10 ** d) / 10 ** d);
const si = (v) => v === '1';

// Norma de UTH por edad (p. 144), descontando los días fuera del hogar (S2.4)
function uthMiembro(m, t) {
  const edad = n(m['S1.3']);
  let u;
  if (!hay(m['S1.3'])) u = 1;
  else if (edad >= EDAD_ANCIANO) u = 0.2;
  else if (edad > 16) u = 1;
  else if (edad >= 12) u = si(m['S1.4']) ? 0.4 : 0.8;
  else if (edad >= 5) u = 0.1;
  else u = 0;
  return u * Math.max(0, 1 - n(t['S2.4']) / DIAS_LABORABLES);
}

function estado(valor) {
  if (valor === null) return null;
  if (UMBRAL_SOBREVIVENCIA !== null && valor < UMBRAL_SOBREVIVENCIA) return 'Bajo sobrevivencia';
  return valor >= UMBRAL_REPOSICION ? 'Sobre reposición' : 'Bajo reposición';
}

function relevo(d) {
  if (d['C4.2_esp'] === '98' || d['C4.1_esp'] === '98') return 'No sabe';
  if (!hay(d['C4.1']) || n(d['C4.1']) === 0) return null;
  if (!hay(d['C4.2'])) return null;
  return n(d['C4.2']) > 0 ? 'Sí' : 'No';
}

function calcular(d = {}) {
  const S1 = arr(d.S1), S2 = arr(d.S2);
  const personas = S1.length || null;

  // ---- Trabajo (S1, S2, S4, A4) ----
  const uth = S1.length ? suma(S1, (m, i) => uthMiembro(m, S2[i] || {})) : null;
  const A4 = arr(d.A4);
  const jHombres = suma(A4, (l) => n(l['A4.4']));
  const jMujeres = suma(A4, (l) => n(l['A4.5']));
  const jContratados = suma(A4, (l) => n(l['A4.6']));
  const jMinga = suma(A4, (l) => n(l['A4.7']));
  const jTotal = jHombres + jMujeres + jContratados + jMinga;

  // ---- Tierra (A1, A2, E1, E2) ----
  const A2 = arr(d.A2);
  const sup = suma(A2, (p) => n(p['A2.2']));
  const supRiego = suma(A2, (p) => (si(p['A2.4']) ? n(p['A2.2']) : 0));
  const supPastos = suma(A2, (p) => (p['A2.3'] === '4' || p['A2.3'] === '5' ? n(p['A2.2']) : 0));
  const E1 = arr(d.E1);
  const porModo = {};
  A2.forEach((p, i) => { const m = (E1[i] || {})['E1.1']; if (FERTILIDAD[m]) porModo[m] = (porModo[m] || 0) + (n(p['A2.2']) || 0.0001); });
  const modo = Object.entries(porModo).sort((a, b) => b[1] - a[1])[0]?.[0];
  const descansoHoy = E1.filter((x) => hay(x['E1.3']));
  const descansoAntes = E1.filter((x) => hay(x['E1.4']));
  const supCons = arr(d['E2.2']).includes('6') ? 0 : n(d['E2.3']);

  // ---- Producto bruto (A5, A6, A8) ----
  const A5 = arr(d.A5);
  const precio = (x) => n(x['A5.4']);
  const pbCultivos = suma(A5, (x) => n(x['A5.2']) * precio(x));
  const autoconsumo = suma(A5, (x) => n(x['A5.5']) * precio(x));
  const intraconsumo = suma(A5, (x) => (n(x['A5.6']) + n(x['A5.7'])) * precio(x));   // semilla propia y alimento animal (p. 136)
  const rentaEspecie = suma(A5, (x) => n(x['A5.8_rt']) * precio(x));
  const jornalEspecie = suma(A5, (x) => n(x['A5.8_j']) * precio(x));

  const A8 = arr(d.A8);
  const pbDerivados = suma(A8, (x) => n(x['A8.2']) * n(x['A8.3_p']));
  const autoDerivados = suma(A8, (x) => n(x['A8.4']) * n(x['A8.3_p']));

  // Variación de inventario (pp. 133–134 y 170), a precios de hoy
  const A6 = arr(d.A6);
  const valorHoy = suma(A6, (a) => n(a['A6.1']) * n(a['A6.2']));
  const valorAntes = suma(A6, (a) => n(a['A6.3']) * n(a['A6.2']));
  const ventas = suma(A6, (a) => n(a['A6.6_usd']));
  const consumoAnimales = suma(A6, (a) => n(a['A6.7']) * n(a['A6.2']));
  const comprasAnimales = suma(A6, (a) => n(a['A6.5_usd']));
  const pbHato = valorHoy - valorAntes + ventas + consumoAnimales;
  const pb = pbCultivos + pbDerivados + pbHato;

  // ---- Consumo intermedio, depreciación y transferencias (A10, T1, T7, S4, A1, T9) ----
  const insumos = ['A10.1', 'A10.2_usd', 'A10.3_usd', 'A10.4', 'A10.5_usd', 'A10.6', 'A10.9', 'A10.10'].reduce((s, k) => s + n(d[k]), 0);
  const T7 = arr(d.T7);
  const agroquimicos = suma(T7, (x) => n(x['T7.1']) * n(x['T7.2']));
  const ci = insumos + agroquimicos + comprasAnimales + intraconsumo;
  const dep = suma(d.T1, (e) => (n(e['T1.4']) ? ((n(e['T1.2']) || 1) * n(e['T1.3'])) / n(e['T1.4']) : 0));
  const vab = pb - ci;
  const van = vab - dep;
  const st = n(d['A10.7_usd']) + n(d['A10.8_usd']);
  const j = suma(d.S4, (x) => n(x['S4.4']) * n(x['S4.5'])) + jornalEspecie;
  const rt = n(d['A1.3_usd']) + rentaEspecie;
  const imp = n(d['A1.6']);
  const int = suma(d.T9, (x) => n(x['T9.4']));
  const ia = van - j - rt - imp - int - st;

  // ---- Ingreso total (S3, S5) ----
  const externo = suma(d.S3, (e) => (hay(e['S3.7']) ? n(e['S3.7']) : arr(e['S3.4']).length * (n(e['S3.5']) - n(e['S3.6']))));
  const transf = suma(d.S5, (t) => n(t['S5.2']) * (hay(t['S5.3']) ? n(t['S5.3']) : 12));
  const it = ia + externo + transf;
  const iaUth = div(ia, uth);
  const itUth = div(it, uth);

  // ---- Crianza: carga y capacidad receptiva (pp. 173–174) ----
  const uba = suma(A6, (a) => (UBA[a['A6.0']] || 0) * n(a['A6.1']));
  const capacidad = n(d['A9.3']) ? (n(d['A9.5']) * n(d['A9.6']) * n(d['A9.4'])) / 365 / n(d['A9.3']) : null;

  // ---- Huella del hogar (E4 a E9) ----
  const aguaAnual = hay(d['E4.1']) ? n(d['E4.1']) * 12 : (n(d['E4.2']) * n(d['E4.2_l']) * 365) / 1000;
  const E9 = arr(d.E9);
  const fraccion = { 1: 0, 2: 0.25, 3: 0.5, 4: 0.75, 5: 1 };
  const kgSemana = suma(E9, (x) => n(x['E9.1_eq']));
  const kgFinca = suma(E9, (x) => n(x['E9.1_eq']) * (fraccion[x['E9.2']] || 0));

  const mujerDecide = ['S7.1', 'S7.2', 'S7.3'].filter((k) => d[k] === '2' || d[k] === '3').length;
  const C3 = arr(d.C3);

  return {
    // Social
    miembros: S1.length,
    uth: r(uth),
    uth_por_jornales: r(div(jHombres + jMujeres, JORNALES_UTH)),
    dependencia: r(div(S1.length, uth)),
    ingreso_externo_neto: r(externo),
    transferencias: r(transf),
    pluriactividad_pct: r(pct(externo + transf, externo + transf + Math.max(ia, 0)), 1),
    jornales_mujeres_pct: r(pct(jMujeres, jTotal), 1),
    decisiones_mujer: mujerDecide,
    // Agrícola
    superficie_ha: r(sup),
    ha_por_uth: r(div(sup, uth)),
    producto_bruto: r(pb),
    pb_hato: r(pbHato),
    consumo_intermedio: r(ci),
    depreciacion: r(dep),
    vab: r(vab),
    van: r(van),
    van_por_ha: r(div(van, sup)),
    jornales_por_ha: r(div(jTotal, sup), 1),
    renta_tierra: r(rt),
    servicios_terceros: r(st),
    ingreso_agropecuario: r(ia),
    ingreso_por_uth: r(iaUth),
    ingreso_total: r(it),
    ingreso_total_por_uth: r(itUth),
    umbral_reposicion: UMBRAL_REPOSICION,
    estado_reproduccion: estado(iaUth),
    estado_reproduccion_total: estado(itUth),
    autoconsumo_pct: r(pct(autoconsumo + autoDerivados, pbCultivos + pbDerivados), 1),
    uba: r(uba),
    carga_uba_ha: r(div(uba, supPastos)),
    capacidad_uba_ha: r(capacidad),
    meses_sin_forraje: arr(d['A9.1']).length,
    // Tecnológico
    intensidad_capital: r(div(vab - van, vab), 3),
    riego_pct: r(pct(supRiego, sup), 1),
    agroquimicos_usd_por_ha: r(div(agroquimicos, sup)),
    asistencia: d['T8.1'] === '1' ? 'Sí' : d['T8.1'] === '2' ? 'No' : null,
    credito: d['T9.1'] === '1' ? 'Sí' : d['T9.1'] === '2' ? 'No' : null,
    // Ecológico
    fertilidad_tipo: modo ? FERTILIDAD[modo] : null,
    descanso_reduccion_anos: descansoHoy.length && descansoAntes.length
      ? r(suma(descansoAntes, (x) => n(x['E1.4'])) / descansoAntes.length - suma(descansoHoy, (x) => n(x['E1.3'])) / descansoHoy.length, 1)
      : null,
    conservacion_pct: r(pct(Math.min(supCons, sup), sup), 1),
    lena_kg_persona_mes: r(div(n(d['E5.3']) * n(d['E5.3_kg']), personas)),
    glp_kg_persona_mes: r(div(n(d['E5.1']) * KG_CILINDRO, personas)),
    electricidad_kwh_persona_mes: r(div(n(d['E5.2']), personas)),
    combustible_finca_l_anio: r(n(d['A10.5_l'])),
    transporte_usd_persona_semana: r(div(n(d['E5.4']), personas)),
    transporte_l_semana: r(n(d['E5.5'])),
    residuos_kg_persona_anio: r(div((n(d['E6.1']) + n(d['E6.2'])) * 52, personas), 1),
    envases_agroquimicos_anio: n(d['E6.4']),
    vegetacion_nativa_ha: r(n(d['E7.1'])),
    construido_m2_persona: r(div(n(d['E7.3']), personas), 1),
    agua_m3_persona_anio: r(div(aguaAnual, personas), 1),
    alimentos_kg_persona_anio: r(div(kgSemana * 52, personas), 1),
    alimentos_finca_pct: r(pct(kgFinca, kgSemana), 1),
    // Cultural
    practicas_tradicionales: ['C2.1', 'C2.2', 'C2.3', 'C2.4', 'C2.5', 'C2.6'].filter((k) => si(d[k])).length,
    organizaciones: C3.filter((x) => si(x['C3.1'])).length,
    cargo: C3.some((x) => si(x['C3.2'])) ? 'Sí' : C3.length ? 'No' : null,
    relevo: relevo(d)
  };
}

module.exports = { calcular, SBU, UMBRAL_REPOSICION, UMBRAL_SOBREVIVENCIA, DIAS_LABORABLES, JORNALES_UTH };
