// Esquema de la entrevista semiestructurada (Apollin y Eberhart, 1999).
// Cada campo lleva el código de la guía (I, S, A, T, E, C) para cruzarlo con la matriz.
(function (root) {
  const SINO = ['Sí', 'No'];
  const QUIEN = ['Hombre', 'Mujer', 'Ambos'];
  const DESTINO_RESIDUO = ['Quema', 'Entierra', 'Bota', 'Recicla o devuelve'];

  const BLOQUES = [
    {
      id: 'b0', n: 'Bloque 0', titulo: 'Identificación',
      intro: 'Ubica la finca y registra el consentimiento.',
      campos: [
        { c: 'I1', k: 'codigo_finca', l: 'Código de la finca', t: 'text', req: true, ph: 'Ej.: PEN-001' },
        { c: 'I1', k: 'fecha', l: 'Fecha', t: 'date' },
        { c: 'I1', k: 'entrevistador', l: 'Entrevistador/a', t: 'text' },
        { c: 'I2', k: 'provincia', l: 'Provincia', t: 'text', half: true },
        { c: 'I2', k: 'canton', l: 'Cantón', t: 'text', half: true },
        { c: 'I2', k: 'parroquia', l: 'Parroquia', t: 'text', half: true },
        { c: 'I2', k: 'comunidad', l: 'Comunidad', t: 'text', half: true },
        { c: 'I3', k: 'ubicacion', l: 'Coordenadas y altitud', t: 'geo' },
        { c: 'I4', k: 'zona', l: 'Zona agroecológica (zonificación previa)', t: 'text' },
        { c: 'I5', k: 'entrevistado_nombre', l: 'Persona entrevistada', t: 'text' },
        { c: 'I5', k: 'entrevistado_sexo', l: 'Sexo', t: 'seg', o: ['Hombre', 'Mujer'], half: true },
        { c: 'I5', k: 'entrevistado_edad', l: 'Edad', t: 'num', u: 'años', half: true },
        { c: 'I5', k: 'entrevistado_rol', l: 'Rol en el hogar', t: 'seg', o: ['Jefe/a', 'Cónyuge', 'Hijo/a', 'Otro'] },
        { c: 'I6', k: 'consentimiento', l: 'Consentimiento informado', t: 'seg', o: SINO, req: true }
      ]
    },
    {
      id: 'b1', n: 'Bloque 1', titulo: 'Social',
      intro: 'Fuerza de trabajo de la familia, ingresos de fuera y quién decide.',
      campos: [
        { c: 'S1–S3', k: 'miembros', l: 'Miembros del hogar', t: 'repeat', add: 'Agregar miembro', f: [
          { k: 'parentesco', l: 'Parentesco', t: 'sel', o: ['Jefe/a', 'Cónyuge', 'Hijo/a', 'Padre/Madre', 'Otro'] },
          { k: 'sexo', l: 'Sexo', t: 'sel', o: ['Hombre', 'Mujer'] },
          { k: 'edad', l: 'Edad', t: 'num', u: 'años' },
          { k: 'educacion', l: 'Educación', t: 'sel', o: ['Ninguna', 'Primaria', 'Secundaria', 'Superior'] },
          { k: 'dias_finca', l: 'Días al año en la finca', t: 'num', u: 'días' }
        ] },
        { c: 'S4', k: 'externos', l: 'Trabajo fuera de la finca o migración', t: 'repeat', add: 'Agregar persona', f: [
          { k: 'persona', l: 'Persona', t: 'text' },
          { k: 'lugar', l: 'Lugar', t: 'text' },
          { k: 'actividad', l: 'Actividad', t: 'text' },
          { k: 'meses', l: 'Meses al año', t: 'num' },
          { k: 'ingreso_mensual', l: 'Ingreso mensual', t: 'num', u: 'USD' }
        ] },
        { c: 'S5', k: 'jornal_dias', l: 'Jornales contratados', t: 'num', u: 'días/año', half: true },
        { c: 'S5', k: 'jornal_precio', l: 'Precio del jornal', t: 'num', u: 'USD/día', half: true },
        { c: 'S5', k: 'jornal_labores', l: 'Labores para las que contrata', t: 'text' },
        { c: 'S6', k: 'transferencias', l: 'Bonos, pensiones o remesas', t: 'repeat', add: 'Agregar ingreso', f: [
          { k: 'tipo', l: 'Tipo', t: 'sel', o: ['Bono', 'Pensión', 'Remesa', 'Otro'] },
          { k: 'monto_mensual', l: 'Monto mensual', t: 'num', u: 'USD' }
        ] },
        { c: 'S7', k: 'servicios', l: 'Servicios con los que cuenta', t: 'multi', o: ['Agua de consumo', 'Luz eléctrica', 'Acceso a salud', 'Internet'] },
        { c: 'S8', k: 'decide_siembra', l: '¿Quién decide qué sembrar?', t: 'seg', o: QUIEN },
        { c: 'S8', k: 'decide_venta', l: '¿Quién decide qué vender?', t: 'seg', o: QUIEN },
        { c: 'S8', k: 'decide_dinero', l: '¿Quién decide cómo usar el dinero?', t: 'seg', o: QUIEN }
      ]
    },
    {
      id: 'b2', n: 'Bloque 2', titulo: 'Agrícola',
      intro: 'Parcelas, producción del último año y gastos en insumos.',
      campos: [
        { c: 'A1–A3', k: 'parcelas', l: 'Parcelas', t: 'repeat', add: 'Agregar parcela', f: [
          { k: 'nombre', l: 'Nombre o referencia', t: 'text' },
          { k: 'superficie_ha', l: 'Superficie', t: 'num', u: 'ha' },
          { k: 'tenencia', l: 'Tenencia', t: 'sel', o: ['Propia', 'Arrendada', 'Al partir', 'Comunal'] },
          { k: 'riego', l: 'Riego', t: 'sel', o: ['Riego', 'Secano'] },
          { k: 'pendiente', l: 'Pendiente', t: 'sel', o: ['Plana', 'Media', 'Fuerte'] },
          { k: 'distancia_min', l: 'Distancia a la casa', t: 'num', u: 'min' },
          { k: 'cultivos', l: 'Cultivos del último año', t: 'text' },
          { k: 'manejo', l: 'Manejo', t: 'sel', o: ['Monocultivo', 'Asociado', 'Rotación', 'Asociado y rotación'] },
          { k: 'conservacion', l: 'Obras de conservación', t: 'sel', o: SINO }
        ] },
        { c: 'A1', k: 'arriendo_usd', l: 'Pago anual por arriendo de tierra', t: 'num', u: 'USD/año' },
        { c: 'A4', k: 'itinerario', l: 'Itinerario técnico del cultivo principal: labores, meses y días de trabajo', t: 'area' },
        { c: 'A5, A7', k: 'produccion', l: 'Producción del último año (agrícola y pecuaria)', t: 'repeat', add: 'Agregar producto', f: [
          { k: 'producto', l: 'Producto', t: 'text' },
          { k: 'tipo', l: 'Tipo', t: 'sel', o: ['Agrícola', 'Pecuario'] },
          { k: 'unidad', l: 'Unidad', t: 'text', ph: 'kg, qq, litros' },
          { k: 'cantidad', l: 'Cantidad total', t: 'num' },
          { k: 'vendida', l: 'Vendida', t: 'num' },
          { k: 'consumida', l: 'Consumida', t: 'num' },
          { k: 'semilla', l: 'Guardada como semilla', t: 'num' },
          { k: 'precio', l: 'Precio por unidad', t: 'num', u: 'USD' }
        ] },
        { c: 'A6', k: 'animales', l: 'Animales', t: 'repeat', add: 'Agregar especie', f: [
          { k: 'especie', l: 'Especie', t: 'text' },
          { k: 'numero', l: 'Número', t: 'num' },
          { k: 'raza', l: 'Raza', t: 'text' },
          { k: 'alimentacion', l: 'Alimentación', t: 'text', ph: 'pasto, rastrojo, balanceado' }
        ] },
        { c: 'A8', k: 'gastos', l: 'Gastos del año en insumos', t: 'group', u: 'USD/año', f: [
          { k: 'semillas', l: 'Semillas' }, { k: 'abonos', l: 'Abonos' },
          { k: 'fertilizantes', l: 'Fertilizantes' }, { k: 'plaguicidas', l: 'Plaguicidas' },
          { k: 'balanceado', l: 'Balanceado' }, { k: 'veterinario', l: 'Veterinario' },
          { k: 'otros', l: 'Otros' }
        ] },
        { c: 'A9', k: 'mercado', l: '¿Dónde y a quién vende? ¿Por qué ahí?', t: 'area' },
        { c: 'A10', k: 'cambios', l: 'Cambios en cultivos o animales en los últimos 10 a 20 años y sus razones', t: 'area' }
      ]
    },
    {
      id: 'b3', n: 'Bloque 3', titulo: 'Tecnológico',
      intro: 'Capital, riego, insumos, asistencia técnica y crédito.',
      campos: [
        { c: 'T1', k: 'equipos', l: 'Herramientas, equipos e instalaciones', t: 'repeat', add: 'Agregar equipo', f: [
          { k: 'nombre', l: 'Equipo', t: 'text' },
          { k: 'cantidad', l: 'Cantidad', t: 'num' },
          { k: 'valor_unitario', l: 'Valor actual c/u', t: 'num', u: 'USD' },
          { k: 'vida_util', l: 'Años que durará', t: 'num', u: 'años' }
        ] },
        { c: 'T2', k: 'traccion', l: 'Preparación del suelo', t: 'seg', o: ['Manual', 'Yunta', 'Tractor propio', 'Tractor alquilado'] },
        { c: 'T3', k: 'riego_fuente', l: 'Fuente del agua de riego', t: 'text' },
        { c: 'T3', k: 'riego_sistema', l: 'Sistema de riego', t: 'seg', o: ['Ninguno', 'Gravedad', 'Aspersión', 'Goteo'] },
        { c: 'T3', k: 'riego_frecuencia', l: 'Turno cada', t: 'num', u: 'días', half: true },
        { c: 'T3', k: 'riego_horas', l: 'Duración del turno', t: 'num', u: 'horas', half: true },
        { c: 'T4', k: 'semilla_origen', l: 'Origen de la semilla', t: 'multi', o: ['Propia', 'Comprada', 'Certificada'] },
        { c: 'T4', k: 'variedades', l: 'Variedades que usa', t: 'text' },
        { c: 'T5', k: 'agroquimicos', l: 'Fertilizantes químicos y plaguicidas', t: 'repeat', add: 'Agregar producto', f: [
          { k: 'producto', l: 'Producto', t: 'text' },
          { k: 'tipo', l: 'Tipo', t: 'sel', o: ['Fertilizante', 'Plaguicida'] },
          { k: 'cantidad_anual', l: 'Cantidad al año', t: 'num', u: 'kg o L' },
          { k: 'frecuencia', l: 'Frecuencia', t: 'text' }
        ] },
        { c: 'T6', k: 'asistencia', l: 'Asistencia técnica en los últimos 2 años', t: 'seg', o: SINO },
        { c: 'T6', k: 'asistencia_detalle', l: '¿De quién y sobre qué?', t: 'text' },
        { c: 'T7', k: 'credito', l: '¿Tiene crédito para la finca?', t: 'seg', o: SINO },
        { c: 'T7', k: 'credito_fuente', l: 'Fuente', t: 'text', half: true },
        { c: 'T7', k: 'credito_monto', l: 'Monto', t: 'num', u: 'USD', half: true },
        { c: 'T7', k: 'credito_tasa', l: 'Tasa de interés', t: 'num', u: '% anual', half: true },
        { c: 'T7', k: 'credito_intereses', l: 'Intereses pagados en el año', t: 'num', u: 'USD', half: true },
        { c: 'T7', k: 'credito_uso', l: '¿En qué lo usó?', t: 'text' },
        { c: 'T7', k: 'impuestos_usd', l: 'Impuestos pagados por la finca', t: 'num', u: 'USD/año' },
        { c: 'T8', k: 'celular_uso', l: 'Usa el celular o internet para', t: 'multi', o: ['Precios', 'Clima', 'Técnicas', 'No usa'] }
      ]
    },
    {
      id: 'b4', n: 'Bloque 4', titulo: 'Ecológico',
      intro: 'Fertilidad, suelo, agua, energía, residuos y alimentación.',
      campos: [
        { c: 'E1', k: 'fertilidad', l: 'Prácticas para mantener la fertilidad', t: 'multi', o: ['Abono animal', 'Compost o abono verde', 'Rotación', 'Descanso', 'Pastoreo después de la cosecha', 'Fertilizante químico'] },
        { c: 'E2', k: 'erosion', l: 'Problemas de erosión o deslizamientos', t: 'seg', o: ['No', 'Leves', 'Fuertes'] },
        { c: 'E2', k: 'conservacion_practicas', l: 'Obras de conservación', t: 'multi', o: ['Terrazas', 'Zanjas', 'Barreras vivas', 'Curvas de nivel', 'Ninguna'] },
        { c: 'E3', k: 'rendimiento', l: 'Frente a hace 10 años, con el mismo trabajo cosecha', t: 'seg', o: ['Más', 'Igual', 'Menos'] },
        { c: 'E3', k: 'rendimiento_causa', l: '¿Por qué?', t: 'text' },
        { c: 'E4', k: 'agua_fuente', l: 'Fuente del agua de la casa y la finca', t: 'text' },
        { c: 'E4', k: 'agua_suficiencia', l: 'El agua alcanza', t: 'seg', o: ['Todo el año', 'Parte del año', 'Nunca'] },
        { c: 'E4', k: 'agua_conflictos', l: 'Conflictos por el agua', t: 'seg', o: SINO },
        { c: 'E5', k: 'energia', l: 'Energía que usa al mes', t: 'group', f: [
          { k: 'lena_kg', l: 'Leña', u: 'kg' }, { k: 'gas_cilindros', l: 'Gas', u: 'cilindros' },
          { k: 'electricidad_kwh', l: 'Electricidad', u: 'kWh' }, { k: 'gasolina_gal', l: 'Gasolina', u: 'gal' },
          { k: 'diesel_gal', l: 'Diésel', u: 'gal' }
        ] },
        { c: 'E6', k: 'residuo_envases', l: 'Envases de agroquímicos', t: 'seg', o: DESTINO_RESIDUO },
        { c: 'E6', k: 'residuo_plasticos', l: 'Plásticos', t: 'seg', o: DESTINO_RESIDUO },
        { c: 'E6', k: 'residuo_cosecha', l: 'Restos de cosecha', t: 'seg', o: ['Al suelo', 'A los animales', 'Quema', 'Bota'] },
        { c: 'E6', k: 'residuo_basura', l: 'Basura de la casa', t: 'seg', o: ['Recolector', 'Quema', 'Entierra', 'Bota'] },
        { c: 'E7', k: 'vegetacion_ha', l: 'Bosque, páramo o vegetación nativa', t: 'num', u: 'ha', half: true },
        { c: 'E7', k: 'quema', l: 'Quema para limpiar terrenos', t: 'seg', o: SINO, half: true },
        { c: 'E7', k: 'vegetacion_uso', l: 'Uso que le da', t: 'text' },
        { c: 'E8', k: 'clima', l: 'Cambios que ha notado', t: 'multi', o: ['Más heladas', 'Más sequía', 'Lluvias irregulares', 'Más lluvia', 'Ninguno'] },
        { c: 'E8', k: 'clima_adaptacion', l: '¿Qué ha cambiado en la finca por eso?', t: 'text' },
        { c: 'E9', k: 'alimentos_finca_pct', l: 'Parte de lo que come la familia que sale de la finca', t: 'range', u: '%', min: 0, max: 100, step: 5 },
        { c: 'E9', k: 'alimentos_comprados', l: 'Principales alimentos que compra', t: 'text' }
      ]
    },
    {
      id: 'b5', n: 'Bloque 5', titulo: 'Cultural',
      intro: 'Saberes, organización, reciprocidad y aspiraciones.',
      campos: [
        { c: 'C1', k: 'autoidentificacion', l: 'Autoidentificación de la familia', t: 'seg', o: ['Indígena', 'Mestiza', 'Montubia', 'Afro', 'Otra'] },
        { c: 'C1', k: 'idiomas', l: 'Idiomas que se hablan en casa', t: 'multi', o: ['Español', 'Kichwa', 'Otro'] },
        { c: 'C2', k: 'practicas', l: 'Prácticas tradicionales que mantiene', t: 'multi', o: ['Calendario lunar', 'Semillas nativas', 'Intercambio de semillas', 'Rituales de siembra o cosecha'] },
        { c: 'C2', k: 'variedades_nativas', l: 'Variedades nativas que conserva', t: 'num', u: 'número' },
        { c: 'C3', k: 'organizaciones', l: 'Organizaciones en que participa', t: 'multi', o: ['Comuna', 'Junta de agua', 'Asociación de productores', 'Cooperativa', 'Otra'] },
        { c: 'C3', k: 'cargo', l: '¿Tiene o tuvo algún cargo?', t: 'seg', o: SINO },
        { c: 'C4', k: 'reciprocidad', l: 'Formas de reciprocidad', t: 'multi', o: ['Minga', 'Cambiamanos', 'Prestamanos'] },
        { c: 'C4', k: 'reciprocidad_dias', l: 'Días al año', t: 'num', u: 'días' },
        { c: 'C5', k: 'fiestas', l: 'Producción destinada a fiestas, ofrendas o compromisos', t: 'area' },
        { c: 'C6', k: 'relevo', l: '¿Algún hijo o hija piensa seguir en la finca?', t: 'seg', o: ['Sí', 'No', 'No sabe'] },
        { c: 'C6', k: 'relevo_razones', l: '¿Por qué?', t: 'text' },
        { c: 'C7', k: 'problemas', l: 'Principales problemas de la finca', t: 'area' },
        { c: 'C7', k: 'prioridad', l: 'Si tuviera apoyo, ¿qué cambiaría primero?', t: 'area' }
      ]
    }
  ];

  // Texto de cada pregunta de la guía (una pantalla por código)
  const PREGUNTAS = {
    'I1': 'Datos de la entrevista', 'I2': '¿Dónde está la finca?', 'I3': 'Coordenadas y altitud de la finca',
    'I4': '¿En qué zona agroecológica está la finca?', 'I5': '¿Quién responde la entrevista?',
    'I6': '¿La familia da su consentimiento para la entrevista?',
    'S1–S3': '¿Quiénes viven y comen en este hogar?', 'S4': '¿Alguien trabaja fuera de la finca o migró?',
    'S5': '¿Contrata jornaleros?', 'S6': '¿Recibe bonos, pensiones o remesas?',
    'S7': '¿Con qué servicios cuenta el hogar?', 'S8': '¿Quién toma las decisiones?',
    'A1–A3': '¿Qué parcelas maneja y qué sembró en cada una?', 'A1': '¿Paga arriendo por alguna tierra?',
    'A4': '¿Cómo trabaja su cultivo principal?', 'A5, A7': '¿Cuánto produjo el último año y qué hizo con la producción?',
    'A6': '¿Qué animales tiene?', 'A8': '¿Cuánto gastó en insumos en el año?', 'A9': '¿Dónde y a quién vende?',
    'A10': '¿Qué ha cambiado en la finca en los últimos 10 a 20 años?',
    'T1': '¿Qué herramientas, equipos e instalaciones tiene?', 'T2': '¿Cómo prepara el suelo?', 'T3': '¿Cómo riega?',
    'T4': '¿Qué semilla usa?', 'T5': '¿Qué fertilizantes químicos y plaguicidas usa?',
    'T6': '¿Recibió asistencia técnica en los últimos dos años?', 'T7': '¿Tiene crédito para la finca?',
    'T8': '¿Usa el celular o internet para la finca?',
    'E1': '¿Cómo mantiene la fertilidad del suelo?', 'E2': '¿Tiene problemas de erosión? ¿Qué hace para evitarla?',
    'E3': 'Frente a hace 10 años, ¿cómo rinden sus cosechas?', 'E4': '¿De dónde viene el agua y alcanza todo el año?',
    'E5': '¿Cuánta energía usa al mes?', 'E6': '¿Qué hace con los residuos?',
    'E7': '¿Tiene bosque, páramo o vegetación nativa?', 'E8': '¿Ha notado cambios en el clima?',
    'E9': '¿Qué parte de lo que come la familia sale de la finca?',
    'C1': '¿Cómo se identifica la familia?', 'C2': '¿Qué prácticas de los mayores mantiene?',
    'C3': '¿En qué organizaciones participa?', 'C4': '¿Participa en mingas, cambiamanos o prestamanos?',
    'C5': '¿Qué parte de la producción destina a fiestas u ofrendas?', 'C6': '¿Algún hijo o hija seguirá en la finca?',
    'C7': '¿Cuáles son los principales problemas y qué cambiaría primero?'
  };

  const api = { BLOQUES, PREGUNTAS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ENTREVISTA = api;
})(this);
