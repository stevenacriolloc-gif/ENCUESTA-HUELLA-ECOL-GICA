// Cálculo de indicadores por finca (Apollin y Eberhart, 1999; matriz de operacionalización).
const SBU = Number(process.env.SBU || 482);                                   // salario básico unificado 2026, USD/mes
const UMBRAL_REPOSICION = Number(process.env.UMBRAL_REPOSICION || SBU * 12);  // USD por UTH al año
const UMBRAL_SOBREVIVENCIA = process.env.UMBRAL_SOBREVIVENCIA ? Number(process.env.UMBRAL_SOBREVIVENCIA) : null;
const DIAS_LABORABLES = Number(process.env.DIAS_LABORABLES || 240);           // base para descontar días fuera (p. 146)
const JORNALES_UTH = Number(process.env.JORNALES_UTH || 220);                 // jornales por UTH para verificar coherencia (p. 145)
const EDAD_ANCIANO = Number(process.env.EDAD_ANCIANO || 65);                  // supuesto del estudio
const KG_CILINDRO = 15;
const UBA = { 'Menos de 1 año': 0.5, '1 a 2 años': 0.7, 'Más de 2 años': 1 }; // norma bovina (p. 173)

const n = (v) => {
  const x = Number(String(v ?? '').replace(',', '.'));
  return Number.isFinite(x) ? x : 0;
};
const arr = (v) => (Array.isArray(v) ? v : []);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const suma = (lista, f) => arr(lista).reduce((s, x) => s + f(x || {}), 0);
const div = (a, b) => (b ? a / b : null);
const pct = (a, b) => (b ? (a / b) * 100 : null);
const r = (v, d = 2) => (v === null || v === undefined || !Number.isFinite(v) ? null : Math.round(v * 10 ** d) / 10 ** d);

// Norma de UTH por edad (Apollin y Eberhart, 1999, p. 144)
function uthMiembro(m) {
  const vacio = m.edad === undefined || m.edad === '';
  const edad = n(m.edad);
  let u;
  if (vacio) u = 1;
  else if (edad >= EDAD_ANCIANO) u = 0.2;
  else if (edad > 16) u = 1;
  else if (edad >= 12) u = m.estudia === 'Sí' ? 0.4 : 0.8;
  else u = 0.1;
  return u * Math.max(0, 1 - n(m.dias_fuera) / DIAS_LABORABLES);
}

function estado(valor) {
  if (valor === null) return null;
  if (UMBRAL_SOBREVIVENCIA !== null && valor < UMBRAL_SOBREVIVENCIA) return 'Bajo sobrevivencia';
  return valor >= UMBRAL_REPOSICION ? 'Sobre reposición' : 'Bajo reposición';
}

function calcular(d = {}) {
  const miembros = arr(d.miembros);
  const personas = miembros.length || null;

  // ---- Trabajo ----
  const uth = miembros.length ? suma(miembros, uthMiembro) : null;
  const labores = arr(d.labores);
  const jornalesLabores = suma(labores, (l) => n(l.jornales));
  const jornalesFamilia = suma(labores, (l) => (l.quien === 'Peones' ? 0 : n(l.jornales)));
  const jornalesMujeres = suma(labores, (l) => (l.quien === 'Mujeres' ? n(l.jornales) : l.quien === 'Hombres y mujeres' ? n(l.jornales) / 2 : 0));

  // ---- Tierra ----
  const parcelas = arr(d.parcelas);
  const sup = suma(parcelas, (p) => n(p.superficie_ha));
  const supRiego = suma(parcelas, (p) => (p.riego === 'Riego' ? n(p.superficie_ha) : 0));
  const supCons = suma(parcelas, (p) => (p.conservacion === 'Sí' ? n(p.superficie_ha) : 0));
  const porModo = {};
  parcelas.forEach((p) => { if (p.fertilidad_modo) porModo[p.fertilidad_modo] = (porModo[p.fertilidad_modo] || 0) + (n(p.superficie_ha) || 0.0001); });
  const modo = Object.entries(porModo).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  // ---- Producto Bruto ----
  const prod = arr(d.produccion);
  const pbProductos = suma(prod, (x) => n(x.cantidad) * n(x.precio));
  const autoconsumoFamilia = suma(prod, (x) => n(x.consumida) * n(x.precio));
  const intraconsumo = suma(prod, (x) => (n(x.semilla) + n(x.animales)) * n(x.precio));   // semilla propia y grano para animales (p. 136)
  const rentaEspecie = suma(prod, (x) => n(x.al_partir) * n(x.precio));                   // cosecha entregada al dueño

  // Variación del inventario (pp. 133–134 y 170): valor de hoy − valor de hace un año (a precios de hoy) + ventas y consumo
  const hato = arr(d.hato);
  const valorHoy = suma(hato, (a) => n(a.numero_hoy) * n(a.valor_hoy));
  const valorAntes = suma(hato, (a) => n(a.numero_antes) * n(a.valor_antes));
  const mov = arr(d.movimientos);
  const ventasConsumo = suma(mov, (m) => (m.tipo === 'Venta' || m.tipo === 'Consumo' ? n(m.valor_total) : 0));
  const comprasAnimales = suma(mov, (m) => (m.tipo === 'Compra' ? n(m.valor_total) : 0));
  const pbHato = valorHoy - valorAntes + ventasConsumo;
  const pb = pbProductos + pbHato;

  // ---- Consumo intermedio, depreciación, transferencias ----
  const g = obj(d.gastos);
  const insumos = ['semillas', 'abonos', 'fertilizantes', 'plaguicidas', 'balanceado', 'sal_minerales', 'veterinario', 'otros'].reduce((s, k) => s + n(g[k]), 0);
  const ci = insumos + comprasAnimales + intraconsumo;
  const dep = suma(d.equipos, (e) => (n(e.vida_util) ? ((n(e.cantidad) || 1) * n(e.valor_unitario)) / n(e.vida_util) : 0));
  const vab = pb - ci;
  const van = vab - dep;
  const st = Object.values(obj(d.servicios_terceros)).reduce((s, v) => s + n(v), 0);
  const rt = n(d.arriendo_usd) + n(d.arriendo_pastos_usd) + rentaEspecie;
  const imp = n(d.impuesto_predial_usd);
  const int = n(d.credito_intereses);
  const j = n(d.jornal_dias) * n(d.jornal_precio);
  const ia = van - j - rt - imp - int - st;

  // ---- Ingreso total ----
  const externo = suma(d.externos, (e) => {
    const neto = e.aporte_mensual !== undefined && e.aporte_mensual !== '' ? n(e.aporte_mensual) : n(e.ingreso_mensual) - n(e.gasto_mensual);
    return n(e.meses) * neto;
  });
  const transf = suma(d.transferencias, (t) => n(t.monto_mensual) * 12);
  const it = ia + externo + transf;
  const iaUth = div(ia, uth);
  const itUth = div(it, uth);

  // ---- Crianza: carga animal y capacidad receptiva (pp. 173–174) ----
  const uba = suma(hato, (a) => (UBA[a.edad_bovino] || 0) * n(a.numero_hoy));
  const pot = obj(d.potrero);
  const capacidad = n(pot.ha) ? (n(pot.animales) * n(pot.dias) * n(pot.cortes)) / 365 / n(pot.ha) : null;

  // ---- Huella del hogar (unidades físicas) ----
  const e = obj(d.energia);
  const tr = obj(d.transporte);
  const res = obj(d.residuos);
  const con = obj(d.construido);
  const alim = obj(d.alimentos);
  const kgAlim = Object.values(alim).reduce((s, x) => s + n(obj(x).kg_semana), 0);
  const kgFinca = Object.values(alim).reduce((s, x) => s + (n(obj(x).kg_semana) * n(obj(x).pct_finca)) / 100, 0);
  const aguaAnual = d.agua_m3_mes !== undefined && d.agua_m3_mes !== '' ? n(d.agua_m3_mes) * 12 : (n(d.agua_litros_dia) * 365) / 1000;
  const alimentosGrupo = {};
  for (const [k, x] of Object.entries(alim)) alimentosGrupo[k] = r(div(n(obj(x).kg_semana) * 52, personas), 1);

  const mujeres = ['decide_siembra', 'decide_venta', 'decide_dinero'].filter((k) => d[k] === 'Mujer' || d[k] === 'Ambos').length;

  return {
    // Social
    miembros: miembros.length,
    uth: r(uth),
    uth_por_jornales: r(div(jornalesFamilia, JORNALES_UTH)),
    dependencia: r(div(miembros.length, uth)),
    ingreso_externo_neto: r(externo),
    transferencias: r(transf),
    pluriactividad_pct: r(pct(externo + transf, externo + transf + Math.max(ia, 0)), 1),
    jornales_mujeres_pct: r(pct(jornalesMujeres, jornalesLabores), 1),
    decisiones_mujer: mujeres,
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
    jornales_por_ha: r(div(jornalesLabores, sup), 1),
    renta_tierra: r(rt),
    servicios_terceros: r(st),
    ingreso_agropecuario: r(ia),
    ingreso_por_uth: r(iaUth),
    ingreso_total: r(it),
    ingreso_total_por_uth: r(itUth),
    umbral_reposicion: UMBRAL_REPOSICION,
    estado_reproduccion: estado(iaUth),
    estado_reproduccion_total: estado(itUth),
    autoconsumo_pct: r(pct(autoconsumoFamilia, pbProductos), 1),
    uba: r(uba),
    carga_uba_ha: r(div(uba, n(d.pastos_ha))),
    capacidad_uba_ha: r(capacidad),
    trayectoria: d.trayectoria || null,
    meses_sin_forraje: arr(d.meses_sin_forraje).length,
    // Tecnológico
    intensidad_capital: r(div(vab - van, vab), 3),
    riego_pct: r(pct(supRiego, sup), 1),
    agroquimicos_por_ha: r(div(suma(d.agroquimicos, (a) => n(a.cantidad_anual)), sup)),
    asistencia: d.asistencia || null,
    credito: d.credito || null,
    // Ecológico
    fertilidad_tipo: modo,
    descanso_reduccion_anos: d.anos_descanso_antes === undefined || d.anos_descanso_antes === '' ? null : r(n(d.anos_descanso_antes) - n(d.anos_descanso), 1),
    conservacion_pct: r(pct(supCons, sup), 1),
    lena_kg_persona_mes: r(div(n(e.lena_cargas) * n(e.lena_kg_carga), personas)),
    glp_kg_persona_mes: r(div(n(e.gas_cilindros) * KG_CILINDRO, personas)),
    electricidad_kwh_persona_mes: r(div(n(e.electricidad_kwh), personas)),
    combustible_finca_gal_mes: r(n(e.gasolina_gal) + n(e.diesel_gal)),
    transporte_usd_persona_semana: r(div(n(tr.pasajes_usd), personas)),
    transporte_gal_semana: r(n(tr.combustible_gal)),
    residuos_kg_persona_anio: r(div((n(res.organicos_kg_semana) + n(res.inorganicos_kg_semana)) * 52, personas), 1),
    envases_agroquimicos_anio: n(res.envases_anio),
    construido_m2_persona: r(div(n(con.casa) + n(con.corrales) + n(con.galpones) + n(con.caminos), personas), 1),
    agua_m3_persona_anio: r(div(aguaAnual, personas), 1),
    alimentos_kg_persona_anio: r(div(kgAlim * 52, personas), 1),
    alimentos_finca_pct: r(pct(kgFinca, kgAlim), 1),
    alimentos_por_grupo: alimentosGrupo,
    // Cultural
    practicas_tradicionales: arr(d.practicas).length,
    variedades_nativas: n(d.variedades_nativas),
    organizaciones: arr(d.organizaciones).length,
    cargo: d.cargo || null,
    relevo: d.relevo || null
  };
}

module.exports = { calcular, SBU, UMBRAL_REPOSICION, UMBRAL_SOBREVIVENCIA, DIAS_LABORABLES, JORNALES_UTH };
