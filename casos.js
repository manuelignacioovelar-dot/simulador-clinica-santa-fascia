// Casos clínicos ficticios para la cátedra de Kinefisiatría Estética. Revisar por el docente antes de usar.
// anamnesis / examen: [pregunta o maniobra, hallazgo, ¿es clave?]
// dx / plan: [opción, ¿correcta?, devolución, ¿error grave? (opcional, limita la nota a 40)]
const CASOS = [
{ id:'feg', look:{piel:'#e8b796',pelo:'#5a2f22',corte:'largo',ropa:'#3fb6a8'}, nivel:'Inicial', tema:'Fibroedema geloide', paciente:'Carolina, 34 años', ocupacion:'Administrativa, 8 h sentada',
  motivo:'“Tengo piel de naranja en los muslos y siento las piernas pesadas a la tarde.”',
  anamnesis:[
    ['¿Desde cuándo lo nota y cómo cambió?','Desde los 20 años, aumentó en los últimos 3 años.',true],
    ['¿Siente dolor o pesadez?','Pesadez vespertina que cede al elevar las piernas. Sin dolor al tacto.',true],
    ['¿Antecedentes, medicación, embarazo?','Anticonceptivos orales. Sin trombosis previas, no está embarazada, sin implantes metálicos ni electrónicos.',true],
    ['¿Actividad física?','Sedentaria.',true],
    ['¿Usa cremas perfumadas?','A veces.',false]],
  examen:[
    ['Inspección de pie, con luz lateral','Hoyuelos visibles en muslos y glúteos en bipedestación, sin contracción ni pellizco.',true],
    ['Inspección en decúbito','Los hoyuelos desaparecen al acostarse.',true],
    ['Palpación','Piel algo pastosa, sin nódulos dolorosos.',true],
    ['Signo de Godet','Negativo.',true],
    ['Fuerza de prensión manual','Normal y simétrica.',false]],
  dx:[
    ['Fibroedema geloide grado II (Nürnberger-Müller)',true,'Los hoyuelos aparecen de pie y desaparecen en decúbito: eso define el grado II.'],
    ['Fibroedema geloide grado III',false,'En el grado III las irregularidades se ven tanto de pie como en decúbito.'],
    ['Lipedema',false,'Faltan el dolor a la presión, los hematomas fáciles y la desproporción simétrica que respeta los pies.'],
    ['Linfedema bilateral',false,'No hay Godet ni compromiso del dorso del pie.']],
  plan:[
    ['Ejercicio, educación y un agente físico (p. ej. radiofrecuencia u ondas de choque) con reevaluación fotográfica',true,'El abordaje combinado y medido es el más razonable. La mejoría suele ser parcial y requiere mantenimiento.'],
    ['Masaje intenso hasta producir hematomas',false,'El hematoma es una lesión, no un objetivo terapéutico.',true],
    ['Prometer la eliminación definitiva en 10 sesiones',false,'No hay tratamiento que la elimine de forma definitiva: sería información engañosa.'],
    ['Derivar a guardia',false,'No hay signos de alarma.']],
  perla:'La clasificación de Nürnberger-Müller se decide comparando la inspección de pie y en decúbito.' },

{ id:'lipedema', look:{piel:'#d9a07c',pelo:'#8f8794',corte:'corto',ropa:'#e9b44c'}, nivel:'Intermedio', tema:'Miembros inferiores', paciente:'Silvia, 45 años', ocupacion:'Docente',
  motivo:'“Hago dieta, adelgazo de arriba, pero las piernas siguen iguales y me duelen.”',
  anamnesis:[
    ['¿Cuándo empezó?','En la pubertad; empeoró después de cada embarazo.',true],
    ['¿Le salen moretones con facilidad?','Sí, con golpes mínimos.',true],
    ['¿Hay familiares con piernas similares?','La madre y una tía.',true],
    ['¿Mejora al elevar las piernas?','Muy poco.',true],
    ['¿Qué calzado usa?','Zapatillas.',false]],
  examen:[
    ['Distribución del volumen','Aumento bilateral y simétrico de caderas a tobillos, con escalón en el tobillo; pies respetados.',true],
    ['Palpación y presión','Dolor a la presión, tejido con nódulos pequeños.',true],
    ['Signo de Stemmer','Negativo.',true],
    ['Signo de Godet','Negativo.',true],
    ['Movilidad cervical','Completa.',false]],
  dx:[
    ['Sospecha de lipedema',true,'Simetría, dolor, hematomas, pies respetados, Stemmer negativo y antecedentes familiares orientan a lipedema.'],
    ['Linfedema primario',false,'Suele ser asimétrico, compromete el pie y el Stemmer suele ser positivo.'],
    ['Obesidad ginoide simple',false,'No explica el dolor, los hematomas ni la falta de respuesta al descenso de peso.'],
    ['Fibroedema geloide aislado',false,'Puede coexistir, pero no explica el cuadro completo.']],
  plan:[
    ['Derivar para confirmación médica y sumar compresión, ejercicio (idealmente acuático) y terapia descongestiva según síntomas',true,'El manejo conservador apunta a dolor, función y edema asociado, en equipo interdisciplinario.'],
    ['Criolipólisis en ambos muslos como primera medida',false,'No trata la enfermedad y retrasa el diagnóstico.'],
    ['Indicar una dieta más estricta y dar el alta',false,'Es el error habitual: el tejido del lipedema responde poco a la restricción calórica.'],
    ['Masaje reductor profundo y doloroso',false,'Hay dolor y fragilidad capilar: está desaconsejado.',true]],
  perla:'Pies respetados y Stemmer negativo orientan a lipedema; pie comprometido y Stemmer positivo, a linfedema.' },

{ id:'postlipo', look:{piel:'#f0c6a6',pelo:'#c9853d',corte:'rodete',ropa:'#7f8df0'}, nivel:'Intermedio', tema:'Posoperatorio', paciente:'Julieta, 38 años', ocupacion:'Comerciante',
  motivo:'“Me hicieron una lipo de abdomen hace 3 semanas y lo siento duro y con bultos.”',
  anamnesis:[
    ['¿Tiene autorización del cirujano?','Sí, con indicación escrita de kinesiología.',true],
    ['¿Fiebre, secreción o dolor en aumento?','No.',true],
    ['¿Usa la faja?','La usa con pliegues y se la saca varias horas.',true],
    ['¿Dolor de pierna o falta de aire?','No.',true],
    ['¿Se hizo tratamientos faciales?','Hace dos años.',false]],
  examen:[
    ['Inspección','Edema leve, equimosis en resolución, incisiones cerradas.',true],
    ['Palpación','Áreas induradas e irregulares, sin fluctuación.',true],
    ['Temperatura local','Normal.',true],
    ['Sensibilidad','Hipoestesia en la zona tratada.',true],
    ['Reflejo rotuliano','Normal.',false]],
  dx:[
    ['Edema y fibrosis posliposucción',true,'Induración irregular sin fluctuación, calor ni fiebre, en etapa de reparación.'],
    ['Seroma',false,'Se esperaría una colección fluctuante.'],
    ['Infección del sitio quirúrgico',false,'No hay fiebre, calor, secreción ni dolor creciente.'],
    ['Hernia abdominal',false,'No hay tumoración reductible ni cambios con la tos.']],
  plan:[
    ['Drenaje linfático manual suave, movilización tisular progresiva, corrección de la faja y marcha',true,'Respeta la etapa de reparación. Con hipoestesia, extremar el cuidado con agentes térmicos.'],
    ['Radiofrecuencia a alta temperatura sobre la zona',false,'Con sensibilidad alterada hay riesgo de quemadura.',true],
    ['Masaje enérgico para “romper” la fibrosis',false,'Puede agregar trauma e inflamación.',true],
    ['Suspender la faja y esperar',false,'Se pierde la oportunidad de manejar el edema; la compresión debe ajustarse, no abandonarse sin consultar.']],
  perla:'Antes de usar calor en un posoperatorio, evaluá siempre la sensibilidad térmica.' },

{ id:'tvp', look:{piel:'#e3ad8b',pelo:'#a33d2e',corte:'corto',ropa:'#5aa9e6'}, nivel:'Avanzado', tema:'Signos de alarma', paciente:'Marta, 52 años', ocupacion:'Contadora',
  motivo:'“Vengo al drenaje posabdominoplastia. Desde ayer se me hinchó una pierna.”',
  anamnesis:[
    ['¿Cuándo fue la cirugía?','Hace 9 días. Estuvo casi todo el tiempo en cama.',true],
    ['¿Cómo es el dolor?','En la pantorrilla izquierda, constante.',true],
    ['¿Falta de aire o dolor de pecho?','No por ahora.',true],
    ['¿Antecedentes y medicación?','Terapia hormonal; no recibió profilaxis al alta.',true],
    ['¿Conforme con la cicatriz?','Todavía no la miró.',false]],
  examen:[
    ['Perimetría de pantorrillas','Izquierda 4 cm mayor que la derecha.',true],
    ['Inspección y temperatura','Pierna izquierda caliente y eritematosa.',true],
    ['Signo de Godet','Positivo solo a la izquierda.',true],
    ['Signos vitales','FC 92, SpO₂ 97 %, sin fiebre.',true],
    ['Pliegue cutáneo tricipital','22 mm.',false]],
  dx:[
    ['Sospecha de trombosis venosa profunda',true,'Cirugía reciente, reposo, hormonas y edema unilateral mayor de 3 cm con dolor: alta probabilidad clínica.'],
    ['Edema posoperatorio esperable',false,'Un edema unilateral, doloroso y de inicio brusco no es esperable.'],
    ['Linfedema',false,'No se instala así, de un día para otro y con dolor.'],
    ['Contractura de gemelos',false,'No explica la diferencia de perímetro, el calor ni el Godet.']],
  plan:[
    ['No tratar, contactar al cirujano y derivar de inmediato a una guardia',true,'Requiere estudio urgente (ecografía Doppler). Falta de aire o dolor torácico: llamar a emergencias.'],
    ['Hacer solo el drenaje de la pierna sana',false,'La conducta es suspender y derivar, no adaptar la sesión.',true],
    ['Drenaje linfático suave en la pierna afectada',false,'Contraindicado: ante sospecha de TVP existe riesgo de embolia.',true],
    ['Presoterapia y control en 48 horas',false,'Contraindicada, y además demora una urgencia.',true]],
  perla:'Edema unilateral agudo y doloroso después de una cirugía es TVP hasta demostrar lo contrario.' },

{ id:'crio', look:{piel:'#c98f69',pelo:'#2a1d22',corte:'barba',ropa:'#e8705a'}, nivel:'Avanzado', tema:'Contraindicaciones', paciente:'Diego, 41 años', ocupacion:'Programador',
  motivo:'“Quiero criolipólisis en los flancos. Ya la pagué por internet.”',
  anamnesis:[
    ['¿Cómo reacciona al frío?','Le salen manchas violáceas y ronchas en piernas y manos.',true],
    ['¿Enfermedades de base?','Hepatitis C; le mencionaron “crioglobulinas” en un análisis.',true],
    ['¿Cambios de peso?','Estable hace dos años.',true],
    ['¿Hernias o cirugías en la zona?','No.',true],
    ['¿Horas de pantalla?','Unas diez por día.',false]],
  examen:[
    ['Plicometría de flancos','Pliegue de 3 cm, blando y móvil.',true],
    ['Inspección de piel','Púrpura residual en piernas.',true],
    ['Palpación abdominal','Sin hernias.',true],
    ['IMC','25,8.',true],
    ['Equilibrio monopodal','Normal.',false]],
  dx:[
    ['Adiposidad localizada con contraindicación para criolipólisis',true,'El pliegue sería apto, pero la crioglobulinemia y la reacción al frío la contraindican.'],
    ['Adiposidad localizada apta para criolipólisis',false,'Pasa por alto los antecedentes, que son el dato decisivo.'],
    ['Obesidad grado I',false,'El IMC de 25,8 no corresponde a obesidad.'],
    ['Lipedema',false,'Localización y distribución no son compatibles.']],
  plan:[
    ['No aplicar frío, explicar el motivo, derivar al médico y evaluar después alternativas sin frío',true,'Crioglobulinemia, urticaria por frío y hemoglobinuria paroxística por frío contraindican la técnica.'],
    ['Aplicar con menos tiempo',false,'La contraindicación no depende del tiempo de exposición.',true],
    ['Aplicar con doble membrana protectora',false,'La membrana protege la piel, no evita la respuesta sistémica al frío.',true],
    ['Aplicar con consentimiento firmado',false,'El consentimiento no habilita una práctica contraindicada.',true]],
  perla:'Preguntá por la reacción al frío antes de medir el pliegue.' },

{ id:'diastasis', look:{piel:'#a86c49',pelo:'#1f1519',corte:'rodete',ropa:'#f2d0a9'}, nivel:'Inicial', tema:'Pared abdominal', paciente:'Lucía, 32 años', ocupacion:'Diseñadora, 5 meses posparto',
  motivo:'“No bajo la panza, y al levantarme de la cama se me hace una punta en el medio.”',
  anamnesis:[
    ['¿Cómo fue el parto?','Vaginal, bebé de 4,1 kg. Segundo embarazo.',true],
    ['¿Pérdidas de orina?','Al estornudar.',true],
    ['¿Dolor abdominal o bulto que no se reduce?','No.',true],
    ['¿Qué ejercicio hace?','Cien abdominales clásicos por día.',true],
    ['¿Usa protector solar?','Todos los días.',false]],
  examen:[
    ['Distancia interrectos','3,5 cm a nivel del ombligo.',true],
    ['Elevación de cabeza','Abombamiento de la línea media.',true],
    ['Activación del transverso','Débil; al lograrla disminuye el abombamiento.',true],
    ['Palpación de línea alba','Baja tensión, sin defecto herniario.',true],
    ['Rotación de hombro','Completa.',false]],
  dx:[
    ['Diástasis de rectos con probable disfunción del piso pélvico',true,'Distancia aumentada, abombamiento y pérdidas de orina de esfuerzo.'],
    ['Adiposidad abdominal localizada',false,'No explica el abombamiento ni la separación.'],
    ['Hernia umbilical',false,'No se palpa un defecto herniario.'],
    ['Flaccidez cutánea aislada',false,'El hallazgo principal es musculoaponeurótico.']],
  plan:[
    ['Ejercicio progresivo de pared abdominal, manejo de presiones y evaluación de piso pélvico',true,'Se progresa según control del abombamiento, la tensión de la línea alba y los síntomas.'],
    ['Duplicar los abdominales clásicos',false,'Hoy no controla el abombamiento: primero hay que recuperar el control.'],
    ['Solo cavitación en abdomen',false,'Actúa sobre grasa, no sobre la causa.'],
    ['Cirugía inmediata',false,'El tratamiento conservador es la primera línea en este contexto.']],
  perla:'No alcanza con medir la separación: evaluá también la tensión de la línea alba y el piso pélvico.' }
];
if (typeof module !== 'undefined') module.exports = CASOS;
