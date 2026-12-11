// Generado desde Cuestionario_San_Joaquin_v4.tex con tools/gen_schema.py. No editar a mano.
(function (root) {
  const ENCUESTA = {
 "VERSION": "v4",
 "TITULO": "Cuestionario estructurado a familias productoras de San Joaquín",
 "CONSENTIMIENTO": [
  "Este cuestionario forma parte del proyecto de investigación «Evaluación de la huella ecológica de los sistemas agrarios y su relación con los diferentes modos de producción en la parroquia San Joaquín, cantón Cuenca», de la Universidad de Cuenca. Su objetivo es calcular la superficie ecológicamente productiva que necesitan los sistemas agrarios de la parroquia, considerando el uso de suelo, agua, energía e insumos.",
  "La información se usará solo con fines académicos y científicos. Se tratará de forma confidencial y anónima, y en ningún caso se usará con fines tributarios, regulatorios o de control. Su participación es voluntaria: puede no responder cualquier pregunta que no quiera contestar.",
  "¿Acepta participar en el estudio y que sus respuestas se usen en las condiciones descritas?"
 ],
 "MODULOS": [
  {
   "c": "I",
   "t": "Control de la boleta",
   "intro": "Identifica la boleta, ubica la finca y registra el consentimiento. Ninguna de estas respuestas entra en un cálculo; sirven para unir las tablas de la base de datos, estratificar la muestra y cumplir el requisito legal de consentimiento."
  },
  {
   "c": "S",
   "t": "Social",
   "intro": "Mide la fuerza de trabajo de la familia, el trabajo pagado y no pagado, los ingresos que llegan de fuera de la finca, las carencias de la vivienda y quién toma las decisiones. Alimenta las UTH, el ingreso total y los indicadores de trabajo de la ESPAC."
  },
  {
   "c": "A",
   "t": "Agrícola",
   "intro": "Reconstruye el sistema de producción en sus dos niveles: el sistema de cultivo de cada parcela y el sistema de crianza de cada rebaño. Con estas respuestas se calculan el Producto Bruto, el Consumo Intermedio, el Valor Agregado, el Ingreso Agropecuario y los indicadores de uso del suelo, carga animal y precios comparables con el estudio nacional."
  },
  {
   "c": "T",
   "t": "Tecnológico",
   "intro": "Mide el capital y las técnicas de la finca. El valor y la vida útil de los equipos dan la depreciación. Los agroquímicos se registran en tres pasos (qué producto es, cómo se dosifica y cuánto se compró) para convertir las medidas locales en litros, kilos e ingrediente activo por hectárea."
  },
  {
   "c": "E",
   "t": "Ecológico",
   "intro": "Mide cómo la finca mantiene o desgasta sus recursos y cuánto consume el hogar. E1 a E3 siguen el análisis de la fertilidad del método; E4 a E10 miden en unidades físicas los componentes de la huella ecológica (alimentos, energía, tierra construida, residuos) y la huella hídrica."
  },
  {
   "c": "C",
   "t": "Cultural",
   "intro": "Recoge la identidad, los saberes, la organización y las aspiraciones de la familia. Para el método, las decisiones del productor responden a una racionalidad propia, y las propuestas deben construirse y debatirse con los productores."
  }
 ],
 "GRUPOS": [
  {
   "c": "I",
   "m": "I",
   "t": "Identificación y consentimiento",
   "u": "Una vez por finca, antes de empezar.",
   "once": [
    {
     "c": "I1",
     "p": "Código de la finca.",
     "partes": [
      {
       "k": "I1",
       "t": "text",
       "ph": "SJ-2-014"
      }
     ]
    },
    {
     "c": "I2",
     "p": "Fecha de la entrevista y código del encuestador.",
     "partes": [
      {
       "k": "I2_fecha",
       "t": "date",
       "l": "Fecha"
      },
      {
       "k": "I2_enc",
       "t": "text",
       "l": "Código del encuestador",
       "ph": "2 dígitos"
      }
     ]
    },
    {
     "c": "I3",
     "p": "Sector o comunidad de San Joaquín donde está la casa.",
     "partes": [
      {
       "k": "I3",
       "t": "text",
       "ph": "Código del mapa parroquial"
      }
     ]
    },
    {
     "c": "I4",
     "p": "Coordenadas y altitud de la casa.",
     "nota": "Leer en el GPS.",
     "partes": [
      {
       "k": "I4",
       "t": "geo"
      }
     ]
    },
    {
     "c": "I5",
     "p": "Zona agroecológica de la finca.",
     "nota": "Asignar según la zonificación previa.",
     "partes": [
      {
       "k": "I5",
       "t": "one",
       "o": [
        [
         "1",
         "Hortícola con riego"
        ],
        [
         "2",
         "Maíz y policultivos de secano"
        ],
        [
         "3",
         "Pastos y leche"
        ],
        [
         "4",
         "Mixta"
        ],
        [
         "5",
         "Otra (anotar)"
        ]
       ]
      },
      {
       "k": "I5_otra",
       "t": "text",
       "l": "Si es otra, anotar"
      }
     ]
    },
    {
     "c": "I6",
     "p": "¿Qué papel tiene usted en las decisiones de la finca?",
     "partes": [
      {
       "k": "I6",
       "t": "one",
       "o": [
        [
         "1",
         "Decide solo/a"
        ],
        [
         "2",
         "Decide junto con su pareja"
        ],
        [
         "3",
         "Ayuda, pero no decide"
        ],
        [
         "4",
         "Otro"
        ]
       ]
      }
     ]
    },
    {
     "c": "I7",
     "p": "¿Acepta participar y que sus respuestas se usen sin su nombre?",
     "nota": "Leer el texto de consentimiento.",
     "partes": [
      {
       "k": "I7",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ],
     "salto": {
      "si": [
       "2"
      ],
      "fin": true
     }
    }
   ]
  },
  {
   "c": "S1",
   "m": "S",
   "t": "Miembros del hogar",
   "u": "Una fila por persona que vive y come habitualmente en el hogar. Empezar por quien dirige la finca.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "S1.1",
      "p": "¿Qué parentesco tiene con quien dirige el hogar?",
      "partes": [
       {
        "k": "S1.1",
        "t": "one",
        "o": [
         [
          "1",
          "Jefe/a"
         ],
         [
          "2",
          "Cónyuge"
         ],
         [
          "3",
          "Hijo/a"
         ],
         [
          "4",
          "Yerno o nuera"
         ],
         [
          "5",
          "Nieto/a"
         ],
         [
          "6",
          "Padre, madre o suegro/a"
         ],
         [
          "7",
          "Otro pariente"
         ],
         [
          "8",
          "No pariente"
         ]
        ]
       }
      ]
     },
     {
      "c": "S1.2",
      "p": "Sexo.",
      "partes": [
       {
        "k": "S1.2",
        "t": "one",
        "o": [
         [
          "1",
          "Hombre"
         ],
         [
          "2",
          "Mujer"
         ]
        ]
       }
      ]
     },
     {
      "c": "S1.3",
      "p": "¿Cuántos años cumplidos tiene?",
      "partes": [
       {
        "k": "S1.3",
        "t": "num",
        "u": "años",
        "max": 120
       }
      ]
     },
     {
      "c": "S1.4",
      "p": "¿Asiste actualmente a un centro de estudios?",
      "partes": [
       {
        "k": "S1.4",
        "t": "one",
        "o": [
         [
          "1",
          "Sí"
         ],
         [
          "2",
          "No"
         ]
        ]
       }
      ]
     },
     {
      "c": "S1.5",
      "p": "¿Cuál es el nivel más alto que aprobó?",
      "partes": [
       {
        "k": "S1.5",
        "t": "one",
        "o": [
         [
          "1",
          "Ninguno"
         ],
         [
          "2",
          "Alfabetización"
         ],
         [
          "3",
          "Educación básica"
         ],
         [
          "4",
          "Bachillerato"
         ],
         [
          "5",
          "Superior técnica"
         ],
         [
          "6",
          "Superior universitaria"
         ],
         [
          "7",
          "Posgrado"
         ]
        ]
       }
      ]
     }
    ],
    "add": "Agregar miembro"
   }
  },
  {
   "c": "S2",
   "m": "S",
   "t": "Trabajo de los miembros",
   "u": "Una fila por cada miembro de S1, con su número de orden. Para menores de 5 años, S2.1 = 2.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "S2.1",
      "p": "En los últimos 12 meses, ¿trabajó en la finca?",
      "partes": [
       {
        "k": "S2.1",
        "t": "one",
        "o": [
         [
          "1",
          "Sí"
         ],
         [
          "2",
          "No"
         ]
        ]
       }
      ],
      "salto": {
       "si": [
        "2"
       ],
       "oculta": [
        "S2.2",
        "S2.3"
       ]
      }
     },
     {
      "c": "S2.2",
      "p": "¿Recibe un pago por ese trabajo?",
      "partes": [
       {
        "k": "S2.2",
        "t": "one",
        "o": [
         [
          "1",
          "Sí"
         ],
         [
          "2",
          "No"
         ]
        ]
       }
      ]
     },
     {
      "c": "S2.3",
      "p": "¿En qué tareas trabaja?",
      "nota": "Varias respuestas.",
      "partes": [
       {
        "k": "S2.3",
        "t": "multi",
        "o": [
         [
          "1",
          "Cultivos"
         ],
         [
          "2",
          "Animales"
         ],
         [
          "3",
          "Riego"
         ],
         [
          "4",
          "Venta"
         ],
         [
          "5",
          "Elaboración de quesos u otros"
         ],
         [
          "6",
          "Trabajo doméstico"
         ]
        ]
       }
      ]
     },
     {
      "c": "S2.4",
      "p": "En los últimos 12 meses, ¿cuántos días pasó fuera del hogar por trabajo o estudio?",
      "partes": [
       {
        "k": "S2.4",
        "t": "num",
        "u": "días",
        "max": 365
       }
      ]
     }
    ],
    "de": "S1"
   }
  },
  {
   "c": "S3",
   "m": "S",
   "t": "Trabajo e ingresos fuera de la finca",
   "u": "Una fila por miembro que trabajó fuera de la finca en los últimos 12 meses.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "S3.1",
      "p": "Número de orden del miembro.",
      "partes": [
       {
        "k": "S3.1",
        "t": "ref",
        "de": "S1"
       }
      ]
     },
     {
      "c": "S3.2",
      "p": "¿En qué trabajó?",
      "partes": [
       {
        "k": "S3.2",
        "t": "one",
        "o": [
         [
          "1",
          "Jornalero agrícola"
         ],
         [
          "2",
          "Construcción"
         ],
         [
          "3",
          "Comercio"
         ],
         [
          "4",
          "Servicio doméstico"
         ],
         [
          "5",
          "Empleado público o privado"
         ],
         [
          "6",
          "Negocio propio"
         ],
         [
          "7",
          "Otro"
         ]
        ]
       }
      ]
     },
     {
      "c": "S3.3",
      "p": "¿Dónde?",
      "partes": [
       {
        "k": "S3.3",
        "t": "one",
        "o": [
         [
          "1",
          "San Joaquín"
         ],
         [
          "2",
          "Cuenca"
         ],
         [
          "3",
          "Otra ciudad del país"
         ],
         [
          "4",
          "Exterior"
         ]
        ]
       }
      ]
     },
     {
      "c": "S3.4",
      "p": "¿En qué meses?",
      "partes": [
       {
        "k": "S3.4",
        "t": "meses"
       }
      ]
     },
     {
      "c": "S3.5",
      "p": "¿Cuánto ganó en un mes normal?",
      "partes": [
       {
        "k": "S3.5",
        "t": "num",
        "u": "USD/mes"
       }
      ]
     },
     {
      "c": "S3.6",
      "p": "¿Cuánto gastó al mes en transporte, comida y estadía para ese trabajo?",
      "partes": [
       {
        "k": "S3.6",
        "t": "num",
        "u": "USD/mes"
       }
      ]
     },
     {
      "c": "S3.7",
      "p": "En los últimos 12 meses, ¿cuánto dinero aportó al hogar?",
      "partes": [
       {
        "k": "S3.7",
        "t": "num",
        "u": "USD"
       }
      ]
     }
    ],
    "add": "Agregar miembro"
   }
  },
  {
   "c": "S4",
   "m": "S",
   "t": "Trabajo contratado",
   "u": "Una fila por tipo de trabajador.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "S4.1",
      "p": "Tipo de trabajador.",
      "partes": [
       {
        "k": "S4.1",
        "t": "one",
        "o": [
         [
          "1",
          "Permanente"
         ],
         [
          "2",
          "Ocasional"
         ]
        ]
       }
      ]
     },
     {
      "c": "S4.2",
      "p": "¿Cuántos hombres contrató?",
      "partes": [
       {
        "k": "S4.2",
        "t": "num",
        "u": "personas"
       }
      ]
     },
     {
      "c": "S4.3",
      "p": "¿Cuántas mujeres contrató?",
      "partes": [
       {
        "k": "S4.3",
        "t": "num",
        "u": "personas"
       }
      ]
     },
     {
      "c": "S4.4",
      "p": "En total, ¿cuántos jornales pagó en los últimos 12 meses?",
      "partes": [
       {
        "k": "S4.4",
        "t": "num",
        "u": "jornales"
       }
      ]
     },
     {
      "c": "S4.5",
      "p": "¿Cuánto pagó por jornal, incluida la comida si la dio?",
      "partes": [
       {
        "k": "S4.5",
        "t": "num",
        "u": "USD/jornal"
       }
      ]
     }
    ],
    "add": "Agregar tipo de trabajador"
   }
  },
  {
   "c": "S5",
   "m": "S",
   "t": "Transferencias",
   "u": "Una fila por tipo de transferencia recibida en los últimos 12 meses.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "S5.1",
      "p": "Tipo.",
      "partes": [
       {
        "k": "S5.1",
        "t": "one",
        "o": [
         [
          "1",
          "Bono de Desarrollo Humano"
         ],
         [
          "2",
          "Pensión de adultos mayores o de discapacidad"
         ],
         [
          "3",
          "Jubilación (IESS o Seguro Social Campesino)"
         ],
         [
          "4",
          "Remesas del exterior"
         ],
         [
          "5",
          "Otra"
         ]
        ]
       }
      ]
     },
     {
      "c": "S5.2",
      "p": "¿Cuánto recibe al mes?",
      "partes": [
       {
        "k": "S5.2",
        "t": "num",
        "u": "USD/mes"
       }
      ]
     },
     {
      "c": "S5.3",
      "p": "¿Cuántos meses lo recibió?",
      "partes": [
       {
        "k": "S5.3",
        "t": "num",
        "u": "meses",
        "max": 12
       }
      ]
     }
    ],
    "add": "Agregar transferencia"
   }
  },
  {
   "c": "S6",
   "m": "S",
   "t": "Vivienda y servicios",
   "u": "Una vez por hogar.",
   "once": [
    {
     "c": "S6.1",
     "p": "¿De dónde obtiene el agua para tomar?",
     "partes": [
      {
       "k": "S6.1",
       "t": "one",
       "o": [
        [
         "1",
         "Red pública"
        ],
        [
         "2",
         "Junta de agua (entubada)"
        ],
        [
         "3",
         "Pozo"
        ],
        [
         "4",
         "Río, vertiente o acequia"
        ],
        [
         "5",
         "Otra"
        ]
       ]
      }
     ]
    },
    {
     "c": "S6.2",
     "p": "¿Cómo elimina las aguas servidas del baño?",
     "partes": [
      {
       "k": "S6.2",
       "t": "one",
       "o": [
        [
         "1",
         "Alcantarillado"
        ],
        [
         "2",
         "Pozo séptico"
        ],
        [
         "3",
         "Pozo ciego"
        ],
        [
         "4",
         "Letrina"
        ],
        [
         "5",
         "No tiene"
        ]
       ]
      }
     ]
    },
    {
     "c": "S6.3",
     "p": "¿Tiene luz eléctrica?",
     "partes": [
      {
       "k": "S6.3",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "S6.4",
     "p": "¿Tiene internet en el hogar o en el celular?",
     "partes": [
      {
       "k": "S6.4",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "S6.5",
     "p": "¿Algún miembro tiene seguro de salud?",
     "partes": [
      {
       "k": "S6.5",
       "t": "one",
       "o": [
        [
         "1",
         "IESS"
        ],
        [
         "2",
         "Seguro Social Campesino"
        ],
        [
         "3",
         "Privado"
        ],
        [
         "4",
         "Ninguno"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "S7",
   "m": "S",
   "t": "Decisiones",
   "u": "Una respuesta por decisión.",
   "once": [
    {
     "c": "S7.1",
     "p": "¿Quién decide qué sembrar y qué animales criar?",
     "partes": [
      {
       "k": "S7.1",
       "t": "one",
       "o": [
        [
         "1",
         "Un hombre solo"
        ],
        [
         "2",
         "Una mujer sola"
        ],
        [
         "3",
         "Hombre y mujer juntos"
        ],
        [
         "4",
         "Otro miembro"
        ]
       ]
      }
     ]
    },
    {
     "c": "S7.2",
     "p": "¿Quién decide qué vender y cuánto?",
     "partes": [
      {
       "k": "S7.2",
       "t": "one",
       "o": [
        [
         "1",
         "Un hombre solo"
        ],
        [
         "2",
         "Una mujer sola"
        ],
        [
         "3",
         "Hombre y mujer juntos"
        ],
        [
         "4",
         "Otro miembro"
        ]
       ]
      }
     ]
    },
    {
     "c": "S7.3",
     "p": "¿Quién decide en qué se usa el dinero de la finca?",
     "partes": [
      {
       "k": "S7.3",
       "t": "one",
       "o": [
        [
         "1",
         "Un hombre solo"
        ],
        [
         "2",
         "Una mujer sola"
        ],
        [
         "3",
         "Hombre y mujer juntos"
        ],
        [
         "4",
         "Otro miembro"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "A1",
   "m": "A",
   "t": "Tenencia de la tierra",
   "u": "Una fila por forma de tenencia. Si la familia usa una unidad local (cuadra, solar), anotar su equivalencia en m².",
   "once": [
    {
     "c": "A1.1",
     "p": "Superficie propia con escritura.",
     "partes": [
      {
       "k": "A1.1",
       "t": "num",
       "u": "ha"
      }
     ]
    },
    {
     "c": "A1.2",
     "p": "Superficie propia sin escritura.",
     "partes": [
      {
       "k": "A1.2",
       "t": "num",
       "u": "ha"
      }
     ]
    },
    {
     "c": "A1.3",
     "p": "Superficie arrendada y pago anual.",
     "partes": [
      {
       "k": "A1.3_ha",
       "t": "num",
       "u": "ha",
       "l": "Superficie"
      },
      {
       "k": "A1.3_usd",
       "t": "num",
       "u": "USD/año",
       "l": "Pago anual"
      }
     ]
    },
    {
     "c": "A1.4",
     "p": "Superficie al partir y parte de la cosecha que entrega.",
     "partes": [
      {
       "k": "A1.4_ha",
       "t": "num",
       "u": "ha",
       "l": "Superficie"
      },
      {
       "k": "A1.4_pct",
       "t": "num",
       "u": "%",
       "l": "Parte de la cosecha",
       "max": 100
      }
     ]
    },
    {
     "c": "A1.5",
     "p": "Superficie comunal o prestada.",
     "partes": [
      {
       "k": "A1.5",
       "t": "num",
       "u": "ha"
      }
     ]
    },
    {
     "c": "A1.6",
     "p": "¿Cuánto pagó de impuesto predial en el último año?",
     "partes": [
      {
       "k": "A1.6",
       "t": "num",
       "u": "USD"
      }
     ]
    }
   ]
  },
  {
   "c": "A2",
   "m": "A",
   "t": "Parcelas",
   "u": "Una fila por parcela. Medir con GPS durante el recorrido siempre que se pueda.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A2.1",
      "p": "Número de parcela.",
      "partes": [
       {
        "k": "A2.1",
        "t": "num",
        "u": "",
        "step": "1"
       }
      ]
     },
     {
      "c": "A2.2",
      "p": "Superficie.",
      "partes": [
       {
        "k": "A2.2",
        "t": "num",
        "u": "ha",
        "l": "Superficie"
       },
       {
        "k": "A2.2_med",
        "t": "one",
        "o": [
         [
          "1",
          "GPS"
         ],
         [
          "2",
          "Declarada"
         ]
        ],
        "l": "Forma de medición"
       }
      ]
     },
     {
      "c": "A2.3",
      "p": "Uso principal en los últimos 12 meses.",
      "partes": [
       {
        "k": "A2.3",
        "t": "one",
        "o": [
         [
          "1",
          "Cultivo permanente"
         ],
         [
          "2",
          "Cultivo transitorio y barbecho"
         ],
         [
          "3",
          "Descanso"
         ],
         [
          "4",
          "Pasto cultivado"
         ],
         [
          "5",
          "Pasto natural"
         ],
         [
          "6",
          "Páramo"
         ],
         [
          "7",
          "Monte o bosque"
         ],
         [
          "8",
          "Otros usos"
         ]
        ]
       }
      ]
     },
     {
      "c": "A2.4",
      "p": "¿Tiene riego?",
      "partes": [
       {
        "k": "A2.4",
        "t": "one",
        "o": [
         [
          "1",
          "Sí"
         ],
         [
          "2",
          "No"
         ]
        ]
       }
      ]
     },
     {
      "c": "A2.5",
      "p": "Pendiente.",
      "partes": [
       {
        "k": "A2.5",
        "t": "one",
        "o": [
         [
          "1",
          "Plana"
         ],
         [
          "2",
          "Ondulada"
         ],
         [
          "3",
          "Inclinada"
         ],
         [
          "4",
          "Muy inclinada"
         ]
        ]
       }
      ]
     },
     {
      "c": "A2.6",
      "p": "Tenencia.",
      "partes": [
       {
        "k": "A2.6",
        "t": "one",
        "o": [
         [
          "1",
          "Propia con escritura"
         ],
         [
          "2",
          "Propia sin escritura"
         ],
         [
          "3",
          "Arrendada"
         ],
         [
          "4",
          "Al partir"
         ],
         [
          "5",
          "Comunal o prestada"
         ]
        ]
       }
      ]
     }
    ],
    "add": "Agregar parcela"
   }
  },
  {
   "c": "A3",
   "m": "A",
   "t": "Cultivos y secuencias",
   "u": "Una fila por cultivo y parcela.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A3.1",
      "p": "Parcela.",
      "partes": [
       {
        "k": "A3.1",
        "t": "ref",
        "de": "A2"
       }
      ]
     },
     {
      "c": "A3.2",
      "p": "Cultivo.",
      "partes": [
       {
        "k": "A3.2",
        "t": "text",
        "ph": "Nombre del cultivo"
       }
      ]
     },
     {
      "c": "A3.3",
      "p": "Superficie sembrada en cada ciclo.",
      "partes": [
       {
        "k": "A3.3",
        "t": "num",
        "u": "ha"
       }
      ]
     },
     {
      "c": "A3.4",
      "p": "Ciclos o siembras en los últimos 12 meses.",
      "partes": [
       {
        "k": "A3.4",
        "t": "num",
        "u": "ciclos"
       }
      ]
     },
     {
      "c": "A3.5",
      "p": "¿Está solo o asociado con otro cultivo?",
      "partes": [
       {
        "k": "A3.5",
        "t": "one",
        "o": [
         [
          "1",
          "Solo"
         ],
         [
          "2",
          "Asociado"
         ]
        ]
       }
      ]
     },
     {
      "c": "A3.6",
      "p": "¿Qué uso tuvo la parcela en cada uno de los tres años anteriores?",
      "partes": [
       {
        "k": "A3.6_1",
        "t": "one",
        "o": [
         [
          "1",
          "Cultivo permanente"
         ],
         [
          "2",
          "Cultivo transitorio y barbecho"
         ],
         [
          "3",
          "Descanso"
         ],
         [
          "4",
          "Pasto cultivado"
         ],
         [
          "5",
          "Pasto natural"
         ],
         [
          "6",
          "Páramo"
         ],
         [
          "7",
          "Monte o bosque"
         ],
         [
          "8",
          "Otros usos"
         ]
        ],
        "l": "Hace 1 año"
       },
       {
        "k": "A3.6_2",
        "t": "one",
        "o": [
         [
          "1",
          "Cultivo permanente"
         ],
         [
          "2",
          "Cultivo transitorio y barbecho"
         ],
         [
          "3",
          "Descanso"
         ],
         [
          "4",
          "Pasto cultivado"
         ],
         [
          "5",
          "Pasto natural"
         ],
         [
          "6",
          "Páramo"
         ],
         [
          "7",
          "Monte o bosque"
         ],
         [
          "8",
          "Otros usos"
         ]
        ],
        "l": "Hace 2 años"
       },
       {
        "k": "A3.6_3",
        "t": "one",
        "o": [
         [
          "1",
          "Cultivo permanente"
         ],
         [
          "2",
          "Cultivo transitorio y barbecho"
         ],
         [
          "3",
          "Descanso"
         ],
         [
          "4",
          "Pasto cultivado"
         ],
         [
          "5",
          "Pasto natural"
         ],
         [
          "6",
          "Páramo"
         ],
         [
          "7",
          "Monte o bosque"
         ],
         [
          "8",
          "Otros usos"
         ]
        ],
        "l": "Hace 3 años"
       }
      ]
     }
    ],
    "add": "Agregar cultivo"
   }
  },
  {
   "c": "A4",
   "m": "A",
   "t": "Calendario de labores",
   "u": "Una fila por labor de los tres cultivos con mayor superficie.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A4.1",
      "p": "Cultivo.",
      "partes": [
       {
        "k": "A4.1",
        "t": "ref",
        "de": "A3"
       }
      ]
     },
     {
      "c": "A4.2",
      "p": "Labor.",
      "partes": [
       {
        "k": "A4.2",
        "t": "one",
        "o": [
         [
          "1",
          "Preparación del suelo"
         ],
         [
          "2",
          "Siembra"
         ],
         [
          "3",
          "Abonamiento"
         ],
         [
          "4",
          "Deshierba o aporque"
         ],
         [
          "5",
          "Riego"
         ],
         [
          "6",
          "Aplicación de agroquímicos"
         ],
         [
          "7",
          "Cosecha"
         ],
         [
          "8",
          "Poscosecha y venta"
         ]
        ]
       }
      ]
     },
     {
      "c": "A4.3",
      "p": "¿En qué meses?",
      "partes": [
       {
        "k": "A4.3",
        "t": "meses"
       }
      ]
     },
     {
      "c": "A4.4",
      "p": "Jornales de hombres de la familia.",
      "partes": [
       {
        "k": "A4.4",
        "t": "num",
        "u": "jornales/ciclo"
       }
      ]
     },
     {
      "c": "A4.5",
      "p": "Jornales de mujeres de la familia.",
      "partes": [
       {
        "k": "A4.5",
        "t": "num",
        "u": "jornales/ciclo"
       }
      ]
     },
     {
      "c": "A4.6",
      "p": "Jornales contratados.",
      "partes": [
       {
        "k": "A4.6",
        "t": "num",
        "u": "jornales/ciclo"
       }
      ]
     },
     {
      "c": "A4.7",
      "p": "Jornales de minga o cambiamanos.",
      "partes": [
       {
        "k": "A4.7",
        "t": "num",
        "u": "jornales/ciclo"
       }
      ]
     },
     {
      "c": "A4.8",
      "p": "Tracción usada.",
      "partes": [
       {
        "k": "A4.8",
        "t": "one",
        "o": [
         [
          "1",
          "Manual"
         ],
         [
          "2",
          "Yunta"
         ],
         [
          "3",
          "Tractor"
         ],
         [
          "4",
          "Motocultor"
         ]
        ]
       }
      ]
     }
    ],
    "add": "Agregar labor"
   }
  },
  {
   "c": "A5",
   "m": "A",
   "t": "Producción y destino de los cultivos",
   "u": "Una fila por cultivo. Anotar la unidad local y cuántos kilos tiene; si es posible, pesar una unidad.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A5.1",
      "p": "Cultivo.",
      "partes": [
       {
        "k": "A5.1",
        "t": "ref",
        "de": "A3"
       }
      ]
     },
     {
      "c": "A5.2",
      "p": "¿Cuánto cosechó en los últimos 12 meses?",
      "partes": [
       {
        "k": "A5.2",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "A5.2_u",
        "t": "one",
        "o": [
         [
          "1",
          "kg"
         ],
         [
          "2",
          "libra"
         ],
         [
          "3",
          "arroba"
         ],
         [
          "4",
          "quintal"
         ],
         [
          "5",
          "saco"
         ],
         [
          "6",
          "caja"
         ],
         [
          "7",
          "atado"
         ],
         [
          "8",
          "unidad"
         ]
        ],
        "l": "Unidad"
       },
       {
        "k": "A5.2_kg",
        "t": "num",
        "u": "kg",
        "l": "Kilos por unidad"
       }
      ]
     },
     {
      "c": "A5.3",
      "p": "¿Cuánto vendió?",
      "partes": [
       {
        "k": "A5.3",
        "t": "num",
        "u": "",
        "l": "Cantidad en la misma unidad"
       }
      ]
     },
     {
      "c": "A5.4",
      "p": "¿A qué precio vendió, en promedio?",
      "partes": [
       {
        "k": "A5.4",
        "t": "num",
        "u": "USD/unidad"
       }
      ]
     },
     {
      "c": "A5.5",
      "p": "¿Cuánto consumió la familia?",
      "partes": [
       {
        "k": "A5.5",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A5.6",
      "p": "¿Cuánto guardó como semilla?",
      "partes": [
       {
        "k": "A5.6",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A5.7",
      "p": "¿Cuánto dio a sus animales?",
      "partes": [
       {
        "k": "A5.7",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A5.8",
      "p": "¿Cuánto entregó como pago al dueño de la tierra y cuánto a trabajadores?",
      "partes": [
       {
        "k": "A5.8_rt",
        "t": "num",
        "u": "",
        "l": "Al dueño de la tierra"
       },
       {
        "k": "A5.8_j",
        "t": "num",
        "u": "",
        "l": "A trabajadores"
       }
      ]
     },
     {
      "c": "A5.9",
      "p": "¿Cuánto destinó a fiestas, regalos o compromisos comunitarios?",
      "partes": [
       {
        "k": "A5.9",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A5.10",
      "p": "¿Cuánto se perdió después de cosechar?",
      "partes": [
       {
        "k": "A5.10",
        "t": "num",
        "u": ""
       }
      ]
     }
    ],
    "add": "Agregar cultivo"
   }
  },
  {
   "c": "A6",
   "m": "A",
   "t": "Hato y movimientos",
   "u": "Una fila por especie y categoría: 1 vacas en producción, 2 vacas secas, 3 vaconas, 4 terneros, 5 toros, 6 porcinos reproductores, 7 porcinos de engorde, 8 ovinos, 9 caprinos, 10 caballos, 11 mulas, 12 asnos, 13 gallinas, 14 pollos de engorde, 15 otras aves, 16 cuyes, 17 conejos. Si la familia no tiene animales hoy ni los tuvo hace 12 meses, pasar a A10 y omitir A7 a A9 y E10.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A6.0",
      "p": "Especie y categoría.",
      "partes": [
       {
        "k": "A6.0",
        "t": "one",
        "o": [
         [
          "1",
          "Vacas en producción"
         ],
         [
          "2",
          "Vacas secas"
         ],
         [
          "3",
          "Vaconas"
         ],
         [
          "4",
          "Terneros"
         ],
         [
          "5",
          "Toros"
         ],
         [
          "6",
          "Porcinos reproductores"
         ],
         [
          "7",
          "Porcinos de engorde"
         ],
         [
          "8",
          "Ovinos"
         ],
         [
          "9",
          "Caprinos"
         ],
         [
          "10",
          "Caballos"
         ],
         [
          "11",
          "Mulas"
         ],
         [
          "12",
          "Asnos"
         ],
         [
          "13",
          "Gallinas"
         ],
         [
          "14",
          "Pollos de engorde"
         ],
         [
          "15",
          "Otras aves"
         ],
         [
          "16",
          "Cuyes"
         ],
         [
          "17",
          "Conejos"
         ]
        ]
       }
      ]
     },
     {
      "c": "A6.1",
      "p": "¿Cuántos tiene hoy?",
      "partes": [
       {
        "k": "A6.1",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A6.2",
      "p": "¿Cuánto vale hoy uno de ellos?",
      "partes": [
       {
        "k": "A6.2",
        "t": "num",
        "u": "USD/cabeza"
       }
      ]
     },
     {
      "c": "A6.3",
      "p": "¿Cuántos tenía hace 12 meses?",
      "partes": [
       {
        "k": "A6.3",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A6.4",
      "p": "¿Cuántos nacieron?",
      "partes": [
       {
        "k": "A6.4",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A6.5",
      "p": "¿Cuántos compró y cuánto pagó en total?",
      "partes": [
       {
        "k": "A6.5_n",
        "t": "num",
        "u": "",
        "l": "Número"
       },
       {
        "k": "A6.5_usd",
        "t": "num",
        "u": "USD",
        "l": "Total pagado"
       }
      ]
     },
     {
      "c": "A6.6",
      "p": "¿Cuántos vendió y cuánto recibió en total?",
      "partes": [
       {
        "k": "A6.6_n",
        "t": "num",
        "u": "",
        "l": "Número"
       },
       {
        "k": "A6.6_usd",
        "t": "num",
        "u": "USD",
        "l": "Total recibido"
       }
      ]
     },
     {
      "c": "A6.7",
      "p": "¿Cuántos consumió la familia?",
      "partes": [
       {
        "k": "A6.7",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A6.8",
      "p": "¿Cuántos murieron o le robaron?",
      "partes": [
       {
        "k": "A6.8",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A6.9",
      "p": "¿Cuántos regaló o recibió de regalo?",
      "partes": [
       {
        "k": "A6.9",
        "t": "num",
        "u": "",
        "l": "Regalados (−) o recibidos (+)",
        "min": null
       }
      ]
     }
    ],
    "add": "Agregar categoría"
   }
  },
  {
   "c": "A7",
   "m": "A",
   "t": "Parámetros zootécnicos",
   "u": "Una fila por especie con hembras reproductoras.",
   "si": "animales",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A7.0",
      "p": "Especie.",
      "nota": "Identifica la fila.",
      "partes": [
       {
        "k": "A7.0",
        "t": "one",
        "o": [
         [
          "1",
          "Bovinos"
         ],
         [
          "2",
          "Porcinos"
         ],
         [
          "3",
          "Ovinos"
         ],
         [
          "4",
          "Caprinos"
         ],
         [
          "5",
          "Equinos"
         ],
         [
          "6",
          "Aves"
         ],
         [
          "7",
          "Cuyes"
         ],
         [
          "8",
          "Conejos"
         ]
        ]
       }
      ]
     },
     {
      "c": "A7.1",
      "p": "¿A qué edad tienen el primer parto o la primera postura?",
      "partes": [
       {
        "k": "A7.1",
        "t": "num",
        "u": "meses"
       }
      ]
     },
     {
      "c": "A7.2",
      "p": "¿Cada cuántos meses paren?",
      "partes": [
       {
        "k": "A7.2",
        "t": "num",
        "u": "meses"
       }
      ]
     },
     {
      "c": "A7.3",
      "p": "¿Cuántos partos tienen antes de venderlas o descartarlas?",
      "partes": [
       {
        "k": "A7.3",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A7.4",
      "p": "¿Cuántas crías nacen vivas por parto?",
      "partes": [
       {
        "k": "A7.4",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A7.5",
      "p": "De cada 10 crías, ¿cuántas mueren antes del destete?",
      "partes": [
       {
        "k": "A7.5",
        "t": "num",
        "u": "de 10",
        "max": 10
       }
      ]
     },
     {
      "c": "A7.6",
      "p": "¿Cuántos meses se ordeña cada vaca por parto?",
      "partes": [
       {
        "k": "A7.6",
        "t": "num",
        "u": "meses"
       }
      ]
     },
     {
      "c": "A7.7",
      "p": "¿Cuántos litros da una vaca al día, en promedio?",
      "partes": [
       {
        "k": "A7.7",
        "t": "num",
        "u": "L/día"
       }
      ]
     }
    ],
    "add": "Agregar especie"
   }
  },
  {
   "c": "A8",
   "m": "A",
   "t": "Productos de los animales",
   "u": "Una fila por producto.",
   "si": "animales",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A8.1",
      "p": "Producto.",
      "partes": [
       {
        "k": "A8.1",
        "t": "one",
        "o": [
         [
          "1",
          "Leche"
         ],
         [
          "2",
          "Queso o quesillo"
         ],
         [
          "3",
          "Huevos"
         ],
         [
          "4",
          "Lana"
         ],
         [
          "5",
          "Estiércol vendido"
         ],
         [
          "6",
          "Otro"
         ]
        ]
       }
      ]
     },
     {
      "c": "A8.2",
      "p": "¿Cuánto produjo en los últimos 12 meses?",
      "partes": [
       {
        "k": "A8.2",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "A8.2_u",
        "t": "text",
        "l": "Unidad local"
       },
       {
        "k": "A8.2_eq",
        "t": "num",
        "u": "",
        "l": "Equivalencia en L, kg o unidades"
       }
      ]
     },
     {
      "c": "A8.3",
      "p": "¿Cuánto vendió y a qué precio?",
      "partes": [
       {
        "k": "A8.3",
        "t": "num",
        "u": "",
        "l": "Cantidad vendida"
       },
       {
        "k": "A8.3_p",
        "t": "num",
        "u": "USD/unidad",
        "l": "Precio"
       }
      ]
     },
     {
      "c": "A8.4",
      "p": "¿Cuánto consumió la familia?",
      "partes": [
       {
        "k": "A8.4",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "A8.5",
      "p": "¿Cuánto usó en la finca (por ejemplo, leche para terneros)?",
      "partes": [
       {
        "k": "A8.5",
        "t": "num",
        "u": ""
       }
      ]
     }
    ],
    "add": "Agregar producto"
   }
  },
  {
   "c": "A9",
   "m": "A",
   "t": "Forraje y potrero de referencia",
   "u": "Una vez por finca con ganado. El potrero se elige durante el recorrido.",
   "si": "animales",
   "once": [
    {
     "c": "A9.1",
     "p": "¿En qué meses falta pasto o forraje?",
     "partes": [
      {
       "k": "A9.1",
       "t": "meses"
      }
     ]
    },
    {
     "c": "A9.2",
     "p": "¿Qué hace cuando falta?",
     "nota": "Varias respuestas.",
     "partes": [
      {
       "k": "A9.2",
       "t": "multi",
       "o": [
        [
         "1",
         "Compra forraje o balanceado"
        ],
        [
         "2",
         "Arrienda pasto"
        ],
        [
         "3",
         "Vende animales"
        ],
        [
         "4",
         "Usa rastrojos"
        ],
        [
         "5",
         "Nada"
        ]
       ]
      }
     ]
    },
    {
     "c": "A9.3",
     "p": "Superficie del potrero de referencia.",
     "partes": [
      {
       "k": "A9.3",
       "t": "num",
       "u": "ha"
      }
     ]
    },
    {
     "c": "A9.4",
     "p": "¿Cuántas veces al año se pastorea o se corta?",
     "partes": [
      {
       "k": "A9.4",
       "t": "num",
       "u": "veces/año"
      }
     ]
    },
    {
     "c": "A9.5",
     "p": "¿Cuántos animales adultos entran cada vez?",
     "partes": [
      {
       "k": "A9.5",
       "t": "num",
       "u": "animales"
      }
     ]
    },
    {
     "c": "A9.6",
     "p": "¿En cuántos días terminan el pasto?",
     "partes": [
      {
       "k": "A9.6",
       "t": "num",
       "u": "días"
      }
     ]
    }
   ]
  },
  {
   "c": "A10",
   "m": "A",
   "t": "Insumos y servicios",
   "u": "Últimos 12 meses. Fertilizantes y plaguicidas se toman de T5 a T7 y no se vuelven a preguntar.",
   "once": [
    {
     "c": "A10.1",
     "p": "Semillas y plántulas compradas.",
     "partes": [
      {
       "k": "A10.1",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.2",
     "p": "Abonos orgánicos comprados.",
     "partes": [
      {
       "k": "A10.2_kg",
       "t": "num",
       "u": "kg"
      },
      {
       "k": "A10.2_usd",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.3",
     "p": "Balanceado y forraje comprados.",
     "partes": [
      {
       "k": "A10.3_kg",
       "t": "num",
       "u": "kg"
      },
      {
       "k": "A10.3_usd",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.4",
     "p": "Sal mineral, vacunas, medicinas y servicios veterinarios.",
     "partes": [
      {
       "k": "A10.4",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.5",
     "p": "Gasolina o diésel para la finca.",
     "partes": [
      {
       "k": "A10.5_l",
       "t": "num",
       "u": "L"
      },
      {
       "k": "A10.5_usd",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.6",
     "p": "Plásticos, fundas, cajas y otros materiales.",
     "partes": [
      {
       "k": "A10.6",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.7",
     "p": "Alquiler de tractor o motocultor.",
     "partes": [
      {
       "k": "A10.7_h",
       "t": "num",
       "u": "horas"
      },
      {
       "k": "A10.7_usd",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.8",
     "p": "Alquiler de yunta.",
     "partes": [
      {
       "k": "A10.8_d",
       "t": "num",
       "u": "días"
      },
      {
       "k": "A10.8_usd",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.9",
     "p": "Transporte de la cosecha y de los insumos.",
     "partes": [
      {
       "k": "A10.9",
       "t": "num",
       "u": "USD"
      }
     ]
    },
    {
     "c": "A10.10",
     "p": "Tarifa de riego.",
     "partes": [
      {
       "k": "A10.10",
       "t": "num",
       "u": "USD"
      }
     ]
    }
   ]
  },
  {
   "c": "A11",
   "m": "A",
   "t": "Mercado",
   "u": "Una fila por cada uno de los tres productos con más ventas.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A11.1",
      "p": "Producto.",
      "partes": [
       {
        "k": "A11.1",
        "t": "ref",
        "de": [
         "A3",
         "A8"
        ]
       }
      ]
     },
     {
      "c": "A11.2",
      "p": "¿Dónde o a quién vende la mayor parte?",
      "partes": [
       {
        "k": "A11.2",
        "t": "one",
        "o": [
         [
          "1",
          "Feria o mercado de Cuenca, directo"
         ],
         [
          "2",
          "Intermediario en la finca"
         ],
         [
          "3",
          "Intermediario en el mercado"
         ],
         [
          "4",
          "Asociación o feria agroecológica"
         ],
         [
          "5",
          "Empresa o centro de acopio"
         ],
         [
          "6",
          "Otro"
         ]
        ]
       }
      ]
     },
     {
      "c": "A11.3",
      "p": "¿Por qué vende ahí?",
      "partes": [
       {
        "k": "A11.3",
        "t": "one",
        "o": [
         [
          "1",
          "Mejor precio"
         ],
         [
          "2",
          "Pago inmediato"
         ],
         [
          "3",
          "Cercanía o transporte"
         ],
         [
          "4",
          "Compra todo el volumen"
         ],
         [
          "5",
          "No tiene otra opción"
         ]
        ]
       }
      ]
     }
    ],
    "add": "Agregar producto",
    "max": 3
   }
  },
  {
   "c": "A12",
   "m": "A",
   "t": "Trayectoria de la familia",
   "u": "Dotación inicial una vez; luego una fila por evento.",
   "once": [
    {
     "c": "A12.1",
     "p": "¿En qué año se formó el hogar?",
     "partes": [
      {
       "k": "A12.1",
       "t": "num",
       "u": "",
       "step": "1",
       "ph": "Año"
      }
     ]
    },
    {
     "c": "A12.2",
     "p": "¿Con cuánta tierra y cuántos bovinos empezó?",
     "partes": [
      {
       "k": "A12.2_ha",
       "t": "num",
       "u": "ha",
       "l": "Tierra"
      },
      {
       "k": "A12.2_bov",
       "t": "num",
       "u": "bovinos",
       "l": "Bovinos"
      }
     ]
    }
   ],
   "rep": {
    "q": [
     {
      "c": "A12.3",
      "p": "Desde entonces, ¿qué compró, heredó, vendió, empezó o dejó?",
      "partes": [
       {
        "k": "A12.3_anio",
        "t": "num",
        "u": "",
        "l": "Año",
        "step": "1"
       },
       {
        "k": "A12.3",
        "t": "one",
        "o": [
         [
          "1",
          "Compra de tierra"
         ],
         [
          "2",
          "Venta de tierra"
         ],
         [
          "3",
          "Herencia"
         ],
         [
          "4",
          "Compra de ganado"
         ],
         [
          "5",
          "Venta de ganado por necesidad"
         ],
         [
          "6",
          "Compra de equipo o invernadero"
         ],
         [
          "7",
          "Nuevo cultivo o crianza"
         ],
         [
          "8",
          "Abandono de cultivo o crianza"
         ]
        ],
        "l": "Evento"
       },
       {
        "k": "A12.3_cant",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       }
      ]
     }
    ],
    "add": "Agregar evento"
   }
  },
  {
   "c": "A13",
   "m": "A",
   "t": "Liquidez",
   "u": "Una vez por finca.",
   "once": [
    {
     "c": "A13.1",
     "p": "¿En qué meses entra más dinero?",
     "partes": [
      {
       "k": "A13.1",
       "t": "meses"
      }
     ]
    },
    {
     "c": "A13.2",
     "p": "¿En qué meses tiene los mayores gastos?",
     "partes": [
      {
       "k": "A13.2",
       "t": "meses"
      }
     ]
    },
    {
     "c": "A13.3",
     "p": "Cuando falta dinero, ¿qué hace primero?",
     "partes": [
      {
       "k": "A13.3",
       "t": "one",
       "o": [
        [
         "1",
         "Vende animales menores"
        ],
        [
         "2",
         "Vende ganado mayor"
        ],
        [
         "3",
         "Crédito formal"
        ],
        [
         "4",
         "Préstamo informal (chulco)"
        ],
        [
         "5",
         "Préstamo de familiares"
        ],
        [
         "6",
         "Trabajo asalariado o migración"
        ],
        [
         "7",
         "Reduce gastos"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "A14",
   "m": "A",
   "t": "Precios y cantidades en dos años",
   "u": "Una fila por cada uno de los tres productos y los tres insumos principales.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "A14.1",
      "p": "Producto o insumo.",
      "partes": [
       {
        "k": "A14.1",
        "t": "text",
        "ph": "Producto o insumo"
       }
      ]
     },
     {
      "c": "A14.2",
      "p": "Cantidad y precio en los últimos 12 meses.",
      "partes": [
       {
        "k": "A14.2",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "A14.2_p",
        "t": "num",
        "u": "USD/unidad",
        "l": "Precio"
       }
      ]
     },
     {
      "c": "A14.3",
      "p": "Cantidad y precio en los 12 meses anteriores.",
      "partes": [
       {
        "k": "A14.3",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "A14.3_p",
        "t": "num",
        "u": "USD/unidad",
        "l": "Precio"
       }
      ]
     }
    ],
    "add": "Agregar producto o insumo",
    "max": 6
   }
  },
  {
   "c": "T1",
   "m": "T",
   "t": "Equipos e instalaciones",
   "u": "Una fila por tipo de equipo.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "T1.1",
      "p": "Tipo.",
      "partes": [
       {
        "k": "T1.1",
        "t": "one",
        "o": [
         [
          "1",
          "Bomba de mochila"
         ],
         [
          "2",
          "Motobomba"
         ],
         [
          "3",
          "Riego por aspersión o goteo"
         ],
         [
          "4",
          "Invernadero"
         ],
         [
          "5",
          "Establo o galpón"
         ],
         [
          "6",
          "Ordeñadora"
         ],
         [
          "7",
          "Tractor o motocultor"
         ],
         [
          "8",
          "Herramientas manuales (conjunto)"
         ],
         [
          "9",
          "Vehículo"
         ],
         [
          "10",
          "Otro"
         ]
        ]
       }
      ]
     },
     {
      "c": "T1.2",
      "p": "Cantidad.",
      "partes": [
       {
        "k": "T1.2",
        "t": "num",
        "u": ""
       }
      ]
     },
     {
      "c": "T1.3",
      "p": "¿Cuánto vale hoy cada uno?",
      "partes": [
       {
        "k": "T1.3",
        "t": "num",
        "u": "USD"
       }
      ]
     },
     {
      "c": "T1.4",
      "p": "¿Cuántos años más le durará?",
      "partes": [
       {
        "k": "T1.4",
        "t": "num",
        "u": "años"
       }
      ]
     }
    ],
    "add": "Agregar equipo"
   }
  },
  {
   "c": "T2",
   "m": "T",
   "t": "Tracción",
   "u": "Una vez por finca.",
   "once": [
    {
     "c": "T2.1",
     "p": "¿Cómo prepara el suelo?",
     "partes": [
      {
       "k": "T2.1",
       "t": "one",
       "o": [
        [
         "1",
         "A mano"
        ],
        [
         "2",
         "Yunta propia"
        ],
        [
         "3",
         "Yunta alquilada"
        ],
        [
         "4",
         "Tractor propio"
        ],
        [
         "5",
         "Tractor alquilado"
        ]
       ]
      }
     ]
    },
    {
     "c": "T2.2",
     "p": "¿Cuántas horas de tractor usó en los últimos 12 meses?",
     "partes": [
      {
       "k": "T2.2",
       "t": "num",
       "u": "horas"
      }
     ]
    }
   ]
  },
  {
   "c": "T3",
   "m": "T",
   "t": "Riego",
   "u": "Una vez por finca con riego.",
   "si": "riego",
   "once": [
    {
     "c": "T3.1",
     "p": "¿De dónde viene el agua de riego?",
     "partes": [
      {
       "k": "T3.1",
       "t": "one",
       "o": [
        [
         "1",
         "Canal o acequia comunitaria"
        ],
        [
         "2",
         "Junta de riego"
        ],
        [
         "3",
         "Pozo"
        ],
        [
         "4",
         "Río o quebrada"
        ],
        [
         "5",
         "Reservorio propio"
        ]
       ]
      }
     ]
    },
    {
     "c": "T3.2",
     "p": "¿Con qué sistema riega?",
     "partes": [
      {
       "k": "T3.2",
       "t": "one",
       "o": [
        [
         "1",
         "Gravedad o surcos"
        ],
        [
         "2",
         "Aspersión"
        ],
        [
         "3",
         "Goteo"
        ],
        [
         "4",
         "Manguera"
        ]
       ]
      }
     ]
    },
    {
     "c": "T3.3",
     "p": "¿Cada cuántos días le toca el turno?",
     "partes": [
      {
       "k": "T3.3",
       "t": "num",
       "u": "días"
      }
     ]
    },
    {
     "c": "T3.4",
     "p": "¿Cuántas horas dura el turno?",
     "partes": [
      {
       "k": "T3.4",
       "t": "num",
       "u": "horas"
      }
     ]
    },
    {
     "c": "T3.5",
     "p": "segundos que tarda en llenarse un balde de 20 L en la toma.",
     "nota": "En el recorrido:",
     "partes": [
      {
       "k": "T3.5",
       "t": "num",
       "u": "s"
      }
     ]
    }
   ]
  },
  {
   "c": "T4",
   "m": "T",
   "t": "Semilla",
   "u": "Una fila por cultivo de A3.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "T4.1",
      "p": "¿De dónde obtiene la semilla?",
      "partes": [
       {
        "k": "T4.1",
        "t": "one",
        "o": [
         [
          "1",
          "Propia"
         ],
         [
          "2",
          "Intercambio con vecinos"
         ],
         [
          "3",
          "Comprada en el mercado"
         ],
         [
          "4",
          "Certificada"
         ],
         [
          "5",
          "Entregada por un proyecto"
         ]
        ]
       }
      ]
     },
     {
      "c": "T4.2",
      "p": "¿Qué variedad usa?",
      "partes": [
       {
        "k": "T4.2",
        "t": "one",
        "o": [
         [
          "1",
          "Nativa o local"
         ],
         [
          "2",
          "Mejorada"
         ]
        ]
       }
      ]
     }
    ],
    "de": "A3"
   }
  },
  {
   "c": "T5",
   "m": "T",
   "t": "Agroquímicos: producto",
   "u": "Una fila por producto usado en los últimos 12 meses. Pedir ver el envase y copiar la etiqueta. Registrar en la ficha del Anexo A.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "T5.1",
      "p": "Nombre comercial.",
      "partes": [
       {
        "k": "T5.1",
        "t": "text",
        "ph": "Texto de la etiqueta"
       }
      ]
     },
     {
      "c": "T5.2",
      "p": "Tipo.",
      "partes": [
       {
        "k": "T5.2",
        "t": "one",
        "o": [
         [
          "1",
          "Insecticida"
         ],
         [
          "2",
          "Fungicida"
         ],
         [
          "3",
          "Herbicida"
         ],
         [
          "4",
          "Fertilizante de suelo"
         ],
         [
          "5",
          "Fertilizante foliar"
         ],
         [
          "6",
          "Otro"
         ]
        ]
       }
      ]
     },
     {
      "c": "T5.3",
      "p": "Presentación.",
      "partes": [
       {
        "k": "T5.3",
        "t": "one",
        "o": [
         [
          "1",
          "Líquido"
         ],
         [
          "2",
          "Polvo"
         ],
         [
          "3",
          "Gránulo"
         ]
        ]
       }
      ]
     },
     {
      "c": "T5.4",
      "p": "Ingrediente activo.",
      "partes": [
       {
        "k": "T5.4",
        "t": "text",
        "ph": "Texto de la etiqueta"
       }
      ]
     },
     {
      "c": "T5.5",
      "p": "Concentración o fórmula.",
      "partes": [
       {
        "k": "T5.5",
        "t": "num",
        "u": "",
        "l": "Valor"
       },
       {
        "k": "T5.5_u",
        "t": "one",
        "o": [
         [
          "1",
          "g/L"
         ],
         [
          "2",
          "g/kg"
         ],
         [
          "3",
          "% p/v"
         ],
         [
          "4",
          "% p/p"
         ]
        ],
        "l": "Unidad"
       },
       {
        "k": "T5.5_npk",
        "t": "text",
        "l": "En fertilizantes, N-P-K",
        "ph": "10-30-10"
       }
      ]
     },
     {
      "c": "T5.6",
      "p": "Contenido del envase.",
      "partes": [
       {
        "k": "T5.6",
        "t": "num",
        "u": "",
        "l": "Valor"
       },
       {
        "k": "T5.6_u",
        "t": "one",
        "o": [
         [
          "1",
          "mL"
         ],
         [
          "2",
          "L"
         ],
         [
          "3",
          "g"
         ],
         [
          "4",
          "kg"
         ]
        ],
        "l": "Unidad"
       }
      ]
     }
    ],
    "add": "Agregar producto"
   }
  },
  {
   "c": "T6",
   "m": "T",
   "t": "Agroquímicos: dosis y aplicación",
   "u": "Una fila por producto y cultivo. Llenar la medida delante de la familia y medirla con la jarra o la balanza.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "T6.0",
      "p": "Producto de T5.",
      "nota": "Identifica la fila.",
      "partes": [
       {
        "k": "T6.0",
        "t": "ref",
        "de": "T5"
       }
      ]
     },
     {
      "c": "T6.1",
      "p": "¿Con qué mide el producto?",
      "partes": [
       {
        "k": "T6.1",
        "t": "one",
        "o": [
         [
          "1",
          "Tapa del envase"
         ],
         [
          "2",
          "Copa dosificadora"
         ],
         [
          "3",
          "Cuchara"
         ],
         [
          "4",
          "Jeringa"
         ],
         [
          "5",
          "Sobre o envase entero"
         ],
         [
          "6",
          "Parte del envase"
         ],
         [
          "7",
          "Otra"
         ]
        ]
       }
      ]
     },
     {
      "c": "T6.2",
      "p": "cantidad que cabe en esa medida.",
      "nota": "Medir:",
      "partes": [
       {
        "k": "T6.2",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "T6.2_u",
        "t": "one",
        "o": [
         [
          "1",
          "mL"
         ],
         [
          "2",
          "g"
         ]
        ],
        "l": "Unidad"
       }
      ]
     },
     {
      "c": "T6.3",
      "p": "¿Cuántas medidas pone por bomba o tanque?",
      "partes": [
       {
        "k": "T6.3",
        "t": "num",
        "u": "medidas"
       }
      ]
     },
     {
      "c": "T6.4",
      "p": "¿De cuántos litros es la bomba o el tanque?",
      "partes": [
       {
        "k": "T6.4",
        "t": "num",
        "u": "L"
       }
      ]
     },
     {
      "c": "T6.5",
      "p": "¿Cuántas bombas aplica cada vez?",
      "partes": [
       {
        "k": "T6.5",
        "t": "num",
        "u": "bombas"
       }
      ]
     },
     {
      "c": "T6.6",
      "p": "¿En qué cultivo?",
      "partes": [
       {
        "k": "T6.6",
        "t": "ref",
        "de": "A3"
       }
      ]
     },
     {
      "c": "T6.7",
      "p": "¿En qué superficie?",
      "partes": [
       {
        "k": "T6.7",
        "t": "num",
        "u": "ha"
       }
      ]
     },
     {
      "c": "T6.8",
      "p": "¿Cuántas veces aplica por ciclo?",
      "partes": [
       {
        "k": "T6.8",
        "t": "num",
        "u": "veces"
       }
      ]
     },
     {
      "c": "T6.9",
      "p": "¿Cuántos ciclos de ese cultivo hizo en los últimos 12 meses?",
      "partes": [
       {
        "k": "T6.9",
        "t": "num",
        "u": "ciclos"
       }
      ]
     }
    ],
    "add": "Agregar producto y cultivo"
   }
  },
  {
   "c": "T7",
   "m": "T",
   "t": "Agroquímicos: compras y existencias",
   "u": "Una fila por producto de T5.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "T7.1",
      "p": "¿Cuántos envases compró en los últimos 12 meses?",
      "partes": [
       {
        "k": "T7.1",
        "t": "num",
        "u": "envases"
       }
      ]
     },
     {
      "c": "T7.2",
      "p": "¿Cuánto pagó por envase?",
      "partes": [
       {
        "k": "T7.2",
        "t": "num",
        "u": "USD"
       }
      ]
     },
     {
      "c": "T7.3",
      "p": "¿Cuánto producto tenía guardado hace 12 meses?",
      "partes": [
       {
        "k": "T7.3",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "T7.3_u",
        "t": "one",
        "o": [
         [
          "1",
          "mL"
         ],
         [
          "2",
          "g"
         ]
        ],
        "l": "Unidad"
       }
      ]
     },
     {
      "c": "T7.4",
      "p": "¿Cuánto producto le queda hoy?",
      "partes": [
       {
        "k": "T7.4",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "T7.4_u",
        "t": "one",
        "o": [
         [
          "1",
          "mL"
         ],
         [
          "2",
          "g"
         ]
        ],
        "l": "Unidad"
       }
      ]
     }
    ],
    "de": "T5"
   }
  },
  {
   "c": "T8",
   "m": "T",
   "t": "Asistencia técnica",
   "u": "Últimos 24 meses.",
   "once": [
    {
     "c": "T8.1",
     "p": "¿Recibió asistencia técnica o capacitación?",
     "partes": [
      {
       "k": "T8.1",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ],
     "salto": {
      "si": [
       "2"
      ],
      "oculta": [
       "T8.2",
       "T8.3"
      ]
     }
    },
    {
     "c": "T8.2",
     "p": "¿De quién?",
     "nota": "Varias respuestas.",
     "partes": [
      {
       "k": "T8.2",
       "t": "multi",
       "o": [
        [
         "1",
         "MAG"
        ],
        [
         "2",
         "Prefectura, municipio o junta parroquial"
        ],
        [
         "3",
         "Universidad"
        ],
        [
         "4",
         "ONG"
        ],
        [
         "5",
         "Almacén de agroquímicos"
        ],
        [
         "6",
         "Otro"
        ]
       ]
      }
     ]
    },
    {
     "c": "T8.3",
     "p": "¿Sobre qué tema?",
     "partes": [
      {
       "k": "T8.3",
       "t": "multi",
       "o": [
        [
         "1",
         "Plagas y enfermedades"
        ],
        [
         "2",
         "Fertilización"
        ],
        [
         "3",
         "Riego"
        ],
        [
         "4",
         "Ganadería"
        ],
        [
         "5",
         "Comercialización"
        ],
        [
         "6",
         "Agroecología"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "T9",
   "m": "T",
   "t": "Crédito",
   "u": "Créditos vigentes o pagados en los últimos 12 meses.",
   "once": [
    {
     "c": "T9.1",
     "p": "¿Tiene o tuvo crédito para la finca?",
     "partes": [
      {
       "k": "T9.1",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ],
     "salto": {
      "si": [
       "2"
      ],
      "oculta": [
       "@T9"
      ]
     }
    }
   ],
   "rep": {
    "q": [
     {
      "c": "T9.2",
      "p": "¿De dónde?",
      "partes": [
       {
        "k": "T9.2",
        "t": "one",
        "o": [
         [
          "1",
          "BanEcuador"
         ],
         [
          "2",
          "Cooperativa de ahorro y crédito"
         ],
         [
          "3",
          "Banco privado"
         ],
         [
          "4",
          "Prestamista (chulco)"
         ],
         [
          "5",
          "Familiar"
         ]
        ]
       }
      ]
     },
     {
      "c": "T9.3",
      "p": "Monto y tasa de interés anual.",
      "partes": [
       {
        "k": "T9.3",
        "t": "num",
        "u": "USD",
        "l": "Monto"
       },
       {
        "k": "T9.3_tasa",
        "t": "num",
        "u": "% anual",
        "l": "Tasa de interés"
       }
      ]
     },
     {
      "c": "T9.4",
      "p": "¿Cuánto pagó de intereses en los últimos 12 meses?",
      "partes": [
       {
        "k": "T9.4",
        "t": "num",
        "u": "USD"
       }
      ]
     },
     {
      "c": "T9.5",
      "p": "¿En qué lo usó?",
      "partes": [
       {
        "k": "T9.5",
        "t": "one",
        "o": [
         [
          "1",
          "Insumos"
         ],
         [
          "2",
          "Animales"
         ],
         [
          "3",
          "Tierra"
         ],
         [
          "4",
          "Equipos o infraestructura"
         ],
         [
          "5",
          "Consumo o salud"
         ]
        ]
       }
      ]
     }
    ],
    "add": "Agregar crédito"
   }
  },
  {
   "c": "T10",
   "m": "T",
   "t": "Información",
   "u": "Una vez por finca.",
   "once": [
    {
     "c": "T10.1",
     "p": "¿Usa el celular o internet para asuntos de la finca?",
     "partes": [
      {
       "k": "T10.1",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ],
     "salto": {
      "si": [
       "2"
      ],
      "oculta": [
       "T10.2"
      ]
     }
    },
    {
     "c": "T10.2",
     "p": "¿Para qué?",
     "nota": "Varias respuestas.",
     "partes": [
      {
       "k": "T10.2",
       "t": "multi",
       "o": [
        [
         "1",
         "Precios"
        ],
        [
         "2",
         "Clima"
        ],
        [
         "3",
         "Técnicas"
        ],
        [
         "4",
         "Contacto con compradores"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "E1",
   "m": "E",
   "t": "Gestión de la fertilidad",
   "u": "Una fila por parcela de A2.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "E1.1",
      "p": "¿Cómo recupera la fertilidad de esta parcela, principalmente?",
      "partes": [
       {
        "k": "E1.1",
        "t": "one",
        "o": [
         [
          "1",
          "Descanso largo"
         ],
         [
          "2",
          "Animales en la parcela o corrales"
         ],
         [
          "3",
          "Rotación de pasto y cultivo"
         ],
         [
          "4",
          "Fertilizantes químicos"
         ],
         [
          "5",
          "Compost, abonos orgánicos o árboles"
         ]
        ]
       }
      ]
     },
     {
      "c": "E1.2",
      "p": "¿Cuántos años seguidos se cultiva hoy antes de descansar?",
      "partes": [
       {
        "k": "E1.2",
        "t": "num",
        "u": "años"
       }
      ]
     },
     {
      "c": "E1.3",
      "p": "¿Cuántos años descansa hoy?",
      "partes": [
       {
        "k": "E1.3",
        "t": "num",
        "u": "años"
       }
      ]
     },
     {
      "c": "E1.4",
      "p": "Hace unos 15 años, ¿cuántos años descansaba?",
      "partes": [
       {
        "k": "E1.4",
        "t": "num",
        "u": "años"
       }
      ]
     }
    ],
    "de": "A2"
   }
  },
  {
   "c": "E2",
   "m": "E",
   "t": "Conservación del suelo",
   "u": "Una vez por finca.",
   "once": [
    {
     "c": "E2.1",
     "p": "¿Tiene problemas de erosión o deslizamientos?",
     "partes": [
      {
       "k": "E2.1",
       "t": "one",
       "o": [
        [
         "1",
         "Erosión en surcos o cárcavas"
        ],
        [
         "2",
         "Deslizamientos"
        ],
        [
         "3",
         "Ambos"
        ],
        [
         "4",
         "Ninguno"
        ]
       ]
      }
     ]
    },
    {
     "c": "E2.2",
     "p": "¿Qué prácticas de conservación usa?",
     "nota": "Varias respuestas.",
     "partes": [
      {
       "k": "E2.2",
       "t": "multi",
       "o": [
        [
         "1",
         "Terrazas"
        ],
        [
         "2",
         "Zanjas de desviación"
        ],
        [
         "3",
         "Barreras vivas"
        ],
        [
         "4",
         "Surcos en contorno"
        ],
        [
         "5",
         "Abonos verdes o cobertura"
        ],
        [
         "6",
         "Ninguna"
        ]
       ]
      }
     ]
    },
    {
     "c": "E2.3",
     "p": "¿En qué superficie?",
     "partes": [
      {
       "k": "E2.3",
       "t": "num",
       "u": "ha"
      }
     ]
    }
   ]
  },
  {
   "c": "E3",
   "m": "E",
   "t": "Rendimiento comparado",
   "u": "Una vez por finca.",
   "once": [
    {
     "c": "E3.1",
     "p": "Comparado con hace 10 años y con el mismo trabajo, sus cosechas rinden…",
     "partes": [
      {
       "k": "E3.1",
       "t": "one",
       "o": [
        [
         "1",
         "Más"
        ],
        [
         "2",
         "Igual"
        ],
        [
         "3",
         "Menos"
        ]
       ]
      }
     ]
    },
    {
     "c": "E3.2",
     "p": "¿Cuál es la causa principal?",
     "partes": [
      {
       "k": "E3.2",
       "t": "one",
       "o": [
        [
         "1",
         "Suelo cansado"
        ],
        [
         "2",
         "Plagas y enfermedades"
        ],
        [
         "3",
         "Clima"
        ],
        [
         "4",
         "Menos abono"
        ],
        [
         "5",
         "Menos mano de obra"
        ],
        [
         "6",
         "Mejores técnicas"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "E4",
   "m": "E",
   "t": "Agua de la casa",
   "u": "Una vez por hogar. La fuente ya está en S6.1.",
   "once": [
    {
     "c": "E4.1",
     "p": "¿Cuántos metros cúbicos marca la planilla de agua al mes?",
     "partes": [
      {
       "k": "E4.1",
       "t": "num",
       "u": "m³/mes"
      }
     ]
    },
    {
     "c": "E4.2",
     "p": "Si no tiene planilla: ¿cuántos baldes usa al día y de cuántos litros?",
     "partes": [
      {
       "k": "E4.2",
       "t": "num",
       "u": "baldes/día",
       "l": "Baldes al día"
      },
      {
       "k": "E4.2_l",
       "t": "num",
       "u": "L",
       "l": "Litros por balde"
      }
     ]
    },
    {
     "c": "E4.3",
     "p": "¿El agua alcanza todo el año?",
     "partes": [
      {
       "k": "E4.3",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      },
      {
       "k": "E4.3_meses",
       "t": "text",
       "l": "Meses de escasez"
      }
     ]
    },
    {
     "c": "E4.4",
     "p": "¿Ha tenido conflictos por el agua en los últimos 2 años?",
     "partes": [
      {
       "k": "E4.4",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "E5",
   "m": "E",
   "t": "Energía y transporte",
   "u": "Una vez por hogar. El combustible de la finca ya está en A10.5.",
   "once": [
    {
     "c": "E5.1",
     "p": "¿Cuántos cilindros de gas de 15 kg usa al mes?",
     "partes": [
      {
       "k": "E5.1",
       "t": "num",
       "u": "cilindros/mes"
      }
     ]
    },
    {
     "c": "E5.2",
     "p": "¿Cuántos kWh marca la planilla de luz al mes?",
     "partes": [
      {
       "k": "E5.2",
       "t": "num",
       "u": "kWh/mes"
      }
     ]
    },
    {
     "c": "E5.3",
     "p": "¿Cuántas cargas de leña usa al mes?",
     "nota": "Pesar una carga.",
     "partes": [
      {
       "k": "E5.3",
       "t": "num",
       "u": "cargas/mes",
       "l": "Cargas al mes"
      },
      {
       "k": "E5.3_kg",
       "t": "num",
       "u": "kg",
       "l": "Kilos por carga"
      }
     ]
    },
    {
     "c": "E5.4",
     "p": "¿Cuánto gasta la familia a la semana en pasajes?",
     "partes": [
      {
       "k": "E5.4",
       "t": "num",
       "u": "USD/semana"
      }
     ]
    },
    {
     "c": "E5.5",
     "p": "¿Cuántos litros de combustible usa a la semana en vehículo propio?",
     "partes": [
      {
       "k": "E5.5",
       "t": "num",
       "u": "L/semana"
      }
     ]
    }
   ]
  },
  {
   "c": "E6",
   "m": "E",
   "t": "Residuos",
   "u": "Una vez por hogar.",
   "once": [
    {
     "c": "E6.1",
     "p": "¿Cuántos kilos de basura orgánica genera a la semana?",
     "partes": [
      {
       "k": "E6.1",
       "t": "num",
       "u": "kg/semana"
      }
     ]
    },
    {
     "c": "E6.2",
     "p": "¿Cuántos kilos de basura inorgánica genera a la semana?",
     "partes": [
      {
       "k": "E6.2",
       "t": "num",
       "u": "kg/semana"
      }
     ]
    },
    {
     "c": "E6.3",
     "p": "¿Qué hace con la basura?",
     "nota": "Una respuesta por tipo.",
     "partes": [
      {
       "k": "E6.3_org",
       "t": "one",
       "o": [
        [
         "1",
         "Compost o a los animales"
        ],
        [
         "2",
         "Recolector municipal"
        ],
        [
         "3",
         "Reciclaje"
        ],
        [
         "4",
         "Quema"
        ],
        [
         "5",
         "Entierro"
        ],
        [
         "6",
         "Botadero o quebrada"
        ]
       ],
       "l": "Basura orgánica"
      },
      {
       "k": "E6.3_inorg",
       "t": "one",
       "o": [
        [
         "1",
         "Compost o a los animales"
        ],
        [
         "2",
         "Recolector municipal"
        ],
        [
         "3",
         "Reciclaje"
        ],
        [
         "4",
         "Quema"
        ],
        [
         "5",
         "Entierro"
        ],
        [
         "6",
         "Botadero o quebrada"
        ]
       ],
       "l": "Basura inorgánica"
      }
     ]
    },
    {
     "c": "E6.4",
     "p": "¿Cuántos envases de agroquímicos desecha al año?",
     "partes": [
      {
       "k": "E6.4",
       "t": "num",
       "u": "envases/año"
      }
     ]
    },
    {
     "c": "E6.5",
     "p": "¿Qué hace con esos envases?",
     "partes": [
      {
       "k": "E6.5",
       "t": "one",
       "o": [
        [
         "1",
         "Triple lavado y centro de acopio"
        ],
        [
         "2",
         "Recolector municipal"
        ],
        [
         "3",
         "Quema"
        ],
        [
         "4",
         "Entierro"
        ],
        [
         "5",
         "Quedan en el campo"
        ],
        [
         "6",
         "Los reutiliza"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "E7",
   "m": "E",
   "t": "Tierra conservada y construida",
   "u": "Una vez por finca.",
   "once": [
    {
     "c": "E7.1",
     "p": "¿Cuánta superficie es bosque, páramo o vegetación nativa?",
     "partes": [
      {
       "k": "E7.1",
       "t": "num",
       "u": "ha"
      }
     ]
    },
    {
     "c": "E7.2",
     "p": "¿Para qué la usa?",
     "partes": [
      {
       "k": "E7.2",
       "t": "one",
       "o": [
        [
         "1",
         "Solo conservación"
        ],
        [
         "2",
         "Leña"
        ],
        [
         "3",
         "Pastoreo"
        ],
        [
         "4",
         "Protección de agua"
        ],
        [
         "5",
         "Otro"
        ]
       ]
      }
     ]
    },
    {
     "c": "E7.3",
     "p": "¿Cuántos m² ocupan la casa, los corrales, los galpones, los invernaderos y los caminos?",
     "partes": [
      {
       "k": "E7.3",
       "t": "num",
       "u": "m²"
      }
     ]
    },
    {
     "c": "E7.4",
     "p": "¿Quema para limpiar terrenos?",
     "partes": [
      {
       "k": "E7.4",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      },
      {
       "k": "E7.4_veces",
       "t": "num",
       "u": "veces/año",
       "l": "Veces al año"
      }
     ]
    }
   ]
  },
  {
   "c": "E8",
   "m": "E",
   "t": "Clima",
   "u": "Una vez por finca.",
   "once": [
    {
     "c": "E8.1",
     "p": "En los últimos 10 años, ¿qué cambios ha notado?",
     "nota": "Varias respuestas.",
     "partes": [
      {
       "k": "E8.1",
       "t": "multi",
       "o": [
        [
         "1",
         "Más heladas"
        ],
        [
         "2",
         "Más sequía"
        ],
        [
         "3",
         "Lluvias más fuertes"
        ],
        [
         "4",
         "Lluvias fuera de época"
        ],
        [
         "5",
         "Ninguno"
        ]
       ]
      }
     ]
    },
    {
     "c": "E8.2",
     "p": "¿Qué ha cambiado en la finca por eso?",
     "nota": "Varias respuestas.",
     "partes": [
      {
       "k": "E8.2",
       "t": "multi",
       "o": [
        [
         "1",
         "Fechas de siembra"
        ],
        [
         "2",
         "Variedades"
        ],
        [
         "3",
         "Más riego"
        ],
        [
         "4",
         "Más cultivos diferentes"
        ],
        [
         "5",
         "Nada"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "E9",
   "m": "E",
   "t": "Consumo de alimentos",
   "u": "Una fila por grupo. Período: últimos 7 días. Anotar la unidad local y su equivalencia en kg o L.",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "E9.1",
      "p": "¿Cuánto consumió la familia en los últimos 7 días?",
      "nota": "Grupos: cereales y tubérculos; leguminosas; hortalizas y frutas; leche, queso y huevos; carne de res u ovino; carne de cerdo, aves o cuy; pescado; procesados (aceite, azúcar, fideos, enlatados).",
      "partes": [
       {
        "k": "E9.1",
        "t": "num",
        "u": "",
        "l": "Cantidad"
       },
       {
        "k": "E9.1_u",
        "t": "text",
        "l": "Unidad local"
       },
       {
        "k": "E9.1_eq",
        "t": "num",
        "u": "kg o L",
        "l": "Equivalencia"
       }
      ]
     },
     {
      "c": "E9.2",
      "p": "¿Qué parte de eso salió de la finca?",
      "partes": [
       {
        "k": "E9.2",
        "t": "one",
        "o": [
         [
          "1",
          "Nada"
         ],
         [
          "2",
          "Poco (≈ 25 %)"
         ],
         [
          "3",
          "La mitad"
         ],
         [
          "4",
          "Casi todo (≈ 75 %)"
         ],
         [
          "5",
          "Todo"
         ]
        ]
       }
      ]
     }
    ],
    "fijas": [
     "Cereales y tubérculos",
     "Leguminosas",
     "Hortalizas y frutas",
     "Leche, queso y huevos",
     "Carne de res u ovino",
     "Carne de cerdo, aves o cuy",
     "Pescado",
     "Procesados (aceite, azúcar, fideos, enlatados)"
    ]
   }
  },
  {
   "c": "E10",
   "m": "E",
   "t": "Estiércol",
   "u": "Una fila por especie de A6.",
   "si": "animales",
   "once": [],
   "rep": {
    "q": [
     {
      "c": "E10.1",
      "p": "¿Dónde pasan la noche los animales?",
      "partes": [
       {
        "k": "E10.1",
        "t": "one",
        "o": [
         [
          "1",
          "Potrero"
         ],
         [
          "2",
          "Corral"
         ],
         [
          "3",
          "Establo"
         ],
         [
          "4",
          "Jaula o galpón"
         ]
        ]
       }
      ]
     },
     {
      "c": "E10.2",
      "p": "¿Qué hace con el estiércol que recoge?",
      "partes": [
       {
        "k": "E10.2",
        "t": "one",
        "o": [
         [
          "1",
          "Lo aplica fresco a los cultivos"
         ],
         [
          "2",
          "Lo amontona y luego lo aplica"
         ],
         [
          "3",
          "Lo composta"
         ],
         [
          "4",
          "Lo vende o regala"
         ],
         [
          "5",
          "Se acumula sin uso"
         ]
        ]
       }
      ]
     },
     {
      "c": "E10.3",
      "p": "¿Cuánto aplica al año y en qué cultivos?",
      "nota": "Pesar un saco o una carretilla.",
      "partes": [
       {
        "k": "E10.3",
        "t": "num",
        "u": "",
        "l": "Sacos o carretillas"
       },
       {
        "k": "E10.3_kg",
        "t": "num",
        "u": "kg",
        "l": "Kilos por unidad"
       },
       {
        "k": "E10.3_cult",
        "t": "ref",
        "de": "A3",
        "l": "Cultivo"
       }
      ]
     },
     {
      "c": "E10.4",
      "p": "¿Cuántas horas al día pasan los animales en corral, establo o galpón?",
      "partes": [
       {
        "k": "E10.4",
        "t": "num",
        "u": "horas",
        "max": 24
       }
      ]
     }
    ],
    "de": "A6"
   }
  },
  {
   "c": "C1",
   "m": "C",
   "t": "Identidad",
   "u": "Una vez por hogar, respondida por el informante.",
   "once": [
    {
     "c": "C1.1",
     "p": "Según su cultura y costumbres, ¿cómo se identifica?",
     "partes": [
      {
       "k": "C1.1",
       "t": "one",
       "o": [
        [
         "1",
         "Indígena"
        ],
        [
         "2",
         "Afroecuatoriana o afrodescendiente"
        ],
        [
         "3",
         "Negra"
        ],
        [
         "4",
         "Mulata"
        ],
        [
         "5",
         "Montubia"
        ],
        [
         "6",
         "Mestiza"
        ],
        [
         "7",
         "Blanca"
        ],
        [
         "8",
         "Otra"
        ]
       ]
      }
     ]
    },
    {
     "c": "C1.2",
     "p": "¿Qué idioma se habla en casa?",
     "partes": [
      {
       "k": "C1.2",
       "t": "one",
       "o": [
        [
         "1",
         "Castellano"
        ],
        [
         "2",
         "Kichwa"
        ],
        [
         "3",
         "Ambos"
        ],
        [
         "4",
         "Otro"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "C2",
   "m": "C",
   "t": "Saberes y prácticas",
   "u": "Una respuesta por práctica.",
   "once": [
    {
     "c": "C2.1",
     "p": "¿Usa el calendario lunar para sembrar, podar o cosechar?",
     "partes": [
      {
       "k": "C2.1",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "C2.2",
     "p": "¿Guarda semillas nativas propias?",
     "partes": [
      {
       "k": "C2.2",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "C2.3",
     "p": "¿Intercambia semillas con otras familias?",
     "partes": [
      {
       "k": "C2.3",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "C2.4",
     "p": "¿Hace rituales o fiestas de siembra o cosecha?",
     "partes": [
      {
       "k": "C2.4",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "C2.5",
     "p": "¿Siembra asociaciones tradicionales (por ejemplo, maíz con fréjol)?",
     "partes": [
      {
       "k": "C2.5",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "C2.6",
     "p": "¿Prepara en la finca abonos orgánicos o caldos?",
     "partes": [
      {
       "k": "C2.6",
       "t": "one",
       "o": [
        [
         "1",
         "Sí"
        ],
        [
         "2",
         "No"
        ]
       ]
      }
     ]
    },
    {
     "c": "C2.7",
     "p": "¿Cómo maneja la producción?",
     "partes": [
      {
       "k": "C2.7",
       "t": "one",
       "o": [
        [
         "1",
         "Orgánica certificada"
        ],
        [
         "2",
         "Agroecológica con garantía de feria"
        ],
        [
         "3",
         "Sin químicos, sin certificar"
        ],
        [
         "4",
         "Convencional"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "C3",
   "m": "C",
   "t": "Organización y reciprocidad",
   "u": "Una respuesta por organización.",
   "once": [
    {
     "c": "C3.3",
     "p": "¿Cuántos días al año participa en mingas?",
     "partes": [
      {
       "k": "C3.3",
       "t": "num",
       "u": "días/año"
      }
     ]
    },
    {
     "c": "C3.4",
     "p": "¿Cuántos días al año da y recibe en cambiamanos o prestamanos?",
     "partes": [
      {
       "k": "C3.4_dados",
       "t": "num",
       "u": "días",
       "l": "Días dados"
      },
      {
       "k": "C3.4_rec",
       "t": "num",
       "u": "días",
       "l": "Días recibidos"
      }
     ]
    }
   ],
   "rep": {
    "q": [
     {
      "c": "C3.1",
      "p": "¿Participa en…?",
      "nota": "Leer cada opción.",
      "partes": [
       {
        "k": "C3.1",
        "t": "one",
        "o": [
         [
          "1",
          "Sí"
         ],
         [
          "2",
          "No"
         ]
        ]
       }
      ]
     },
     {
      "c": "C3.2",
      "p": "¿Tiene o tuvo un cargo directivo?",
      "partes": [
       {
        "k": "C3.2",
        "t": "one",
        "o": [
         [
          "1",
          "Sí"
         ],
         [
          "2",
          "No"
         ]
        ]
       }
      ]
     }
    ],
    "fijas": [
     "Comuna o cabildo",
     "Junta de agua o de riego",
     "Asociación de productores",
     "Feria agroecológica",
     "Cooperativa",
     "Comité barrial o junta parroquial"
    ]
   }
  },
  {
   "c": "C4",
   "m": "C",
   "t": "Relevo generacional",
   "u": "Una vez por hogar.",
   "once": [
    {
     "c": "C4.1",
     "p": "¿Cuántos hijos e hijas de 15 años o más tiene?",
     "partes": [
      {
       "k": "C4.1",
       "t": "num",
       "u": "hijos/as"
      }
     ],
     "salto": {
      "si": [
       "0"
      ],
      "oculta": [
       "C4.2",
       "C4.3"
      ]
     }
    },
    {
     "c": "C4.2",
     "p": "¿Cuántos piensan seguir trabajando la finca?",
     "partes": [
      {
       "k": "C4.2",
       "t": "num",
       "u": "hijos/as"
      }
     ]
    },
    {
     "c": "C4.3",
     "p": "Para quienes no seguirán, ¿cuál es la razón principal?",
     "partes": [
      {
       "k": "C4.3",
       "t": "one",
       "o": [
        [
         "1",
         "Ingreso bajo"
        ],
        [
         "2",
         "Falta de tierra"
        ],
        [
         "3",
         "Estudios o profesión"
        ],
        [
         "4",
         "Migración"
        ],
        [
         "5",
         "Trabajo duro y poco valorado"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "c": "C5",
   "m": "C",
   "t": "Problemas y prioridades",
   "u": "Una vez por finca. Al final de la entrevista.",
   "once": [
    {
     "c": "C5.1",
     "p": "¿Cuáles son los tres problemas principales de la finca, en orden?",
     "partes": [
      {
       "k": "C5.1_1",
       "t": "one",
       "o": [
        [
         "1",
         "Falta de agua de riego"
        ],
        [
         "2",
         "Precios bajos"
        ],
        [
         "3",
         "Plagas y enfermedades"
        ],
        [
         "4",
         "Costo de insumos"
        ],
        [
         "5",
         "Falta de mano de obra"
        ],
        [
         "6",
         "Suelo cansado o erosión"
        ],
        [
         "7",
         "Falta de tierra"
        ],
        [
         "8",
         "Clima"
        ],
        [
         "9",
         "Falta de crédito"
        ],
        [
         "10",
         "Comercialización"
        ],
        [
         "11",
         "Otro"
        ]
       ],
       "l": "Primero"
      },
      {
       "k": "C5.1_2",
       "t": "one",
       "o": [
        [
         "1",
         "Falta de agua de riego"
        ],
        [
         "2",
         "Precios bajos"
        ],
        [
         "3",
         "Plagas y enfermedades"
        ],
        [
         "4",
         "Costo de insumos"
        ],
        [
         "5",
         "Falta de mano de obra"
        ],
        [
         "6",
         "Suelo cansado o erosión"
        ],
        [
         "7",
         "Falta de tierra"
        ],
        [
         "8",
         "Clima"
        ],
        [
         "9",
         "Falta de crédito"
        ],
        [
         "10",
         "Comercialización"
        ],
        [
         "11",
         "Otro"
        ]
       ],
       "l": "Segundo"
      },
      {
       "k": "C5.1_3",
       "t": "one",
       "o": [
        [
         "1",
         "Falta de agua de riego"
        ],
        [
         "2",
         "Precios bajos"
        ],
        [
         "3",
         "Plagas y enfermedades"
        ],
        [
         "4",
         "Costo de insumos"
        ],
        [
         "5",
         "Falta de mano de obra"
        ],
        [
         "6",
         "Suelo cansado o erosión"
        ],
        [
         "7",
         "Falta de tierra"
        ],
        [
         "8",
         "Clima"
        ],
        [
         "9",
         "Falta de crédito"
        ],
        [
         "10",
         "Comercialización"
        ],
        [
         "11",
         "Otro"
        ]
       ],
       "l": "Tercero"
      }
     ]
    },
    {
     "c": "C5.2",
     "p": "Si tuviera apoyo, ¿qué cambiaría primero?",
     "partes": [
      {
       "k": "C5.2",
       "t": "one",
       "o": [
        [
         "1",
         "Falta de agua de riego"
        ],
        [
         "2",
         "Precios bajos"
        ],
        [
         "3",
         "Plagas y enfermedades"
        ],
        [
         "4",
         "Costo de insumos"
        ],
        [
         "5",
         "Falta de mano de obra"
        ],
        [
         "6",
         "Suelo cansado o erosión"
        ],
        [
         "7",
         "Falta de tierra"
        ],
        [
         "8",
         "Clima"
        ],
        [
         "9",
         "Falta de crédito"
        ],
        [
         "10",
         "Comercialización"
        ],
        [
         "11",
         "Otro"
        ]
       ]
      }
     ]
    }
   ]
  }
 ],
 "CIERRE": {
  "c": "Q",
  "t": "Cierre de la entrevista",
  "u": "Agradezca la participación y recuerde que la información se trata de forma confidencial y solo con fines académicos.",
  "once": [
   {
    "c": "Q1",
    "p": "Calidad estimada de la información.",
    "nota": "Asignar al terminar, sin consultar a la familia.",
    "partes": [
     {
      "k": "Q1",
      "t": "one",
      "o": [
       [
        "1",
        "Alta"
       ],
       [
        "2",
        "Media"
       ],
       [
        "3",
        "Baja"
       ]
      ]
     }
    ]
   },
   {
    "c": "Q2",
    "p": "Justificación de la calificación e inconsistencias detectadas (códigos afectados).",
    "partes": [
     {
      "k": "Q2",
      "t": "area"
     }
    ]
   }
  ]
 }
};
  if (typeof module !== 'undefined' && module.exports) module.exports = ENCUESTA;
  else root.ENCUESTA = ENCUESTA;
})(this);
