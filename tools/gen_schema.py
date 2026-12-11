"""Genera public/schema.js a partir del cuestionario v4 en LaTeX.

Uso: python3 -I gen_schema.py Cuestionario_San_Joaquin_v4.tex salida.js
El texto de cada pregunta y sus códigos se toman del .tex; las respuestas
compuestas (con «;») y los saltos se definen abajo, en OVERRIDES y REGLAS.
"""
import json
import re
import sys

src = open(sys.argv[1], encoding='utf-8').read()
q = src[src.index('\\section{Cuestionario}'):src.index('\\section{Matriz de operacionalización}')]


def limpia(t):
    t = t.replace('\n', ' ')
    t = re.sub(r'\\textit\{\\textcolor\{gris\}\{(.*?)\}\}', r'\1', t)
    t = t.replace('\\%', '%').replace('$\\times$', '×').replace('$\\div$', '÷').replace('~', ' ')
    t = t.replace('\\,', ' ').replace('\\newline', ' ').replace('\\ ', ' ')
    t = re.sub(r'\\textbf\{(.*?)\}', r'\1', t)
    t = re.sub(r'\s+', ' ', t)
    return t.strip()


def nota_de(t):
    notas = re.findall(r'\\textit\{\\textcolor\{gris\}\{(.*?)\}\}', t, re.S)
    sin = re.sub(r'\s*\\textit\{\\textcolor\{gris\}\{.*?\}\}\s*', ' ', t, flags=re.S)
    return limpia(sin), ' '.join(limpia(n) for n in notas)


def opciones(r):
    r = re.sub(r'\.\s*Si .*$', '', r)
    partes = [p.strip() for p in r.split(' · ')]
    out = []
    for p in partes:
        m = re.match(r'^(\d+)\s+(.*)$', p)
        if not m:
            return None
        out.append([m.group(1), m.group(2).strip()])
    return out


# ---------- Lectura del .tex ----------
MODULOS, GRUPOS = [], []
mod = None
pat = re.compile(
    r'\\modulo\{(?P<mc>.*?)\}\{(?P<mt>.*?)\}\{(?P<mi>.*?)\}'
    r'|\\grupo\{(?P<gc>.*?)\}\{(?P<gt>.*?)\}\{(?P<gu>.*?)\}'
    r'|\\textcolor\{acento\}\{\\bfseries (?P<c>[A-Z][0-9.]*[0-9]?)\} & (?P<p>.*?) & (?P<r>.*?) & (?P<d>.*?)(?:\\\\\n|\n\\end\{longtable\})',
    re.S)
for m in pat.finditer(q):
    if m.group('mc'):
        mod = m.group('mc')
        MODULOS.append({'c': mod, 't': limpia(m.group('mt')), 'intro': limpia(m.group('mi'))})
    elif m.group('gc'):
        GRUPOS.append({'c': m.group('gc'), 'm': mod, 't': limpia(m.group('gt')), 'u': limpia(m.group('gu')), 'q': []})
    else:
        p, nota = nota_de(m.group('p'))
        GRUPOS[-1]['q'].append({'c': m.group('c'), 'p': p, 'nota': nota, 'r': limpia(m.group('r'))})

Q = {x['c']: x for g in GRUPOS for x in g['q']}
assert len(Q) == 220, len(Q)

# ---------- Tipos de respuesta ----------
UNIDADES = {
    'Años': 'años', 'Meses': 'meses', 'Número': '', 'USD': 'USD', 'ha': 'ha', 'Días': 'días', 'Horas': 'horas',
    'Cantidad': '', 'Segundos': 's', 'L': 'L', 'kWh': 'kWh', 'Año': '',
}


def num(k, u='', l=None, **kw):
    d = {'k': k, 't': 'num', 'u': u}
    if l: d['l'] = l
    d.update(kw)
    return d


def one(k, o, l=None):
    d = {'k': k, 't': 'one', 'o': o}
    if l: d['l'] = l
    return d


def txt(k, l=None, ph=None):
    d = {'k': k, 't': 'text'}
    if l: d['l'] = l
    if ph: d['ph'] = ph
    return d


def ref(k, de, l=None):
    d = {'k': k, 't': 'ref', 'de': de}
    if l: d['l'] = l
    return d


SINO = [['1', 'Sí'], ['2', 'No']]
TENENCIA = [['1', 'Propia con escritura'], ['2', 'Propia sin escritura'], ['3', 'Arrendada'], ['4', 'Al partir'], ['5', 'Comunal o prestada']]
USO = opciones(Q['A2.3']['r'])
UNID_COSECHA = [['1', 'kg'], ['2', 'libra'], ['3', 'arroba'], ['4', 'quintal'], ['5', 'saco'], ['6', 'caja'], ['7', 'atado'], ['8', 'unidad']]
CAT_ANIMAL = [[str(i + 1), x] for i, x in enumerate(
    ['Vacas en producción', 'Vacas secas', 'Vaconas', 'Terneros', 'Toros', 'Porcinos reproductores', 'Porcinos de engorde',
     'Ovinos', 'Caprinos', 'Caballos', 'Mulas', 'Asnos', 'Gallinas', 'Pollos de engorde', 'Otras aves', 'Cuyes', 'Conejos'])]
EVENTOS = [['1', 'Compra de tierra'], ['2', 'Venta de tierra'], ['3', 'Herencia'], ['4', 'Compra de ganado'], ['5', 'Venta de ganado por necesidad'],
           ['6', 'Compra de equipo o invernadero'], ['7', 'Nuevo cultivo o crianza'], ['8', 'Abandono de cultivo o crianza']]
MLG = [['1', 'mL'], ['2', 'g']]
ORGS = ['Comuna o cabildo', 'Junta de agua o de riego', 'Asociación de productores', 'Feria agroecológica', 'Cooperativa', 'Comité barrial o junta parroquial']
ALIMENTOS = ['Cereales y tubérculos', 'Leguminosas', 'Hortalizas y frutas', 'Leche, queso y huevos', 'Carne de res u ovino',
             'Carne de cerdo, aves o cuy', 'Pescado', 'Procesados (aceite, azúcar, fideos, enlatados)']

OVERRIDES = {
    'I1': [txt('I1', ph='SJ-2-014')],
    'I2': [{'k': 'I2_fecha', 't': 'date', 'l': 'Fecha'}, txt('I2_enc', 'Código del encuestador', '2 dígitos')],
    'I3': [txt('I3', ph='Código del mapa parroquial')],
    'I4': [{'k': 'I4', 't': 'geo'}],
    'I5': [one('I5', opciones(Q['I5']['r'])), txt('I5_otra', 'Si es otra, anotar')],
    'S1.3': [num('S1.3', 'años', max=120)],
    'S2.4': [num('S2.4', 'días', max=365)],
    'S3.1': [ref('S3.1', 'S1')],
    'S3.5': [num('S3.5', 'USD/mes')], 'S3.6': [num('S3.6', 'USD/mes')], 'S3.7': [num('S3.7', 'USD')],
    'S4.2': [num('S4.2', 'personas')], 'S4.3': [num('S4.3', 'personas')], 'S4.4': [num('S4.4', 'jornales')], 'S4.5': [num('S4.5', 'USD/jornal')],
    'S5.2': [num('S5.2', 'USD/mes')], 'S5.3': [num('S5.3', 'meses', max=12)],
    'S7.2': [one('S7.2', opciones(Q['S7.1']['r']))], 'S7.3': [one('S7.3', opciones(Q['S7.1']['r']))],
    'A1.1': [num('A1.1', 'ha')], 'A1.2': [num('A1.2', 'ha')], 'A1.5': [num('A1.5', 'ha')],
    'A1.3': [num('A1.3_ha', 'ha', 'Superficie'), num('A1.3_usd', 'USD/año', 'Pago anual')],
    'A1.4': [num('A1.4_ha', 'ha', 'Superficie'), num('A1.4_pct', '%', 'Parte de la cosecha', max=100)],
    'A1.6': [num('A1.6', 'USD')],
    'A2.1': [num('A2.1', '', step='1')],
    'A2.2': [num('A2.2', 'ha', 'Superficie'), one('A2.2_med', [['1', 'GPS'], ['2', 'Declarada']], 'Forma de medición')],
    'A2.6': [one('A2.6', TENENCIA)],
    'A3.1': [ref('A3.1', 'A2')],
    'A3.2': [txt('A3.2', ph='Nombre del cultivo')],
    'A3.3': [num('A3.3', 'ha')], 'A3.4': [num('A3.4', 'ciclos')],
    'A3.6': [one('A3.6_1', USO, 'Hace 1 año'), one('A3.6_2', USO, 'Hace 2 años'), one('A3.6_3', USO, 'Hace 3 años')],
    'A4.1': [ref('A4.1', 'A3')],
    'A4.4': [num('A4.4', 'jornales/ciclo')], 'A4.5': [num('A4.5', 'jornales/ciclo')], 'A4.6': [num('A4.6', 'jornales/ciclo')], 'A4.7': [num('A4.7', 'jornales/ciclo')],
    'A5.1': [ref('A5.1', 'A3')],
    'A5.2': [num('A5.2', '', 'Cantidad'), one('A5.2_u', UNID_COSECHA, 'Unidad'), num('A5.2_kg', 'kg', 'Kilos por unidad')],
    'A5.3': [num('A5.3', '', 'Cantidad en la misma unidad')], 'A5.4': [num('A5.4', 'USD/unidad')],
    'A5.5': [num('A5.5')], 'A5.6': [num('A5.6')], 'A5.7': [num('A5.7')],
    'A5.8': [num('A5.8_rt', '', 'Al dueño de la tierra'), num('A5.8_j', '', 'A trabajadores')],
    'A5.9': [num('A5.9')], 'A5.10': [num('A5.10')],
    'A6.0': [one('A6.0', CAT_ANIMAL)],
    'A6.1': [num('A6.1')], 'A6.2': [num('A6.2', 'USD/cabeza')], 'A6.3': [num('A6.3')], 'A6.4': [num('A6.4')],
    'A6.5': [num('A6.5_n', '', 'Número'), num('A6.5_usd', 'USD', 'Total pagado')],
    'A6.6': [num('A6.6_n', '', 'Número'), num('A6.6_usd', 'USD', 'Total recibido')],
    'A6.7': [num('A6.7')], 'A6.8': [num('A6.8')],
    'A6.9': [num('A6.9', '', 'Regalados (−) o recibidos (+)', min=None)],
    'A7.1': [num('A7.1', 'meses')], 'A7.2': [num('A7.2', 'meses')], 'A7.3': [num('A7.3')], 'A7.4': [num('A7.4')],
    'A7.5': [num('A7.5', 'de 10', max=10)], 'A7.6': [num('A7.6', 'meses')], 'A7.7': [num('A7.7', 'L/día')],
    'A8.2': [num('A8.2', '', 'Cantidad'), txt('A8.2_u', 'Unidad local'), num('A8.2_eq', '', 'Equivalencia en L, kg o unidades')],
    'A8.3': [num('A8.3', '', 'Cantidad vendida'), num('A8.3_p', 'USD/unidad', 'Precio')],
    'A8.4': [num('A8.4')], 'A8.5': [num('A8.5')],
    'A9.3': [num('A9.3', 'ha')], 'A9.4': [num('A9.4', 'veces/año')], 'A9.5': [num('A9.5', 'animales')], 'A9.6': [num('A9.6', 'días')],
    'A10.1': [num('A10.1', 'USD')],
    'A10.2': [num('A10.2_kg', 'kg'), num('A10.2_usd', 'USD')],
    'A10.3': [num('A10.3_kg', 'kg'), num('A10.3_usd', 'USD')],
    'A10.4': [num('A10.4', 'USD')],
    'A10.5': [num('A10.5_l', 'L'), num('A10.5_usd', 'USD')],
    'A10.6': [num('A10.6', 'USD')],
    'A10.7': [num('A10.7_h', 'horas'), num('A10.7_usd', 'USD')],
    'A10.8': [num('A10.8_d', 'días'), num('A10.8_usd', 'USD')],
    'A10.9': [num('A10.9', 'USD')], 'A10.10': [num('A10.10', 'USD')],
    'A11.1': [ref('A11.1', ['A3', 'A8'])],
    'A12.1': [num('A12.1', '', step='1', ph='Año')],
    'A12.2': [num('A12.2_ha', 'ha', 'Tierra'), num('A12.2_bov', 'bovinos', 'Bovinos')],
    'A12.3': [num('A12.3_anio', '', 'Año', step='1'), one('A12.3', EVENTOS, 'Evento'), num('A12.3_cant', '', 'Cantidad')],
    'A14.1': [txt('A14.1', ph='Producto o insumo')],
    'A14.2': [num('A14.2', '', 'Cantidad'), num('A14.2_p', 'USD/unidad', 'Precio')],
    'A14.3': [num('A14.3', '', 'Cantidad'), num('A14.3_p', 'USD/unidad', 'Precio')],
    'T1.2': [num('T1.2')], 'T1.3': [num('T1.3', 'USD')], 'T1.4': [num('T1.4', 'años')],
    'T2.2': [num('T2.2', 'horas')],
    'T3.3': [num('T3.3', 'días')], 'T3.4': [num('T3.4', 'horas')], 'T3.5': [num('T3.5', 's')],
    'T5.1': [txt('T5.1', ph='Texto de la etiqueta')], 'T5.4': [txt('T5.4', ph='Texto de la etiqueta')],
    'T5.5': [num('T5.5', '', 'Valor'), one('T5.5_u', [['1', 'g/L'], ['2', 'g/kg'], ['3', '% p/v'], ['4', '% p/p']], 'Unidad'), txt('T5.5_npk', 'En fertilizantes, N-P-K', '10-30-10')],
    'T5.6': [num('T5.6', '', 'Valor'), one('T5.6_u', [['1', 'mL'], ['2', 'L'], ['3', 'g'], ['4', 'kg']], 'Unidad')],
    'T6.2': [num('T6.2', '', 'Cantidad'), one('T6.2_u', MLG, 'Unidad')],
    'T6.3': [num('T6.3', 'medidas')], 'T6.4': [num('T6.4', 'L')], 'T6.5': [num('T6.5', 'bombas')],
    'T6.6': [ref('T6.6', 'A3')], 'T6.7': [num('T6.7', 'ha')], 'T6.8': [num('T6.8', 'veces')], 'T6.9': [num('T6.9', 'ciclos')],
    'T7.1': [num('T7.1', 'envases')], 'T7.2': [num('T7.2', 'USD')],
    'T7.3': [num('T7.3', '', 'Cantidad'), one('T7.3_u', MLG, 'Unidad')],
    'T7.4': [num('T7.4', '', 'Cantidad'), one('T7.4_u', MLG, 'Unidad')],
    'T9.3': [num('T9.3', 'USD', 'Monto'), num('T9.3_tasa', '% anual', 'Tasa de interés')],
    'T9.4': [num('T9.4', 'USD')],
    'E1.2': [num('E1.2', 'años')], 'E1.3': [num('E1.3', 'años')], 'E1.4': [num('E1.4', 'años')],
    'E2.3': [num('E2.3', 'ha')],
    'E4.1': [num('E4.1', 'm³/mes')],
    'E4.2': [num('E4.2', 'baldes/día', 'Baldes al día'), num('E4.2_l', 'L', 'Litros por balde')],
    'E4.3': [one('E4.3', SINO), txt('E4.3_meses', 'Meses de escasez')],
    'E5.1': [num('E5.1', 'cilindros/mes')], 'E5.2': [num('E5.2', 'kWh/mes')],
    'E5.3': [num('E5.3', 'cargas/mes', 'Cargas al mes'), num('E5.3_kg', 'kg', 'Kilos por carga')],
    'E5.4': [num('E5.4', 'USD/semana')], 'E5.5': [num('E5.5', 'L/semana')],
    'E6.1': [num('E6.1', 'kg/semana')], 'E6.2': [num('E6.2', 'kg/semana')],
    'E6.3': [one('E6.3_org', opciones(Q['E6.3']['r']), 'Basura orgánica'), one('E6.3_inorg', opciones(Q['E6.3']['r']), 'Basura inorgánica')],
    'E6.4': [num('E6.4', 'envases/año')],
    'E7.1': [num('E7.1', 'ha')], 'E7.3': [num('E7.3', 'm²')],
    'E7.4': [one('E7.4', SINO), num('E7.4_veces', 'veces/año', 'Veces al año')],
    'E9.1': [num('E9.1', '', 'Cantidad'), txt('E9.1_u', 'Unidad local'), num('E9.1_eq', 'kg o L', 'Equivalencia')],
    'E10.3': [num('E10.3', '', 'Sacos o carretillas'), num('E10.3_kg', 'kg', 'Kilos por unidad'), ref('E10.3_cult', 'A3', 'Cultivo')],
    'E10.4': [num('E10.4', 'horas', max=24)],
    'C3.1': [one('C3.1', SINO)],
    'C3.3': [num('C3.3', 'días/año')],
    'C3.4': [num('C3.4_dados', 'días', 'Días dados'), num('C3.4_rec', 'días', 'Días recibidos')],
    'C4.1': [num('C4.1', 'hijos/as')], 'C4.2': [num('C4.2', 'hijos/as')],
    'C5.1': [one('C5.1_1', opciones(Q['C5.1']['r']), 'Primero'), one('C5.1_2', opciones(Q['C5.1']['r']), 'Segundo'), one('C5.1_3', opciones(Q['C5.1']['r']), 'Tercero')],
    'C5.2': [one('C5.2', opciones(Q['C5.1']['r']))],
}

MULTI = {'S2.3', 'A9.2', 'T8.2', 'T8.3', 'T10.2', 'E2.2', 'E8.1', 'E8.2'}

for c, x in Q.items():
    if c in OVERRIDES:
        x['partes'] = OVERRIDES[c]
        continue
    r = x['r']
    if r.startswith('Marcar meses'):
        x['partes'] = [{'k': c, 't': 'meses'}]
    elif opciones(r):
        x['partes'] = [{'k': c, 't': 'multi' if c in MULTI or 'Varias respuestas' in x['nota'] else 'one', 'o': opciones(r)}]
    else:
        raise SystemExit(f'Sin tipo: {c} {r}')

# ---------- Saltos dentro de una misma fila o de la entrevista ----------
SALTOS = {
    'I7': {'si': ['2'], 'fin': True},
    'S2.1': {'si': ['2'], 'oculta': ['S2.2', 'S2.3']},
    'T8.1': {'si': ['2'], 'oculta': ['T8.2', 'T8.3']},
    'T9.1': {'si': ['2'], 'oculta': ['@T9']},
    'T10.1': {'si': ['2'], 'oculta': ['T10.2']},
    'C4.1': {'si': ['0'], 'oculta': ['C4.2', 'C4.3']},
}
for c, s in SALTOS.items():
    Q[c]['salto'] = s

# ---------- Organización de cada grupo ----------
LIBRE = {'S1': 'Agregar miembro', 'S3': 'Agregar miembro', 'S4': 'Agregar tipo de trabajador', 'S5': 'Agregar transferencia',
         'A2': 'Agregar parcela', 'A3': 'Agregar cultivo', 'A4': 'Agregar labor', 'A5': 'Agregar cultivo', 'A6': 'Agregar categoría',
         'A7': 'Agregar especie', 'A8': 'Agregar producto', 'A11': 'Agregar producto', 'A14': 'Agregar producto o insumo',
         'T1': 'Agregar equipo', 'T5': 'Agregar producto', 'T6': 'Agregar producto y cultivo'}
DE = {'S2': 'S1', 'T4': 'A3', 'T7': 'T5', 'E1': 'A2', 'E10': 'A6'}
FIJAS = {'E9': ALIMENTOS, 'C3': ORGS}
MAX = {'A11': 3, 'A14': 6}
# Preguntas que se responden una vez aunque el grupo tenga filas
UNA_VEZ = {'A12': ['A12.1', 'A12.2'], 'T9': ['T9.1'], 'C3': ['C3.3', 'C3.4']}
# Identificadores de fila que el documento no numera pero su unidad de registro exige
IDENT = {
    'A7': {'c': 'A7.0', 'p': 'Especie.', 'nota': 'Identifica la fila.', 'partes': [one('A7.0', [['1', 'Bovinos'], ['2', 'Porcinos'], ['3', 'Ovinos'], ['4', 'Caprinos'], ['5', 'Equinos'], ['6', 'Aves'], ['7', 'Cuyes'], ['8', 'Conejos']])]},
    'T6': {'c': 'T6.0', 'p': 'Producto de T5.', 'nota': 'Identifica la fila.', 'partes': [ref('T6.0', 'T5')]},
}
CONDICION = {'T3': 'riego', 'A7': 'animales', 'A8': 'animales', 'A9': 'animales', 'E10': 'animales'}

for g in GRUPOS:
    c = g['c']
    if c in CONDICION:
        g['si'] = CONDICION[c]
    filas = c in LIBRE or c in DE or c in FIJAS or c in UNA_VEZ
    if not filas:
        g['once'] = g.pop('q')
        continue
    qs = g.pop('q')
    una = UNA_VEZ.get(c, [])
    g['once'] = [x for x in qs if x['c'] in una]
    rep = [x for x in qs if x['c'] not in una]
    if c in IDENT:
        rep = [IDENT[c]] + rep
    d = {'q': rep}
    if c in LIBRE: d['add'] = LIBRE[c]
    if c == 'A12': d['add'] = 'Agregar evento'
    if c == 'T9': d['add'] = 'Agregar crédito'
    if c in DE: d['de'] = DE[c]
    if c in FIJAS: d['fijas'] = FIJAS[c]
    if c in MAX: d['max'] = MAX[c]
    g['rep'] = d

for g in GRUPOS:
    for x in g.get('once', []) + g.get('rep', {}).get('q', []):
        x.pop('r', None)
        if not x.get('nota'):
            x.pop('nota', None)

# Texto de consentimiento y cierre
cons = re.search(r'\\subsection\*\{Texto de consentimiento\}\s*\\begin\{quote\}.*?\\selectfont\s*(.*?)\\end\{quote\}', q, re.S).group(1)
cons = [limpia(re.sub(r'\s*\\textbf\{Sí\}.*$', '', p, flags=re.S)) for p in cons.strip().split('\n\n') if p.strip()]

salida = {
    'VERSION': 'v4',
    'TITULO': 'Cuestionario estructurado a familias productoras de San Joaquín',
    'CONSENTIMIENTO': cons,
    'MODULOS': MODULOS,
    'GRUPOS': GRUPOS,
    'CIERRE': {
        'c': 'Q', 't': 'Cierre de la entrevista',
        'u': 'Agradezca la participación y recuerde que la información se trata de forma confidencial y solo con fines académicos.',
        'once': [
            {'c': 'Q1', 'p': 'Calidad estimada de la información.', 'nota': 'Asignar al terminar, sin consultar a la familia.',
             'partes': [one('Q1', [['1', 'Alta'], ['2', 'Media'], ['3', 'Baja']])]},
            {'c': 'Q2', 'p': 'Justificación de la calificación e inconsistencias detectadas (códigos afectados).',
             'partes': [{'k': 'Q2', 't': 'area'}]},
        ],
    },
}

js = ('// Generado desde Cuestionario_San_Joaquin_v4.tex con tools/gen_schema.py. No editar a mano.\n'
      '(function (root) {\n  const ENCUESTA = ' + json.dumps(salida, ensure_ascii=False, indent=1) + ';\n'
      "  if (typeof module !== 'undefined' && module.exports) module.exports = ENCUESTA;\n"
      '  else root.ENCUESTA = ENCUESTA;\n})(this);\n')
open(sys.argv[2], 'w', encoding='utf-8').write(js)
print('grupos', len(GRUPOS), 'preguntas', sum(len(g.get('once', [])) + len(g.get('rep', {}).get('q', [])) for g in GRUPOS))
