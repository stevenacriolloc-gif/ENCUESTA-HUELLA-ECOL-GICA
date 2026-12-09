// Esquema de la entrevista semiestructurada (Apollin y Eberhart, 1999).
// Cada campo lleva el código de la guía (I, S, A, T, E, C) para cruzarlo con la matriz.
(function (root) {
  const SINO = ['Sí', 'No'];
  const QUIEN = ['Hombre', 'Mujer', 'Ambos'];
  const DESTINO_RESIDUO = ['Quema', 'Entierra', 'Bota', 'Recicla o devuelve'];
  const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const MODOS_FERTILIDAD = ['Descanso largo', 'Transferencia animal', 'Rotación pastos-cultivos', 'Aportes químicos', 'Compost o agroforestal'];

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
          { k: 'estudia', l: '¿Estudia actualmente?', t: 'sel', o: ['Sí', 'No'] },
          { k: 'educacion', l: 'Nivel educativo', t: 'sel', o: ['Ninguna', 'Primaria', 'Secundaria', 'Superior'] },
          { k: 'dias_fuera', l: 'Días al año fuera del hogar', t: 'num', u: 'días' },
          { k: 'tareas', l: 'Tareas en que participa', t: 'multi', o: ['Cultivos', 'Animales', 'Riego', 'Venta', 'Trabajo doméstico'] }
        ] },
        { c: 'S4', k: 'externos', l: 'Trabajo fuera de la finca o migración (último año)', t: 'repeat', add: 'Agregar persona', f: [
          { k: 'persona', l: 'Persona', t: 'text' },
          { k: 'lugar', l: 'Lugar', t: 'text' },
          { k: 'actividad', l: 'Actividad', t: 'text' },
          { k: 'meses_cuales', l: '¿En qué meses?', t: 'text', ph: 'Ej.: mayo a agosto' },
          { k: 'meses', l: 'Número de meses', t: 'num' },
          { k: 'ingreso_mensual', l: 'Ingreso mensual', t: 'num', u: 'USD' },
          { k: 'gasto_mensual', l: 'Gasto en transporte y estadía', t: 'num', u: 'USD/mes' },
          { k: 'aporte_mensual', l: 'Aporte neto al hogar', t: 'num', u: 'USD/mes' }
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
      intro: 'Tierra, cultivos, crianzas, gastos, trayectoria y flujo de caja.',
      campos: [
        { c: 'A1–A3', k: 'parcelas', l: 'Parcelas', t: 'repeat', add: 'Agregar parcela', f: [
          { k: 'nombre', l: 'Nombre o referencia', t: 'text' },
          { k: 'superficie_ha', l: 'Superficie', t: 'num', u: 'ha' },
          { k: 'tenencia', l: 'Tenencia', t: 'sel', o: ['Propia', 'Arrendada', 'Al partir', 'Comunal'] },
          { k: 'riego', l: 'Riego', t: 'sel', o: ['Riego', 'Secano'] },
          { k: 'pendiente', l: 'Pendiente', t: 'sel', o: ['Plana', 'Media', 'Fuerte'] },
          { k: 'distancia_min', l: 'Distancia a la casa', t: 'num', u: 'min' },
          { k: 'cultivos', l: 'Cultivos del último año', t: 'text' },
          { k: 'ciclos', l: 'Ciclos en el año', t: 'num' },
          { k: 'secuencia', l: 'Secuencia de los últimos 3 a 5 años', t: 'text', ph: 'Ej.: papa, haba, cebada, pasto, pasto' },
          { k: 'manejo', l: 'Manejo', t: 'sel', o: ['Monocultivo', 'Asociado', 'Rotación', 'Asociado y rotación'] },
          { k: 'fertilidad_modo', l: 'Modo de fertilidad (E1)', t: 'sel', o: MODOS_FERTILIDAD },
          { k: 'conservacion', l: 'Obras de conservación (E2)', t: 'sel', o: SINO }
        ] },
        { c: 'A1', k: 'arriendo_usd', l: 'Arriendo de tierras', t: 'num', u: 'USD/año', half: true },
        { c: 'A1', k: 'arriendo_pastos_usd', l: 'Arriendo de pastos', t: 'num', u: 'USD/año', half: true },
        { c: 'A1', k: 'al_partir_pct', l: 'Parte de la cosecha al dueño (al partir)', t: 'num', u: '%', half: true },
        { c: 'A1', k: 'impuesto_predial_usd', l: 'Impuesto predial', t: 'num', u: 'USD/año', half: true },
        { c: 'A4', k: 'labores', l: 'Labores de cada cultivo', t: 'repeat', add: 'Agregar labor', f: [
          { k: 'cultivo', l: 'Cultivo', t: 'text' },
          { k: 'labor', l: 'Labor', t: 'text', ph: 'arado, siembra, deshierba, cosecha' },
          { k: 'meses', l: 'Meses', t: 'text' },
          { k: 'quien', l: '¿Quién la hace?', t: 'sel', o: ['Hombres', 'Mujeres', 'Hombres y mujeres', 'Niños', 'Peones'] },
          { k: 'herramienta', l: 'Herramienta', t: 'text' },
          { k: 'jornales', l: 'Jornales', t: 'num', u: 'días' }
        ] },
        { c: 'A5, A7', k: 'produccion', l: 'Producción del último año (cultivos y productos animales)', t: 'repeat', add: 'Agregar producto', f: [
          { k: 'producto', l: 'Producto', t: 'text' },
          { k: 'tipo', l: 'Tipo', t: 'sel', o: ['Agrícola', 'Pecuario'] },
          { k: 'unidad', l: 'Unidad', t: 'text', ph: 'kg, qq, litros' },
          { k: 'cantidad', l: 'Cantidad total', t: 'num' },
          { k: 'vendida', l: 'Vendida', t: 'num' },
          { k: 'consumida', l: 'Consumida por la familia', t: 'num' },
          { k: 'semilla', l: 'Guardada como semilla', t: 'num' },
          { k: 'animales', l: 'Dada a sus animales', t: 'num' },
          { k: 'al_partir', l: 'Entregada al dueño de la tierra', t: 'num' },
          { k: 'precio', l: 'Precio por unidad', t: 'num', u: 'USD' }
        ] },
        { c: 'A6', k: 'hato', l: 'Animales hoy y hace un año (valor a precios de hoy)', t: 'repeat', add: 'Agregar categoría', f: [
          { k: 'especie', l: 'Especie', t: 'text' },
          { k: 'categoria', l: 'Edad y sexo', t: 'text', ph: 'Ej.: vaca, torete 18 meses' },
          { k: 'edad_bovino', l: 'Si es bovino, edad', t: 'sel', o: ['Menos de 1 año', '1 a 2 años', 'Más de 2 años'] },
          { k: 'numero_hoy', l: 'Número hoy', t: 'num' },
          { k: 'valor_hoy', l: 'Valor hoy c/u', t: 'num', u: 'USD' },
          { k: 'numero_antes', l: 'Número hace un año', t: 'num' },
          { k: 'valor_antes', l: 'Valor que tenían c/u', t: 'num', u: 'USD' }
        ] },
        { c: 'A6', k: 'movimientos', l: 'Animales vendidos, consumidos, comprados o muertos en el año', t: 'repeat', add: 'Agregar movimiento', f: [
          { k: 'especie', l: 'Especie y categoría', t: 'text' },
          { k: 'tipo', l: 'Movimiento', t: 'sel', o: ['Venta', 'Consumo', 'Compra', 'Muerte'] },
          { k: 'numero', l: 'Número', t: 'num' },
          { k: 'valor_total', l: 'Valor total', t: 'num', u: 'USD' }
        ] },
        { c: 'A6.1', k: 'zootecnia', l: 'Parámetros de las hembras reproductoras', t: 'repeat', add: 'Agregar especie', f: [
          { k: 'especie', l: 'Especie', t: 'text' },
          { k: 'edad_primer_parto', l: 'Edad al primer parto o postura', t: 'num', u: 'meses' },
          { k: 'intervalo_partos', l: 'Intervalo entre partos', t: 'num', u: 'meses' },
          { k: 'partos_vida', l: 'Partos antes del descarte', t: 'num' },
          { k: 'crias_vivas', l: 'Crías nacidas vivas por parto', t: 'num' },
          { k: 'mortalidad_pct', l: 'Mortalidad de crías', t: 'num', u: '%' },
          { k: 'meses_ordeno', l: 'Meses de ordeño', t: 'num' },
          { k: 'litros_dia', l: 'Litros por día', t: 'num' }
        ] },
        { c: 'A6.2', k: 'meses_sin_forraje', l: 'Meses en que falta pasto o forraje', t: 'multi', o: MESES },
        { c: 'A6.2', k: 'compensacion_forraje', l: '¿Cómo lo compensa?', t: 'multi', o: ['Compra de forraje', 'Rastrojos', 'Arriendo de pastos', 'Venta de animales', 'Otra'] },
        { c: 'A6.2', k: 'pastos_ha', l: 'Superficie total de pastos', t: 'num', u: 'ha' },
        { c: 'A6.2', k: 'potrero', l: 'Potrero de referencia', t: 'group', f: [
          { k: 'ha', l: 'Superficie', u: 'ha' }, { k: 'cortes', l: 'Cortes o pastoreos', u: 'al año' },
          { k: 'dias', l: 'Días para acabar el pasto', u: 'días' }, { k: 'animales', l: 'Animales adultos que pastan', u: 'UBA' }
        ] },
        { c: 'A8', k: 'gastos', l: 'Insumos comprados en el año (las compras de animales van en A6)', t: 'group', u: 'USD/año', f: [
          { k: 'semillas', l: 'Semillas' }, { k: 'abonos', l: 'Abonos' },
          { k: 'fertilizantes', l: 'Fertilizantes' }, { k: 'plaguicidas', l: 'Plaguicidas' },
          { k: 'balanceado', l: 'Balanceado' }, { k: 'sal_minerales', l: 'Sal y minerales' },
          { k: 'veterinario', l: 'Vacunas y veterinario' }, { k: 'otros', l: 'Otros' }
        ] },
        { c: 'A8', k: 'servicios_terceros', l: 'Servicios pagados a terceros', t: 'group', u: 'USD/año', f: [
          { k: 'maquinaria', l: 'Alquiler de tractor o yunta' }, { k: 'transporte', l: 'Transporte de la cosecha' },
          { k: 'tarifa_riego', l: 'Tarifa de riego' }, { k: 'otros', l: 'Otros servicios' }
        ] },
        { c: 'A9', k: 'mercado', l: '¿Dónde y a quién vende? ¿Por qué ahí?', t: 'area' },
        { c: 'A10', k: 'anio_formacion', l: 'Año en que se formó el hogar', t: 'num', half: true },
        { c: 'A10', k: 'trayectoria', l: 'Trayectoria (criterio del entrevistador)', t: 'sel', o: ['Capitalización', 'Estancamiento', 'Descapitalización'], half: true },
        { c: 'A10', k: 'dotacion_inicial', l: 'Tierra, animales y herramientas con que empezó', t: 'area' },
        { c: 'A10', k: 'acumulacion', l: 'Compras, herencias y ventas de bienes', t: 'repeat', add: 'Agregar evento', f: [
          { k: 'anio', l: 'Año', t: 'num' },
          { k: 'evento', l: 'Evento', t: 'sel', o: ['Compra', 'Herencia', 'Venta', 'Pérdida'] },
          { k: 'bien', l: 'Bien', t: 'sel', o: ['Tierra', 'Ganado', 'Equipo'] },
          { k: 'detalle', l: 'Detalle', t: 'text' }
        ] },
        { c: 'A10', k: 'cambios', l: 'Cultivos o crianzas que dejó o empezó en 10 a 20 años, y por qué', t: 'area' },
        { c: 'A11', k: 'meses_ingresos', l: 'Meses con más entradas de dinero', t: 'multi', o: MESES },
        { c: 'A11', k: 'meses_gastos', l: 'Meses con más gastos', t: 'multi', o: MESES },
        { c: 'A11', k: 'liquidez', l: 'Cuando falta dinero, lo resuelve con', t: 'multi', o: ['Venta de animales menores', 'Crédito formal', 'Chulco', 'Migración', 'Otra'] }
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
        { c: 'T8', k: 'celular_uso', l: 'Usa el celular o internet para', t: 'multi', o: ['Precios', 'Clima', 'Técnicas', 'No usa'] }
      ]
    },
    {
      id: 'b4', n: 'Bloque 4', titulo: 'Ecológico',
      intro: 'Fertilidad, suelo y huella del hogar: agua, energía, residuos, construcciones y alimentos.',
      campos: [
        { c: 'E1', k: 'fertilidad', l: 'Prácticas complementarias de fertilidad', t: 'multi', o: ['Abono animal', 'Compost o abono verde', 'Rotación', 'Descanso', 'Pastoreo después de la cosecha', 'Fertilizante químico'] },
        { c: 'E1', k: 'anos_cultivo', l: 'Años de cultivo seguidos (hoy)', t: 'num', u: 'años', half: true },
        { c: 'E1', k: 'anos_descanso', l: 'Años de descanso o pasto (hoy)', t: 'num', u: 'años', half: true },
        { c: 'E1', k: 'anos_descanso_antes', l: 'Años de descanso hace 10 a 20 años', t: 'num', u: 'años' },
        { c: 'E2', k: 'erosion', l: 'Problemas de erosión o deslizamientos', t: 'seg', o: ['No', 'Leves', 'Fuertes'] },
        { c: 'E2', k: 'conservacion_practicas', l: 'Obras de conservación', t: 'multi', o: ['Terrazas', 'Zanjas', 'Barreras vivas', 'Curvas de nivel', 'Ninguna'] },
        { c: 'E3', k: 'rendimiento', l: 'Frente a hace 10 años, con el mismo trabajo cosecha', t: 'seg', o: ['Más', 'Igual', 'Menos'] },
        { c: 'E3', k: 'rendimiento_causa', l: '¿Por qué?', t: 'text' },
        { c: 'E4', k: 'agua_fuente', l: 'Fuente del agua de la casa', t: 'text', half: true },
        { c: 'E4', k: 'agua_animales', l: 'Fuente del agua de los animales', t: 'text', half: true },
        { c: 'E4', k: 'agua_m3_mes', l: 'Consumo del hogar (planilla)', t: 'num', u: 'm³/mes', half: true },
        { c: 'E4', k: 'agua_litros_dia', l: 'O estimado en litros', t: 'num', u: 'litros/día', half: true },
        { c: 'E4', k: 'agua_suficiencia', l: 'El agua alcanza', t: 'seg', o: ['Todo el año', 'Parte del año', 'Nunca'] },
        { c: 'E4', k: 'agua_conflictos', l: 'Conflictos por el agua', t: 'seg', o: SINO },
        { c: 'E5', k: 'energia', l: 'Energía que usa al mes', t: 'group', f: [
          { k: 'gas_cilindros', l: 'Gas (cilindros de 15 kg)', u: 'cilindros' }, { k: 'electricidad_kwh', l: 'Electricidad', u: 'kWh' },
          { k: 'lena_cargas', l: 'Leña', u: 'cargas' }, { k: 'lena_kg_carga', l: 'Peso de una carga', u: 'kg' },
          { k: 'gasolina_gal', l: 'Gasolina para la finca', u: 'gal' }, { k: 'diesel_gal', l: 'Diésel para la finca', u: 'gal' }
        ] },
        { c: 'E5', k: 'transporte', l: 'Movilidad de la familia a la semana', t: 'group', f: [
          { k: 'pasajes_usd', l: 'Pasajes', u: 'USD' }, { k: 'combustible_gal', l: 'Combustible de vehículo propio', u: 'gal' }
        ] },
        { c: 'E6', k: 'residuos', l: 'Cantidad de residuos', t: 'group', f: [
          { k: 'organicos_kg_semana', l: 'Orgánicos', u: 'kg/semana' }, { k: 'inorganicos_kg_semana', l: 'Inorgánicos', u: 'kg/semana' },
          { k: 'envases_anio', l: 'Envases de agroquímicos', u: 'al año' }, { k: 'plasticos_kg_anio', l: 'Plásticos agrícolas', u: 'kg/año' }
        ] },
        { c: 'E6', k: 'residuo_envases', l: 'Destino de los envases de agroquímicos', t: 'seg', o: DESTINO_RESIDUO },
        { c: 'E6', k: 'residuo_plasticos', l: 'Destino de los plásticos', t: 'seg', o: DESTINO_RESIDUO },
        { c: 'E6', k: 'residuo_cosecha', l: 'Destino de los restos de cosecha', t: 'seg', o: ['Al suelo', 'A los animales', 'Quema', 'Bota'] },
        { c: 'E6', k: 'residuo_basura', l: 'Destino de la basura de la casa', t: 'seg', o: ['Recolector', 'Quema', 'Entierra', 'Bota'] },
        { c: 'E7', k: 'vegetacion_ha', l: 'Bosque, páramo o vegetación nativa', t: 'num', u: 'ha', half: true },
        { c: 'E7', k: 'quema', l: 'Quema para limpiar terrenos', t: 'seg', o: SINO, half: true },
        { c: 'E7', k: 'vegetacion_uso', l: 'Uso que le da a la vegetación nativa', t: 'text' },
        { c: 'E7', k: 'construido', l: 'Superficie construida', t: 'group', u: 'm²', f: [
          { k: 'casa', l: 'Casa' }, { k: 'corrales', l: 'Corrales y establos' },
          { k: 'galpones', l: 'Galpones e invernaderos' }, { k: 'caminos', l: 'Caminos internos' }
        ] },
        { c: 'E8', k: 'clima', l: 'Cambios que ha notado', t: 'multi', o: ['Más heladas', 'Más sequía', 'Lluvias irregulares', 'Más lluvia', 'Ninguno'] },
        { c: 'E8', k: 'clima_adaptacion', l: '¿Qué ha cambiado en la finca por eso?', t: 'text' },
        { c: 'E9', k: 'alimentos', l: 'Consumo de una semana normal', t: 'matrix', rows: [
          { k: 'cereales', l: 'Cereales y tubérculos' }, { k: 'leguminosas', l: 'Leguminosas' },
          { k: 'hortalizas', l: 'Hortalizas y frutas' }, { k: 'lacteos', l: 'Leche, queso y huevos' },
          { k: 'res', l: 'Carne de res u ovino' }, { k: 'menores', l: 'Cerdo, aves o cuy' },
          { k: 'procesados', l: 'Procesados (aceite, azúcar, fideos)' }
        ], cols: [ { k: 'kg_semana', l: 'Cantidad', u: 'kg/sem' }, { k: 'pct_finca', l: 'De la finca', u: '%' } ] }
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
    'S1–S3': '¿Quiénes viven en este hogar, cuántos días pasan fuera y en qué tareas participan?', 'S4': '¿Alguien trabajó fuera de la finca o migró en el último año?',
    'S5': '¿Contrata jornaleros?', 'S6': '¿Recibe bonos, pensiones o remesas?',
    'S7': '¿Con qué servicios cuenta el hogar?', 'S8': '¿Quién toma las decisiones?',
    'A1–A3': '¿Qué parcelas maneja y qué sembró en cada una?', 'A1': '¿Cuánto paga por la tierra y en impuestos?',
    'A4': '¿Qué labores hace en cada cultivo, quién y cuántos jornales?', 'A5, A7': '¿Cuánto produjo el último año y qué hizo con la producción?',
    'A6': '¿Qué animales tiene hoy y cuáles tenía hace un año?', 'A6.1': '¿Cómo se reproducen sus animales?', 'A6.2': '¿Cómo alimenta a sus animales a lo largo del año?', 'A8': '¿Cuánto gastó en insumos y servicios en el año?', 'A9': '¿Dónde y a quién vende?',
    'A10': '¿Cómo se formó y cómo ha cambiado la finca?', 'A11': '¿Cómo se mueve el dinero de la familia en el año?',
    'T1': '¿Qué herramientas, equipos e instalaciones tiene?', 'T2': '¿Cómo prepara el suelo?', 'T3': '¿Cómo riega?',
    'T4': '¿Qué semilla usa?', 'T5': '¿Qué fertilizantes químicos y plaguicidas usa?',
    'T6': '¿Recibió asistencia técnica en los últimos dos años?', 'T7': '¿Tiene crédito para la finca?',
    'T8': '¿Usa el celular o internet para la finca?',
    'E1': '¿Cómo mantiene la fertilidad del suelo y cuánto descansa la tierra?', 'E2': '¿Tiene problemas de erosión? ¿Qué hace para evitarla?',
    'E3': 'Frente a hace 10 años, ¿cómo rinden sus cosechas?', 'E4': '¿De dónde viene el agua y alcanza todo el año?',
    'E5': '¿Cuánta energía y transporte usa la familia?', 'E6': '¿Cuántos residuos genera y qué hace con ellos?',
    'E7': '¿Cuánta vegetación nativa y cuánta superficie construida tiene?', 'E8': '¿Ha notado cambios en el clima?',
    'E9': '¿Cuánto come la familia en una semana y qué parte sale de la finca?',
    'C1': '¿Cómo se identifica la familia?', 'C2': '¿Qué prácticas de los mayores mantiene?',
    'C3': '¿En qué organizaciones participa?', 'C4': '¿Participa en mingas, cambiamanos o prestamanos?',
    'C5': '¿Qué parte de la producción destina a fiestas u ofrendas?', 'C6': '¿Algún hijo o hija seguirá en la finca?',
    'C7': '¿Cuáles son los principales problemas y qué cambiaría primero?'
  };

  const api = { BLOQUES, PREGUNTAS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ENTREVISTA = api;
})(this);
