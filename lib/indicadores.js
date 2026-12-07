// Cálculo de indicadores por finca (Apollin y Eberhart, 1999; matriz de operacionalización).
const NORMA_UTH = Number(process.env.NORMA_UTH || 300);          // jornadas al año que equivalen a 1 UTH
const SBU = Number(process.env.SBU || 482);                       // salario básico unificado 2026, USD/mes
const UMBRAL_REPOSICION = Number(process.env.UMBRAL_REPOSICION || SBU * 12); // USD por UTH al año
const UMBRAL_SOBREVIVENCIA = process.env.UMBRAL_SOBREVIVENCIA ? Number(process.env.UMBRAL_SOBREVIVENCIA) : null;

const n = (v) => {
  const x = Number(String(v ?? '').replace(',', '.'));
  return Number.isFinite(x) ? x : 0;
};
const arr = (v) => (Array.isArray(v) ? v : []);
const suma = (lista, f) => arr(lista).reduce((s, x) => s + f(x || {}), 0);
const div = (a, b) => (b ? a / b : null);
const pct = (a, b) => (b ? (a / b) * 100 : null);
const r = (v, d = 2) => (v === null || !Number.isFinite(v) ? null : Math.round(v * 10 ** d) / 10 ** d);

function tipoFertilidad(p) {
  const s = new Set(arr(p));
  const org = ['Abono animal', 'Compost o abono verde', 'Rotación', 'Descanso', 'Pastoreo después de la cosecha'].some((x) => s.has(x));
  const qui = s.has('Fertilizante químico');
  if (org && qui) return 'Mixto';
  if (org) return 'Orgánico';
  if (qui) return 'Químico';
  return 'Sin reposición';
}

function calcular(d = {}) {
  // Social
  const miembros = arr(d.miembros);
  const dias = suma(miembros, (m) => n(m.dias_finca));
  const uth = div(dias, NORMA_UTH);
  const ingresoExterno = suma(d.externos, (e) => n(e.meses) * n(e.ingreso_mensual)) +
    suma(d.transferencias, (t) => n(t.monto_mensual) * 12);
  const mujeres = ['decide_siembra', 'decide_venta', 'decide_dinero']
    .filter((k) => d[k] === 'Mujer' || d[k] === 'Ambos').length;

  // Agrícola
  const parcelas = arr(d.parcelas);
  const sup = suma(parcelas, (p) => n(p.superficie_ha));
  const supRiego = suma(parcelas, (p) => (p.riego === 'Riego' ? n(p.superficie_ha) : 0));
  const supCons = suma(parcelas, (p) => (p.conservacion === 'Sí' ? n(p.superficie_ha) : 0));
  const pb = suma(d.produccion, (x) => n(x.cantidad) * n(x.precio));
  const autoconsumoValor = suma(d.produccion, (x) => (n(x.consumida) + n(x.semilla)) * n(x.precio));
  const g = d.gastos || {};
  const ci = ['semillas', 'abonos', 'fertilizantes', 'plaguicidas', 'balanceado', 'veterinario', 'otros']
    .reduce((s, k) => s + n(g[k]), 0);

  // Tecnológico
  const dep = suma(d.equipos, (e) => (n(e.vida_util) ? (n(e.cantidad || 1) * n(e.valor_unitario)) / n(e.vida_util) : 0));
  const vab = pb - ci;
  const van = vab - dep;
  const jornales = n(d.jornal_dias) * n(d.jornal_precio);
  const ia = van - jornales - n(d.arriendo_usd) - n(d.impuestos_usd) - n(d.credito_intereses);
  const iaUth = div(ia, uth);
  const agroq = suma(d.agroquimicos, (a) => n(a.cantidad_anual));

  let estado = null;
  if (iaUth !== null) {
    if (UMBRAL_SOBREVIVENCIA !== null && iaUth < UMBRAL_SOBREVIVENCIA) estado = 'Bajo sobrevivencia';
    else estado = iaUth >= UMBRAL_REPOSICION ? 'Sobre reposición' : 'Bajo reposición';
  }

  // Ecológico
  const e = d.energia || {};
  const personas = miembros.length || null;

  return {
    // Social
    miembros: miembros.length,
    uth: r(uth),
    dependencia: r(div(miembros.length, uth)),
    ingreso_externo: r(ingresoExterno),
    pluriactividad_pct: r(pct(ingresoExterno, ingresoExterno + Math.max(ia, 0)), 1),
    decisiones_mujer: mujeres,
    // Agrícola
    superficie_ha: r(sup),
    ha_por_uth: r(div(sup, uth)),
    producto_bruto: r(pb),
    consumo_intermedio: r(ci),
    depreciacion: r(dep),
    vab: r(vab),
    van: r(van),
    van_por_ha: r(div(van, sup)),
    ingreso_agropecuario: r(ia),
    ingreso_por_uth: r(iaUth),
    umbral_reposicion: UMBRAL_REPOSICION,
    estado_reproduccion: estado,
    autoconsumo_pct: r(pct(autoconsumoValor, pb), 1),
    // Tecnológico
    intensidad_capital: r(div(vab - van, vab), 3),
    riego_pct: r(pct(supRiego, sup), 1),
    agroquimicos_por_ha: r(div(agroq, sup)),
    asistencia: d.asistencia || null,
    credito: d.credito || null,
    // Ecológico
    fertilidad_tipo: tipoFertilidad(d.fertilidad),
    conservacion_pct: r(pct(supCons, sup), 1),
    lena_kg_persona_mes: r(div(n(e.lena_kg), personas)),
    gas_cilindros_persona_mes: r(div(n(e.gas_cilindros), personas), 3),
    electricidad_kwh_persona_mes: r(div(n(e.electricidad_kwh), personas)),
    alimentos_finca_pct: d.alimentos_finca_pct === undefined || d.alimentos_finca_pct === '' ? null : n(d.alimentos_finca_pct),
    // Cultural
    practicas_tradicionales: arr(d.practicas).length,
    variedades_nativas: n(d.variedades_nativas),
    organizaciones: arr(d.organizaciones).length,
    cargo: d.cargo || null,
    relevo: d.relevo || null
  };
}

module.exports = { calcular, NORMA_UTH, SBU, UMBRAL_REPOSICION, UMBRAL_SOBREVIVENCIA };
