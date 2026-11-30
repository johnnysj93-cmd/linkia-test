// Asignaturas de 2º curso. Mismo formato que data/questions.js:
// subjects[] → units[] → questions[] con options[{id, text, explanation}] y correctOptionId.
// Va en un archivo aparte para que scripts/extract_questions.py (que regenera questions.js) no lo pise.
window.LINKIA_QUIZ_DATA_2 = {
  "subjects": [
    {
      "id": "ingles",
      "name": "Inglés",
      "finalExamSize": 30,
      "units": [
        {
          "id": "ut1",
          "title": "Unidad 1",
          "questions": [
            {
              "id": "ingles-ut1-q1",
              "question": "What is the correct preposition in this sentence? “The meeting is ___ Monday.”",
              "options": [
                {
                  "id": "a",
                  "text": "by",
                  "explanation": "«By» significa «para / antes de» (by Monday = antes del lunes), no un día concreto."
                },
                {
                  "id": "b",
                  "text": "in",
                  "explanation": "«In» se usa con meses, años y partes del día (in May, in the morning), no con días."
                },
                {
                  "id": "c",
                  "text": "on",
                  "explanation": "Correcto. Con los días de la semana se usa «on»: on Monday, on Friday."
                },
                {
                  "id": "d",
                  "text": "at",
                  "explanation": "«At» se usa con horas (at 9 o'clock), no con días."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q2",
              "question": "Choose the correct sentence using a modal verb for obligation.",
              "options": [
                {
                  "id": "a",
                  "text": "You don’t should wear safety shoes.",
                  "explanation": "Incorrecto: «should» no lleva «don't» delante. Además, «should» es un consejo, no una obligación."
                },
                {
                  "id": "b",
                  "text": "You maybe wear safety shoes.",
                  "explanation": "Incorrecto: «maybe» es un adverbio (quizás), no un verbo modal."
                },
                {
                  "id": "c",
                  "text": "You can’t to wear safety shoes.",
                  "explanation": "Incorrecto: después de un modal no va «to» (can't wear, no can't to wear). Además expresa prohibición, no obligación."
                },
                {
                  "id": "d",
                  "text": "You must wear safety shoes.",
                  "explanation": "Correcto. «Must» + verbo sin «to» expresa obligación: tienes que llevar calzado de seguridad."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q3",
              "question": "Which word is a job-related verb?",
              "options": [
                {
                  "id": "a",
                  "text": "Carefully",
                  "explanation": "«Carefully» es un adverbio (con cuidado), no un verbo."
                },
                {
                  "id": "b",
                  "text": "Beautiful",
                  "explanation": "«Beautiful» es un adjetivo (bonito), no un verbo."
                },
                {
                  "id": "c",
                  "text": "Deliver",
                  "explanation": "Correcto. «Deliver» (entregar / repartir) es un verbo típico del trabajo."
                },
                {
                  "id": "d",
                  "text": "Orange",
                  "explanation": "«Orange» es un color o una fruta, no un verbo."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q4",
              "question": "What is the correct phrase to end a formal email?",
              "options": [
                {
                  "id": "a",
                  "text": "Bye bye,",
                  "explanation": "«Bye bye» es muy informal, de hablar con amigos."
                },
                {
                  "id": "b",
                  "text": "Best regards,",
                  "explanation": "Correcto. «Best regards» (saludos cordiales) es un cierre formal típico de email."
                },
                {
                  "id": "c",
                  "text": "See ya later!",
                  "explanation": "«See ya later!» es coloquial, no sirve para un email formal."
                },
                {
                  "id": "d",
                  "text": "Thanks mate,",
                  "explanation": "«Thanks mate» es informal (mate = colega)."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q5",
              "question": "Choose the correct use of “should”:",
              "options": [
                {
                  "id": "a",
                  "text": "You shoulded check the document.",
                  "explanation": "«Shoulded» no existe: «should» nunca cambia de forma."
                },
                {
                  "id": "b",
                  "text": "You should checking the document.",
                  "explanation": "Incorrecto: después de «should» va el verbo en infinitivo sin «-ing»."
                },
                {
                  "id": "c",
                  "text": "You should check the document before sending it.",
                  "explanation": "Correcto. «Should» + verbo en infinitivo sin «to»: deberías revisar el documento."
                },
                {
                  "id": "d",
                  "text": "You should to check the document.",
                  "explanation": "Incorrecto: después de «should» no va «to»."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q6",
              "question": "What does “confirm an appointment” mean?",
              "options": [
                {
                  "id": "a",
                  "text": "Forget the meeting",
                  "explanation": "Incorrecto: «forget» es olvidar; confirmar es lo contrario."
                },
                {
                  "id": "b",
                  "text": "Cancel the meeting",
                  "explanation": "Incorrecto: cancelar es «cancel»."
                },
                {
                  "id": "c",
                  "text": "Change the meeting place",
                  "explanation": "Incorrecto: cambiar el sitio sería «change the venue / place»."
                },
                {
                  "id": "d",
                  "text": "Say that the meeting will happen",
                  "explanation": "Correcto. «Confirm an appointment» es decir que la cita o reunión sigue en pie."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q7",
              "question": "Choose the correct response to: “Can I help you?”",
              "options": [
                {
                  "id": "a",
                  "text": "Yes, I need some information.",
                  "explanation": "Correcto. Es una respuesta educada y natural: sí, necesito información."
                },
                {
                  "id": "b",
                  "text": "What are you talking about?",
                  "explanation": "Es una respuesta borde y no contesta a la oferta de ayuda."
                },
                {
                  "id": "c",
                  "text": "I’m fine, go away.",
                  "explanation": "Es maleducada (go away = vete)."
                },
                {
                  "id": "d",
                  "text": "No problem, thank you.",
                  "explanation": "«No problem, thank you» no encaja: suena a responder a un agradecimiento, no a una oferta."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q8",
              "question": "What does “attached” mean in an email?",
              "options": [
                {
                  "id": "a",
                  "text": "A document is included",
                  "explanation": "Correcto. «Attached» (adjunto) indica que el email lleva un archivo incluido."
                },
                {
                  "id": "b",
                  "text": "The sender is online",
                  "explanation": "Incorrecto: estar conectado sería «online»."
                },
                {
                  "id": "c",
                  "text": "The email is urgent",
                  "explanation": "Incorrecto: urgente sería «urgent»."
                },
                {
                  "id": "d",
                  "text": "The message is finished",
                  "explanation": "Incorrecto: terminado sería «finished»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q9",
              "question": "Which expression is a polite request?",
              "options": [
                {
                  "id": "a",
                  "text": "Could you send me the report, please?",
                  "explanation": "Correcto. «Could you…, please?» es la forma educada de pedir algo."
                },
                {
                  "id": "b",
                  "text": "You send me the report.",
                  "explanation": "Suena a orden y le falta el «please»."
                },
                {
                  "id": "c",
                  "text": "Give me the report now.",
                  "explanation": "Es una orden directa («now» la hace aún más brusca)."
                },
                {
                  "id": "d",
                  "text": "I want that report.",
                  "explanation": "«I want» suena exigente; lo educado es «I would like»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q10",
              "question": "Which of these is a formal email opening?",
              "options": [
                {
                  "id": "a",
                  "text": "Dear Mr. Johnson,",
                  "explanation": "Correcto. «Dear Mr. + apellido» es el saludo formal estándar."
                },
                {
                  "id": "b",
                  "text": "Hello buddy,",
                  "explanation": "«Buddy» (colega) es informal."
                },
                {
                  "id": "c",
                  "text": "Hey, what’s up?",
                  "explanation": "«What's up?» es muy coloquial."
                },
                {
                  "id": "d",
                  "text": "Hi there!",
                  "explanation": "«Hi there!» es informal."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q11",
              "question": "What does “hands-on experience” mean in a professional context?",
              "options": [
                {
                  "id": "a",
                  "text": "Learning through games",
                  "explanation": "Incorrecto: no tiene que ver con juegos."
                },
                {
                  "id": "b",
                  "text": "Reading technical manuals",
                  "explanation": "Incorrecto: leer manuales es teoría, no práctica."
                },
                {
                  "id": "c",
                  "text": "Volunteering outside the company",
                  "explanation": "Incorrecto: no se refiere al voluntariado."
                },
                {
                  "id": "d",
                  "text": "Practical work-related experience",
                  "explanation": "Correcto. «Hands-on experience» es experiencia práctica, haciendo el trabajo de verdad."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q12",
              "question": "How do you introduce yourself in a professional conversation?",
              "options": [
                {
                  "id": "a",
                  "text": "My name is Ana. I work in logistics.",
                  "explanation": "Correcto. Dices tu nombre y a qué te dedicas: así se presenta uno en el trabajo."
                },
                {
                  "id": "b",
                  "text": "Guess who I am?",
                  "explanation": "Es un juego de adivinar, nada profesional."
                },
                {
                  "id": "c",
                  "text": "What’s your job again?",
                  "explanation": "Es una pregunta al otro, no una presentación."
                },
                {
                  "id": "d",
                  "text": "Hello! Long time no see!",
                  "explanation": "«Long time no see» es para alguien que ya conoces, y es informal."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q13",
              "question": "What does “I look forward to your reply” mean in an email?",
              "options": [
                {
                  "id": "a",
                  "text": "Goodbye forever.",
                  "explanation": "Incorrecto: no es una despedida para siempre."
                },
                {
                  "id": "b",
                  "text": "I’m going to ignore your message.",
                  "explanation": "Incorrecto: dice lo contrario, que esperas su respuesta."
                },
                {
                  "id": "c",
                  "text": "I hope you answer me soon.",
                  "explanation": "Correcto. Significa «quedo a la espera de su respuesta»."
                },
                {
                  "id": "d",
                  "text": "This message is confusing.",
                  "explanation": "Incorrecto: no habla de que el mensaje sea confuso."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q14",
              "question": "What is the formal way to offer help?",
              "options": [
                {
                  "id": "a",
                  "text": "Shall I help you with the order?",
                  "explanation": "Correcto. «Shall I…?» sirve para ofrecer ayuda de forma educada."
                },
                {
                  "id": "b",
                  "text": "What do you want?",
                  "explanation": "«What do you want?» suena brusco."
                },
                {
                  "id": "c",
                  "text": "Do it now or not.",
                  "explanation": "Es una orden, no una oferta de ayuda."
                },
                {
                  "id": "d",
                  "text": "I don’t care.",
                  "explanation": "Significa «me da igual»: no ofrece nada."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q15",
              "question": "What is the correct word order in this sentence?",
              "options": [
                {
                  "id": "a",
                  "text": "At 9 o’clock she work starts.",
                  "explanation": "Orden incorrecto: el sujeto va primero y el verbo es «starts»."
                },
                {
                  "id": "b",
                  "text": "She starts work at 9 o’clock.",
                  "explanation": "Correcto. Orden normal en inglés: sujeto + verbo + complemento + tiempo."
                },
                {
                  "id": "c",
                  "text": "Work at 9 o’clock starts she.",
                  "explanation": "Orden incorrecto: el sujeto «she» no puede ir al final."
                },
                {
                  "id": "d",
                  "text": "Starts she at 9 o’clock work.",
                  "explanation": "Orden incorrecto: en una afirmación el verbo no va delante del sujeto."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q16",
              "question": "Which sentence uses a possessive adjective correctly?",
              "options": [
                {
                  "id": "a",
                  "text": "This is mine folder.",
                  "explanation": "«Mine» es pronombre y va solo (this folder is mine); delante de un nombre va «my»."
                },
                {
                  "id": "b",
                  "text": "This is my folder.",
                  "explanation": "Correcto. «My» es el adjetivo posesivo y va delante del nombre: my folder."
                },
                {
                  "id": "c",
                  "text": "This is I folder.",
                  "explanation": "«I» es pronombre sujeto, no posesivo."
                },
                {
                  "id": "d",
                  "text": "This is me folder.",
                  "explanation": "«Me» es pronombre objeto, no posesivo."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q17",
              "question": "Which sentence is correct?",
              "options": [
                {
                  "id": "a",
                  "text": "I’m checking the inventory now.",
                  "explanation": "Correcto. Present continuous (am + verbo-ing) para algo que haces ahora mismo."
                },
                {
                  "id": "b",
                  "text": "I check the inventory now.",
                  "explanation": "Con «now» se usa el present continuous, no el present simple."
                },
                {
                  "id": "c",
                  "text": "I checking the inventory now.",
                  "explanation": "Falta el verbo «am»: I'm checking."
                },
                {
                  "id": "d",
                  "text": "I’m check the inventory now.",
                  "explanation": "Falta el «-ing»: I'm checking."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q18",
              "question": "Choose the correct demonstrative pronoun: “___ files are ready to print.”",
              "options": [
                {
                  "id": "a",
                  "text": "Those one",
                  "explanation": "«Those one» es incorrecto: «one» es singular y «files» es plural."
                },
                {
                  "id": "b",
                  "text": "This",
                  "explanation": "«This» es singular y «files» es plural."
                },
                {
                  "id": "c",
                  "text": "That",
                  "explanation": "«That» es singular y «files» es plural."
                },
                {
                  "id": "d",
                  "text": "These",
                  "explanation": "Correcto. «These» es plural y sirve para cosas cercanas: these files."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q19",
              "question": "What is the correct quantifier in this sentence? “There are ___ reports on the table.”",
              "options": [
                {
                  "id": "a",
                  "text": "many",
                  "explanation": "Correcto. «Many» va con nombres contables en plural (reports)."
                },
                {
                  "id": "b",
                  "text": "much",
                  "explanation": "«Much» va con incontables (much time), no con «reports»."
                },
                {
                  "id": "c",
                  "text": "a",
                  "explanation": "«A» es singular y «reports» es plural."
                },
                {
                  "id": "d",
                  "text": "any",
                  "explanation": "«Any» se usa en preguntas y negativas, no en una afirmación así."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT1"
            },
            {
              "id": "ingles-ut1-q20",
              "question": "In which sentence is the vocabulary used in a professional way?",
              "options": [
                {
                  "id": "a",
                  "text": "The technician watched TV.",
                  "explanation": "Ver la tele no es vocabulario del trabajo."
                },
                {
                  "id": "b",
                  "text": "The technician loves pizza.",
                  "explanation": "Que le guste la pizza no tiene que ver con el trabajo."
                },
                {
                  "id": "c",
                  "text": "The technician repaired the engine yesterday.",
                  "explanation": "Correcto. «Repaired the engine» (reparó el motor) es vocabulario profesional."
                },
                {
                  "id": "d",
                  "text": "The technician played football yesterday.",
                  "explanation": "Jugar al fútbol no es vocabulario del trabajo."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT1"
            }
          ]
        },
        {
          "id": "ut2",
          "title": "Unidad 2",
          "questions": [
            {
              "id": "ingles-ut2-q1",
              "question": "Which sentence shows correct structure in a report?",
              "options": [
                {
                  "id": "a",
                  "text": "The team completed the project on time.",
                  "explanation": "Correcto. Sujeto + verbo en pasado + complemento: el equipo terminó el proyecto a tiempo."
                },
                {
                  "id": "b",
                  "text": "The project was time completed.",
                  "explanation": "Orden incorrecto: «was time completed» no tiene sentido."
                },
                {
                  "id": "c",
                  "text": "Project team on time complete.",
                  "explanation": "Faltan palabras y el orden está mal."
                },
                {
                  "id": "d",
                  "text": "The team complete the project on time.",
                  "explanation": "Si es pasado debe ser «completed»; «the team complete» no concuerda."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q2",
              "question": "What is the correct way to ask for clarification?",
              "options": [
                {
                  "id": "a",
                  "text": "Could you please repeat that?",
                  "explanation": "Correcto. «Could you please repeat that?» es la forma educada de pedir que lo repitan."
                },
                {
                  "id": "b",
                  "text": "Say again!",
                  "explanation": "«Say again!» suena brusco."
                },
                {
                  "id": "c",
                  "text": "Repeat!",
                  "explanation": "«Repeat!» es una orden seca."
                },
                {
                  "id": "d",
                  "text": "What?",
                  "explanation": "«What?» es maleducado en un contexto profesional."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q3",
              "question": "Choose a suitable phrase to end a professional message:",
              "options": [
                {
                  "id": "a",
                  "text": "Luv u",
                  "explanation": "«Luv u» es muy informal (te quiero)."
                },
                {
                  "id": "b",
                  "text": "See ya",
                  "explanation": "«See ya» es coloquial."
                },
                {
                  "id": "c",
                  "text": "Cheers mate",
                  "explanation": "«Cheers mate» es informal."
                },
                {
                  "id": "d",
                  "text": "Kind regards",
                  "explanation": "Correcto. «Kind regards» (un saludo cordial) es un cierre profesional."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q4",
              "question": "What does “Dear Sir or Madam” indicate?",
              "options": [
                {
                  "id": "a",
                  "text": "Very informal style",
                  "explanation": "Incorrecto: es lo contrario, muy formal."
                },
                {
                  "id": "b",
                  "text": "Subject title",
                  "explanation": "Incorrecto: no es un asunto, es un saludo."
                },
                {
                  "id": "c",
                  "text": "Close friendship",
                  "explanation": "Incorrecto: se usa cuando no conoces a la persona."
                },
                {
                  "id": "d",
                  "text": "Formal greeting",
                  "explanation": "Correcto. Es el saludo formal cuando no sabes el nombre (Estimado señor o señora)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q5",
              "question": "In the sentence “They repaired the machine,” what is the verb tense?",
              "options": [
                {
                  "id": "a",
                  "text": "Past Simple",
                  "explanation": "Correcto. «Repaired» es el pasado de «repair»: past simple."
                },
                {
                  "id": "b",
                  "text": "Present Continuous",
                  "explanation": "Present continuous sería «are repairing»."
                },
                {
                  "id": "c",
                  "text": "Future",
                  "explanation": "Futuro sería «will repair»."
                },
                {
                  "id": "d",
                  "text": "Present Simple",
                  "explanation": "Present simple sería «repair»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q6",
              "question": "What is a professional way to begin an email?",
              "options": [
                {
                  "id": "a",
                  "text": "Dear Mr. López,",
                  "explanation": "Correcto. «Dear Mr. + apellido» es el inicio formal de un email."
                },
                {
                  "id": "b",
                  "text": "Hey buddy!",
                  "explanation": "«Hey buddy» es informal."
                },
                {
                  "id": "c",
                  "text": "Yo!",
                  "explanation": "«Yo!» es muy coloquial."
                },
                {
                  "id": "d",
                  "text": "What’s up?",
                  "explanation": "«What's up?» es informal."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q7",
              "question": "What is “scanning” in reading?",
              "options": [
                {
                  "id": "a",
                  "text": "Searching for specific information",
                  "explanation": "Correcto. «Scanning» es leer por encima buscando un dato concreto (una fecha, un nombre…)."
                },
                {
                  "id": "b",
                  "text": "Reading aloud for fun",
                  "explanation": "Incorrecto: leer en voz alta es «reading aloud»."
                },
                {
                  "id": "c",
                  "text": "Reading every word slowly",
                  "explanation": "Incorrecto: eso es lectura detallada, lo contrario de scanning."
                },
                {
                  "id": "d",
                  "text": "Ignoring the whole text",
                  "explanation": "Incorrecto: scanning sí mira el texto, buscando algo concreto."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q8",
              "question": "In a professional glossary, what should each entry include?",
              "options": [
                {
                  "id": "a",
                  "text": "Word, meaning, example",
                  "explanation": "Correcto. Un glosario lleva la palabra, su significado y un ejemplo de uso."
                },
                {
                  "id": "b",
                  "text": "Word, favourite emoji, music",
                  "explanation": "Los emojis y la música no tienen sentido en un glosario profesional."
                },
                {
                  "id": "c",
                  "text": "Translation in three languages",
                  "explanation": "No hace falta traducir a tres idiomas."
                },
                {
                  "id": "d",
                  "text": "Word only",
                  "explanation": "Solo la palabra no basta: hay que poner qué significa."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q9",
              "question": "What does “shift” mean in a professional schedule?",
              "options": [
                {
                  "id": "a",
                  "text": "The cleaning task",
                  "explanation": "Incorrecto: la limpieza sería «cleaning task»."
                },
                {
                  "id": "b",
                  "text": "The time you start and finish work",
                  "explanation": "Correcto. «Shift» es el turno: la hora a la que entras y sales del trabajo."
                },
                {
                  "id": "c",
                  "text": "The break time",
                  "explanation": "Incorrecto: el descanso es «break»."
                },
                {
                  "id": "d",
                  "text": "The training room",
                  "explanation": "Incorrecto: la sala de formación es «training room»."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q10",
              "question": "Which sentence is correct in past simple?",
              "options": [
                {
                  "id": "a",
                  "text": "I checked the report yesterday.",
                  "explanation": "Correcto. Past simple (checked) con «yesterday»."
                },
                {
                  "id": "b",
                  "text": "I have check the report yesterday.",
                  "explanation": "Mal: con «yesterday» no se usa present perfect, y además faltaría «checked»."
                },
                {
                  "id": "c",
                  "text": "I am checking the report yesterday.",
                  "explanation": "El present continuous no se usa con «yesterday»."
                },
                {
                  "id": "d",
                  "text": "I checks the report yesterday.",
                  "explanation": "Mal: «checks» es presente y lleva «-s» con «I»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q11",
              "question": "What type of word is “finally” in this sentence: “Finally, complete the form.”?",
              "options": [
                {
                  "id": "a",
                  "text": "Preposition",
                  "explanation": "Incorrecto: una preposición sería «in», «on», «at»…"
                },
                {
                  "id": "b",
                  "text": "Noun",
                  "explanation": "Incorrecto: no es un nombre."
                },
                {
                  "id": "c",
                  "text": "Sequencing connector",
                  "explanation": "Correcto. «Finally» es un conector de secuencia: marca el último paso."
                },
                {
                  "id": "d",
                  "text": "Adjective",
                  "explanation": "Incorrecto: no describe a un nombre, así que no es adjetivo."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q12",
              "question": "Choose the correct use of a workplace verb:",
              "options": [
                {
                  "id": "a",
                  "text": "We getted the order last Monday.",
                  "explanation": "«Getted» no existe: el pasado de «get» es «got»."
                },
                {
                  "id": "b",
                  "text": "We was received the order last Monday.",
                  "explanation": "Mal: con «we» es «were», y aquí no hace falta pasiva."
                },
                {
                  "id": "c",
                  "text": "We received the order last Monday.",
                  "explanation": "Correcto. Past simple regular: received (recibimos el pedido)."
                },
                {
                  "id": "d",
                  "text": "We receives the order last Monday.",
                  "explanation": "Mal: «receives» es presente de tercera persona, y no concuerda con «we»."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q13",
              "question": "Which tool is best for checking vocabulary meaning in context?",
              "options": [
                {
                  "id": "a",
                  "text": "Photoshop",
                  "explanation": "Photoshop es para editar imágenes."
                },
                {
                  "id": "b",
                  "text": "Netflix",
                  "explanation": "Netflix es para ver series."
                },
                {
                  "id": "c",
                  "text": "Cambridge Dictionary",
                  "explanation": "Correcto. Un diccionario como Cambridge da el significado y ejemplos de uso."
                },
                {
                  "id": "d",
                  "text": "Instagram",
                  "explanation": "Instagram es una red social."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q14",
              "question": "What is the main purpose of an instruction manual?",
              "options": [
                {
                  "id": "a",
                  "text": "To share personal opinions",
                  "explanation": "Incorrecto: un manual no da opiniones personales."
                },
                {
                  "id": "b",
                  "text": "To advertise a product",
                  "explanation": "Incorrecto: eso sería un anuncio."
                },
                {
                  "id": "c",
                  "text": "To explain how to complete a task",
                  "explanation": "Correcto. Un manual explica paso a paso cómo hacer una tarea."
                },
                {
                  "id": "d",
                  "text": "To invite someone to an event",
                  "explanation": "Incorrecto: eso sería una invitación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q15",
              "question": "What is the correct structure for a short workplace email?",
              "options": [
                {
                  "id": "a",
                  "text": "Greeting – Message – Closing",
                  "explanation": "Correcto. Saludo, mensaje y despedida: la estructura básica de un email corto."
                },
                {
                  "id": "b",
                  "text": "Title – Signature – Address",
                  "explanation": "Desordenado: la firma va al final, no después del título."
                },
                {
                  "id": "c",
                  "text": "Message – Closing – Title",
                  "explanation": "Desordenado: el título no va al final."
                },
                {
                  "id": "d",
                  "text": "Image – Greeting – Link",
                  "explanation": "Una imagen no va antes del saludo."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q16",
              "question": "What does the word “delivery” usually refer to in a workplace context?",
              "options": [
                {
                  "id": "a",
                  "text": "A phone call with a client",
                  "explanation": "Incorrecto: una llamada es «phone call»."
                },
                {
                  "id": "b",
                  "text": "The arrival of goods or materials",
                  "explanation": "Correcto. «Delivery» es la entrega o llegada de mercancías o materiales."
                },
                {
                  "id": "c",
                  "text": "A scheduled break",
                  "explanation": "Incorrecto: un descanso es «break»."
                },
                {
                  "id": "d",
                  "text": "A job interview",
                  "explanation": "Incorrecto: una entrevista es «job interview»."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q17",
              "question": "What kind of document is used to register a workplace incident?",
              "options": [
                {
                  "id": "a",
                  "text": "Menu",
                  "explanation": "Un menú no sirve para registrar incidentes."
                },
                {
                  "id": "b",
                  "text": "Poster",
                  "explanation": "Un póster es para anunciar algo."
                },
                {
                  "id": "c",
                  "text": "Invitation",
                  "explanation": "Una invitación es para eventos."
                },
                {
                  "id": "d",
                  "text": "Report",
                  "explanation": "Correcto. Un incidente se registra en un informe («report»)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q18",
              "question": "Choose the correct sentence using a time marker:",
              "options": [
                {
                  "id": "a",
                  "text": "I finish the checklist two hours ago.",
                  "explanation": "Mal: con «ago» hay que usar pasado (finished)."
                },
                {
                  "id": "b",
                  "text": "I finish checklist two hour.",
                  "explanation": "Faltan «the», la «-s» de «hours», «ago» y el pasado."
                },
                {
                  "id": "c",
                  "text": "I finished the checklist two hours ago.",
                  "explanation": "Correcto. Past simple (finished) + «two hours ago» (hace dos horas)."
                },
                {
                  "id": "d",
                  "text": "I am finishing the checklist ago.",
                  "explanation": "Mal: «ago» no se usa con present continuous."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q19",
              "question": "Choose the correct sentence using vocabulary from the unit:",
              "options": [
                {
                  "id": "a",
                  "text": "The technician singing the cables.",
                  "explanation": "«Singing» (cantando) no tiene sentido y falta el verbo «is»."
                },
                {
                  "id": "b",
                  "text": "The technician inspection cables.",
                  "explanation": "«Inspection» es un nombre; hace falta un verbo."
                },
                {
                  "id": "c",
                  "text": "The technician will be cables.",
                  "explanation": "«Will be cables» no tiene sentido."
                },
                {
                  "id": "d",
                  "text": "The technician inspected the cables.",
                  "explanation": "Correcto. «Inspected» es el pasado de «inspect»: el técnico inspeccionó los cables."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT2"
            },
            {
              "id": "ingles-ut2-q20",
              "question": "What is the past simple of the verb “send”?",
              "options": [
                {
                  "id": "a",
                  "text": "Sent",
                  "explanation": "Correcto. «Send» es irregular: su pasado es «sent»."
                },
                {
                  "id": "b",
                  "text": "Send",
                  "explanation": "«Send» es el presente, no el pasado."
                },
                {
                  "id": "c",
                  "text": "Sended",
                  "explanation": "«Sended» no existe: «send» es irregular."
                },
                {
                  "id": "d",
                  "text": "Sented",
                  "explanation": "«Sented» no existe."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT2"
            }
          ]
        },
        {
          "id": "ut3",
          "title": "Unidad 3",
          "questions": [
            {
              "id": "ingles-ut3-q1",
              "question": "Which is a correct passive sentence using Present Perfect?",
              "options": [
                {
                  "id": "a",
                  "text": "The product delivered.",
                  "explanation": "Le falta «has been»: tal cual es una frase activa incompleta."
                },
                {
                  "id": "b",
                  "text": "Has been deliver the product.",
                  "explanation": "Orden incorrecto, y falta «delivered» en participio."
                },
                {
                  "id": "c",
                  "text": "The product has been delivered.",
                  "explanation": "Correcto. Pasiva en present perfect: has been + participio (delivered)."
                },
                {
                  "id": "d",
                  "text": "It delivers already.",
                  "explanation": "Es activa y en presente, no pasiva."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q2",
              "question": "Which phrase is commonly used in a job interview?",
              "options": [
                {
                  "id": "a",
                  "text": "I just here to try.",
                  "explanation": "Mal construida (falta «am») y da mala impresión."
                },
                {
                  "id": "b",
                  "text": "I don’t know what to say.",
                  "explanation": "Da mala impresión en una entrevista."
                },
                {
                  "id": "c",
                  "text": "I’m very motivated and enjoy learning.",
                  "explanation": "Correcto. Muestra motivación y ganas de aprender, justo lo que buscan."
                },
                {
                  "id": "d",
                  "text": "I like stuff.",
                  "explanation": "Es muy pobre e informal («stuff» = cosas)."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q3",
              "question": "Choose the correct job interview answer using Present Perfect.",
              "options": [
                {
                  "id": "a",
                  "text": "I’ve worked in a logistics company for two years.",
                  "explanation": "Correcto. Present perfect (I've worked) + «for two years»: llevo dos años trabajando."
                },
                {
                  "id": "b",
                  "text": "I work in a logistics company two years.",
                  "explanation": "Para «llevar tiempo haciendo algo» se usa present perfect, no presente."
                },
                {
                  "id": "c",
                  "text": "I have working in logistics two years.",
                  "explanation": "«Have working» no existe: es «have worked» o «have been working»."
                },
                {
                  "id": "d",
                  "text": "I worked logistics.",
                  "explanation": "Le faltan palabras y no indica el tiempo."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q4",
              "question": "Which sentence contains a passive construction?",
              "options": [
                {
                  "id": "a",
                  "text": "The report is submitted every Friday.",
                  "explanation": "Correcto. «Is submitted» (se entrega) es pasiva: is + participio."
                },
                {
                  "id": "b",
                  "text": "They submitting the report.",
                  "explanation": "Mal construida (falta «are») y además es activa."
                },
                {
                  "id": "c",
                  "text": "He submits the report every Friday.",
                  "explanation": "Es activa: el sujeto «he» hace la acción."
                },
                {
                  "id": "d",
                  "text": "Submit the report now.",
                  "explanation": "Es una orden (imperativo), no pasiva."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q5",
              "question": "What expression shows willingness to help in the workplace?",
              "options": [
                {
                  "id": "a",
                  "text": "Not my job.",
                  "explanation": "Significa «no es mi trabajo»: lo contrario de ayudar."
                },
                {
                  "id": "b",
                  "text": "I don’t want to help.",
                  "explanation": "Dice claramente que no quiere ayudar."
                },
                {
                  "id": "c",
                  "text": "Ask someone else.",
                  "explanation": "Manda al otro a otra persona."
                },
                {
                  "id": "d",
                  "text": "I’d be happy to assist you.",
                  "explanation": "Correcto. «I'd be happy to assist you» = estaré encantado de ayudarle."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q6",
              "question": "Choose the correct polite request using “Would you mind…?”",
              "options": [
                {
                  "id": "a",
                  "text": "Would you mind to explain it again?",
                  "explanation": "Mal: después de «Would you mind» va verbo con «-ing», no «to»."
                },
                {
                  "id": "b",
                  "text": "Do you explain again please?",
                  "explanation": "No es la estructura «Would you mind…?» y está mal construida."
                },
                {
                  "id": "c",
                  "text": "Explain it again, please.",
                  "explanation": "Es educada, pero no usa «Would you mind…?»."
                },
                {
                  "id": "d",
                  "text": "Would you mind explaining it again?",
                  "explanation": "Correcto. «Would you mind + verbo-ing?»: ¿te importaría explicarlo otra vez?"
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q7",
              "question": "What expression shows disagreement politely?",
              "options": [
                {
                  "id": "a",
                  "text": "That’s wrong.",
                  "explanation": "Demasiado directo: suena brusco."
                },
                {
                  "id": "b",
                  "text": "I get your point, but I have a different opinion.",
                  "explanation": "Correcto. Reconoces su idea y luego das la tuya: desacuerdo educado."
                },
                {
                  "id": "c",
                  "text": "No, I don’t like it.",
                  "explanation": "Es directo y poco educado."
                },
                {
                  "id": "d",
                  "text": "You are not right.",
                  "explanation": "Es directo y puede ofender."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q8",
              "question": "Which is a correct polite offer?",
              "options": [
                {
                  "id": "a",
                  "text": "You want coffee?",
                  "explanation": "Pregunta incompleta (falta «Do») e informal."
                },
                {
                  "id": "b",
                  "text": "I give you coffee?",
                  "explanation": "«I give you coffee?» está mal construida."
                },
                {
                  "id": "c",
                  "text": "Would you like a cup of coffee?",
                  "explanation": "Correcto. «Would you like…?» es la forma educada de ofrecer algo."
                },
                {
                  "id": "d",
                  "text": "Take a coffee.",
                  "explanation": "Es una orden, no una oferta educada."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q9",
              "question": "Which sentence uses the Present Simple correctly in a workplace context?",
              "options": [
                {
                  "id": "a",
                  "text": "She manages the customer database.",
                  "explanation": "Correcto. Present simple (manages) para una tarea habitual del trabajo."
                },
                {
                  "id": "b",
                  "text": "She managed the customer database.",
                  "explanation": "Está en pasado, no en presente."
                },
                {
                  "id": "c",
                  "text": "She is manage the customer database.",
                  "explanation": "Mal: «is manage» mezcla dos tiempos."
                },
                {
                  "id": "d",
                  "text": "She managing the customer database.",
                  "explanation": "Falta «is»: she is managing."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q10",
              "question": "Which phrase uses Present Continuous correctly in context?",
              "options": [
                {
                  "id": "a",
                  "text": "I am update the inventory.",
                  "explanation": "Mal: después de «am» va el verbo con «-ing» (updating)."
                },
                {
                  "id": "b",
                  "text": "I’m updating the inventory now.",
                  "explanation": "Correcto. Present continuous (I'm updating) + «now»."
                },
                {
                  "id": "c",
                  "text": "I update the inventory now.",
                  "explanation": "Con «now» se usa present continuous."
                },
                {
                  "id": "d",
                  "text": "I updating now.",
                  "explanation": "Falta «am» y falta el objeto."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q11",
              "question": "What is the correct polite request in a formal register?",
              "options": [
                {
                  "id": "a",
                  "text": "Could you please send me the report?",
                  "explanation": "Correcto. «Could you please…?» es la petición formal y educada."
                },
                {
                  "id": "b",
                  "text": "You send me the report now?",
                  "explanation": "Pregunta mal construida y sin «please»."
                },
                {
                  "id": "c",
                  "text": "Give me the report.",
                  "explanation": "Es una orden directa."
                },
                {
                  "id": "d",
                  "text": "Can you send report now?",
                  "explanation": "Suena brusca y le falta «the»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q12",
              "question": "Which expression is appropriate for opening a formal meeting?",
              "options": [
                {
                  "id": "a",
                  "text": "What’s up everyone?",
                  "explanation": "«What's up» es muy informal."
                },
                {
                  "id": "b",
                  "text": "Good morning, thank you all for coming.",
                  "explanation": "Correcto. Saludar y agradecer la asistencia es la apertura formal típica."
                },
                {
                  "id": "c",
                  "text": "Hey guys, let’s start.",
                  "explanation": "«Hey guys» es informal."
                },
                {
                  "id": "d",
                  "text": "Hello, okay let’s go.",
                  "explanation": "«Okay let's go» es demasiado informal."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q13",
              "question": "What would you say to close a professional phone call?",
              "options": [
                {
                  "id": "a",
                  "text": "Thank you for your time. Have a nice day.",
                  "explanation": "Correcto. Agradecer su tiempo y desear un buen día: cierre profesional."
                },
                {
                  "id": "b",
                  "text": "So that’s it.",
                  "explanation": "Demasiado seco."
                },
                {
                  "id": "c",
                  "text": "Okay, bye.",
                  "explanation": "Demasiado informal."
                },
                {
                  "id": "d",
                  "text": "Later!",
                  "explanation": "«Later!» es coloquial."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q14",
              "question": "What connector best introduces a contrasting idea?",
              "options": [
                {
                  "id": "a",
                  "text": "However",
                  "explanation": "Correcto. «However» (sin embargo) introduce una idea contraria."
                },
                {
                  "id": "b",
                  "text": "Because",
                  "explanation": "«Because» da una causa, no un contraste."
                },
                {
                  "id": "c",
                  "text": "First",
                  "explanation": "«First» marca el primer paso."
                },
                {
                  "id": "d",
                  "text": "For example",
                  "explanation": "«For example» introduce un ejemplo."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q15",
              "question": "Which of these expressions is informal?",
              "options": [
                {
                  "id": "a",
                  "text": "Could I step out for a moment?",
                  "explanation": "Es una petición educada y formal."
                },
                {
                  "id": "b",
                  "text": "I would like to leave now, if that’s okay.",
                  "explanation": "Es educada y formal."
                },
                {
                  "id": "c",
                  "text": "I’m off now, see you later!",
                  "explanation": "Correcto. «I'm off now, see you later!» es informal: contracción y lenguaje coloquial."
                },
                {
                  "id": "d",
                  "text": "May I take a short break?",
                  "explanation": "Es formal («May I…?»)."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q16",
              "question": "Which is a polite way to ask for repetition?",
              "options": [
                {
                  "id": "a",
                  "text": "What you say?",
                  "explanation": "Mal construida y brusca (faltaría «did»)."
                },
                {
                  "id": "b",
                  "text": "Repeat that!",
                  "explanation": "Es una orden brusca."
                },
                {
                  "id": "c",
                  "text": "Say again.",
                  "explanation": "Seca y poco educada."
                },
                {
                  "id": "d",
                  "text": "Sorry, could you repeat that please?",
                  "explanation": "Correcto. «Sorry, could you repeat that please?» es la forma educada."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q17",
              "question": "Which connector best introduces the first step of a process?",
              "options": [
                {
                  "id": "a",
                  "text": "Then",
                  "explanation": "«Then» (después) va en medio del proceso."
                },
                {
                  "id": "b",
                  "text": "First",
                  "explanation": "Correcto. «First» (primero) introduce el primer paso."
                },
                {
                  "id": "c",
                  "text": "Finally",
                  "explanation": "«Finally» va en el último paso."
                },
                {
                  "id": "d",
                  "text": "After that",
                  "explanation": "«After that» (después de eso) va en medio."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q18",
              "question": "Select the correct use of sequencing connectors.",
              "options": [
                {
                  "id": "a",
                  "text": "First, log in. Then, upload the file.",
                  "explanation": "Correcto. «First» y luego «Then»: los pasos están en orden."
                },
                {
                  "id": "b",
                  "text": "Upload file. Then first.",
                  "explanation": "«Then first» no tiene sentido."
                },
                {
                  "id": "c",
                  "text": "Uploading is first.",
                  "explanation": "No usa conectores de secuencia correctamente."
                },
                {
                  "id": "d",
                  "text": "File log, then it upload.",
                  "explanation": "Frase sin sentido."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q19",
              "question": "Choose the correct modal for polite permission.",
              "options": [
                {
                  "id": "a",
                  "text": "I must leave early.",
                  "explanation": "«Must» expresa obligación, no pide permiso."
                },
                {
                  "id": "b",
                  "text": "I leaving now.",
                  "explanation": "Falta «am» y no pide permiso."
                },
                {
                  "id": "c",
                  "text": "I have to leave early.",
                  "explanation": "«Have to» expresa obligación, no permiso."
                },
                {
                  "id": "d",
                  "text": "Could I leave a bit earlier today?",
                  "explanation": "Correcto. «Could I…?» pide permiso de forma educada."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT3"
            },
            {
              "id": "ingles-ut3-q20",
              "question": "Which is the best closing for a mini-presentation?",
              "options": [
                {
                  "id": "a",
                  "text": "No more to say.",
                  "explanation": "Suena brusco."
                },
                {
                  "id": "b",
                  "text": "Okay, I’m done.",
                  "explanation": "Demasiado informal."
                },
                {
                  "id": "c",
                  "text": "That’s all from me. Thank you for listening.",
                  "explanation": "Correcto. Cierras y das las gracias por escuchar: cierre adecuado."
                },
                {
                  "id": "d",
                  "text": "So bye.",
                  "explanation": "Muy informal."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT3"
            }
          ]
        },
        {
          "id": "ut4",
          "title": "Unidad 4",
          "questions": [
            {
              "id": "ingles-ut4-q1",
              "question": "What word best replaces “a lot of” in formal writing?",
              "options": [
                {
                  "id": "a",
                  "text": "Heaps",
                  "explanation": "«Heaps» es coloquial."
                },
                {
                  "id": "b",
                  "text": "Loads",
                  "explanation": "«Loads» es coloquial."
                },
                {
                  "id": "c",
                  "text": "Tons",
                  "explanation": "«Tons» es coloquial."
                },
                {
                  "id": "d",
                  "text": "Numerous",
                  "explanation": "Correcto. «Numerous» (numerosos) es la opción formal de «a lot of»."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q2",
              "question": "Choose the most coherent sentence.",
              "options": [
                {
                  "id": "a",
                  "text": "Form was and signed.",
                  "explanation": "Frase incompleta y desordenada."
                },
                {
                  "id": "b",
                  "text": "It did sign and complete.",
                  "explanation": "Mal construida y poco clara."
                },
                {
                  "id": "c",
                  "text": "Form done is.",
                  "explanation": "Orden incorrecto."
                },
                {
                  "id": "d",
                  "text": "The form is completed and signed.",
                  "explanation": "Correcto. Frase clara y bien construida: el formulario está completado y firmado."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q3",
              "question": "Choose the correct layout order for a delivery note.",
              "options": [
                {
                  "id": "a",
                  "text": "Topic – Body – Footer – Address",
                  "explanation": "No es el orden de un albarán."
                },
                {
                  "id": "b",
                  "text": "Company – Subject – Contents – Closing",
                  "explanation": "No es el orden de un albarán."
                },
                {
                  "id": "c",
                  "text": "Title – Reference – Text – Greetings",
                  "explanation": "No es el orden de un albarán."
                },
                {
                  "id": "d",
                  "text": "Date – Client – Products – Comments – Signature",
                  "explanation": "Correcto. Un albarán (delivery note) lleva fecha, cliente, productos, comentarios y firma."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q4",
              "question": "Choose the best formal request for a professional email.",
              "options": [
                {
                  "id": "a",
                  "text": "I would appreciate it if you could send the report.",
                  "explanation": "Correcto. «I would appreciate it if you could…» es una petición muy formal y educada."
                },
                {
                  "id": "b",
                  "text": "Send me the report right now.",
                  "explanation": "Es una orden brusca."
                },
                {
                  "id": "c",
                  "text": "Can you give me that thing soon?",
                  "explanation": "Informal y poco concreto («that thing»)."
                },
                {
                  "id": "d",
                  "text": "I want that report fast.",
                  "explanation": "Suena exigente e informal."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q5",
              "question": "What is the best opening for a formal message?",
              "options": [
                {
                  "id": "a",
                  "text": "Hey! How’s it going?",
                  "explanation": "Muy informal."
                },
                {
                  "id": "b",
                  "text": "Hiya, it’s me.",
                  "explanation": "Muy informal."
                },
                {
                  "id": "c",
                  "text": "I hope this message finds you well.",
                  "explanation": "Correcto. «I hope this message finds you well» es una apertura formal típica."
                },
                {
                  "id": "d",
                  "text": "Yo! Need something from you.",
                  "explanation": "Muy informal y brusco."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q6",
              "question": "Which verb tense fits: “The client ___ a complaint this morning”?",
              "options": [
                {
                  "id": "a",
                  "text": "Has file",
                  "explanation": "Mal: sería «has filed»."
                },
                {
                  "id": "b",
                  "text": "Files",
                  "explanation": "Es presente, pero «this morning» (ya pasado) pide pasado."
                },
                {
                  "id": "c",
                  "text": "Filed",
                  "explanation": "Correcto. Past simple (filed): el cliente presentó una queja esta mañana."
                },
                {
                  "id": "d",
                  "text": "Filing",
                  "explanation": "Falta el verbo auxiliar."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q7",
              "question": "What connector best expresses consequence?",
              "options": [
                {
                  "id": "a",
                  "text": "Therefore",
                  "explanation": "Correcto. «Therefore» (por lo tanto) expresa una consecuencia."
                },
                {
                  "id": "b",
                  "text": "While",
                  "explanation": "«While» (mientras) indica tiempo o contraste."
                },
                {
                  "id": "c",
                  "text": "So that",
                  "explanation": "«So that» indica finalidad (para que)."
                },
                {
                  "id": "d",
                  "text": "But",
                  "explanation": "«But» indica contraste."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q8",
              "question": "What is the correct structure for a professional email?",
              "options": [
                {
                  "id": "a",
                  "text": "Signature – Introduction – Link – Conclusion",
                  "explanation": "Desordenado: la firma va al final."
                },
                {
                  "id": "b",
                  "text": "Greeting – Purpose – Details – Closing – Signature",
                  "explanation": "Correcto. Saludo, motivo, detalles, despedida y firma: el orden de un email profesional."
                },
                {
                  "id": "c",
                  "text": "Subject – Address – Chart – Salutation",
                  "explanation": "Desordenado y con elementos que no tocan."
                },
                {
                  "id": "d",
                  "text": "Body – Signature – Title – Greeting",
                  "explanation": "Desordenado: el saludo va al principio."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q9",
              "question": "What is the correct demonstrative pronoun in: “___ report is urgent”?",
              "options": [
                {
                  "id": "a",
                  "text": "That one",
                  "explanation": "«That one» se usa sin nombre detrás (that one is urgent)."
                },
                {
                  "id": "b",
                  "text": "These",
                  "explanation": "«These» es plural y «report» es singular."
                },
                {
                  "id": "c",
                  "text": "It’s",
                  "explanation": "«It's» es «it is», no un demostrativo."
                },
                {
                  "id": "d",
                  "text": "This",
                  "explanation": "Correcto. «This» es singular: this report."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q10",
              "question": "Which sentence uses a correct sequencing connector?",
              "options": [
                {
                  "id": "a",
                  "text": "Checking first container label.",
                  "explanation": "Le falta el verbo correcto y el «the»."
                },
                {
                  "id": "b",
                  "text": "First, check the container label.",
                  "explanation": "Correcto. «First, + orden»: primer paso de unas instrucciones."
                },
                {
                  "id": "c",
                  "text": "You should checking the container label firstly.",
                  "explanation": "Mal: después de «should» va el verbo sin «-ing»."
                },
                {
                  "id": "d",
                  "text": "Firsted, check label.",
                  "explanation": "«Firsted» no existe."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q11",
              "question": "What’s the correct past simple sentence in a report?",
              "options": [
                {
                  "id": "a",
                  "text": "The technician repaired the equipment yesterday.",
                  "explanation": "Correcto. Past simple (repaired) + «yesterday»."
                },
                {
                  "id": "b",
                  "text": "The technician was repairing the equipment tomorrow.",
                  "explanation": "Mal: «tomorrow» con pasado no tiene sentido."
                },
                {
                  "id": "c",
                  "text": "The technician has repairing the equipment.",
                  "explanation": "Mal: sería «has repaired»."
                },
                {
                  "id": "d",
                  "text": "The technician repairs the equipment yesterday.",
                  "explanation": "Mal: «repairs» es presente y no va con «yesterday»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q12",
              "question": "What is a professional synonym for “help”?",
              "options": [
                {
                  "id": "a",
                  "text": "Hold",
                  "explanation": "«Hold» significa sujetar."
                },
                {
                  "id": "b",
                  "text": "Aidy",
                  "explanation": "«Aidy» no existe."
                },
                {
                  "id": "c",
                  "text": "Fix",
                  "explanation": "«Fix» significa arreglar, no ayudar."
                },
                {
                  "id": "d",
                  "text": "Assist",
                  "explanation": "Correcto. «Assist» es la forma profesional de decir «help»."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q13",
              "question": "Which word fits a professional tone?",
              "options": [
                {
                  "id": "a",
                  "text": "Request",
                  "explanation": "Correcto. «Request» (solicitar) suena profesional."
                },
                {
                  "id": "b",
                  "text": "Ask for",
                  "explanation": "«Ask for» es correcto, pero menos formal."
                },
                {
                  "id": "c",
                  "text": "Get",
                  "explanation": "«Get» es muy informal."
                },
                {
                  "id": "d",
                  "text": "Want",
                  "explanation": "«Want» suena exigente."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q14",
              "question": "What type of sentence is “We deliver products every day”?",
              "options": [
                {
                  "id": "a",
                  "text": "Present Continuous",
                  "explanation": "Present continuous sería «are delivering»."
                },
                {
                  "id": "b",
                  "text": "Present Simple",
                  "explanation": "Correcto. Present simple: acción habitual (every day)."
                },
                {
                  "id": "c",
                  "text": "Past Simple",
                  "explanation": "Past simple sería «delivered»."
                },
                {
                  "id": "d",
                  "text": "Present Perfect",
                  "explanation": "Present perfect sería «have delivered»."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q15",
              "question": "Which email closing is most appropriate in formal writing?",
              "options": [
                {
                  "id": "a",
                  "text": "Later",
                  "explanation": "Muy informal."
                },
                {
                  "id": "b",
                  "text": "Bye bye",
                  "explanation": "Muy informal."
                },
                {
                  "id": "c",
                  "text": "Cheers",
                  "explanation": "Informal."
                },
                {
                  "id": "d",
                  "text": "Kind regards",
                  "explanation": "Correcto. «Kind regards» es el cierre formal más habitual."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q16",
              "question": "Choose the correct spelling in a professional context.",
              "options": [
                {
                  "id": "a",
                  "text": "Recieved",
                  "explanation": "Falta de ortografía: es «received» (e antes de i después de c)."
                },
                {
                  "id": "b",
                  "text": "Received",
                  "explanation": "Correcto. Se escribe «received»."
                },
                {
                  "id": "c",
                  "text": "Recive",
                  "explanation": "Falta de ortografía."
                },
                {
                  "id": "d",
                  "text": "Receved",
                  "explanation": "Falta de ortografía."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q17",
              "question": "Which of these is a correct use of Present Perfect?",
              "options": [
                {
                  "id": "a",
                  "text": "The manager has approved the budget.",
                  "explanation": "Correcto. Present perfect: has + participio (approved)."
                },
                {
                  "id": "b",
                  "text": "The manager approves the budget yesterday.",
                  "explanation": "Mal: «approves» es presente y no va con «yesterday»."
                },
                {
                  "id": "c",
                  "text": "The manager was approved.",
                  "explanation": "Esa frase dice que aprobaron al manager, no el presupuesto."
                },
                {
                  "id": "d",
                  "text": "The manager had approve it.",
                  "explanation": "Mal: sería «had approved»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q18",
              "question": "Which pronoun is possessive?",
              "options": [
                {
                  "id": "a",
                  "text": "These folders are their",
                  "explanation": "«Their» necesita un nombre detrás (their folders)."
                },
                {
                  "id": "b",
                  "text": "These folders are theirs",
                  "explanation": "Correcto. «Theirs» es pronombre posesivo y va solo: son suyas."
                },
                {
                  "id": "c",
                  "text": "These folders are they",
                  "explanation": "«They» es pronombre sujeto."
                },
                {
                  "id": "d",
                  "text": "These folders are them",
                  "explanation": "«Them» es pronombre objeto."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q19",
              "question": "Which sentence correctly uses Present Perfect in a report?",
              "options": [
                {
                  "id": "a",
                  "text": "We have completed the safety inspection.",
                  "explanation": "Correcto. Present perfect: have + participio (completed)."
                },
                {
                  "id": "b",
                  "text": "We are complete the safety inspection.",
                  "explanation": "Mal: «are complete» no es correcto aquí."
                },
                {
                  "id": "c",
                  "text": "We completed the safety inspection tomorrow.",
                  "explanation": "Mal: pasado con «tomorrow» no tiene sentido."
                },
                {
                  "id": "d",
                  "text": "We completes the safety inspection.",
                  "explanation": "Mal: con «we» no lleva «-s»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT4"
            },
            {
              "id": "ingles-ut4-q20",
              "question": "Which is an example of a formal apology in writing?",
              "options": [
                {
                  "id": "a",
                  "text": "My bad.",
                  "explanation": "Muy informal."
                },
                {
                  "id": "b",
                  "text": "Sorry for that.",
                  "explanation": "Es informal y poco concreto."
                },
                {
                  "id": "c",
                  "text": "Oops, didn’t mean that.",
                  "explanation": "Muy informal."
                },
                {
                  "id": "d",
                  "text": "I apologise for the delay.",
                  "explanation": "Correcto. «I apologise for the delay» es una disculpa formal por escrito."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT4"
            }
          ]
        },
        {
          "id": "ut5",
          "title": "Unidad 5",
          "questions": [
            {
              "id": "ingles-ut5-q1",
              "question": "You should __ a glossary with professional terms.",
              "options": [
                {
                  "id": "a",
                  "text": "creates",
                  "explanation": "Mal: después de «should» no va «-s»."
                },
                {
                  "id": "b",
                  "text": "creating",
                  "explanation": "Mal: después de «should» no va «-ing»."
                },
                {
                  "id": "c",
                  "text": "create",
                  "explanation": "Correcto. «Should» + verbo en infinitivo sin «to» (create)."
                },
                {
                  "id": "d",
                  "text": "to create",
                  "explanation": "Mal: después de «should» no va «to»."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q2",
              "question": "If you __ every day, your grammar will improve.",
              "options": [
                {
                  "id": "a",
                  "text": "practised",
                  "explanation": "Mal: en el primer condicional la parte del «if» va en presente."
                },
                {
                  "id": "b",
                  "text": "practises",
                  "explanation": "Mal: con «you» no lleva «-s»."
                },
                {
                  "id": "c",
                  "text": "practise",
                  "explanation": "Correcto. Primer condicional: if + presente (practise), will + verbo."
                },
                {
                  "id": "d",
                  "text": "practising",
                  "explanation": "Mal: hace falta un verbo conjugado."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q3",
              "question": "Please __ the app and follow the instructions.",
              "options": [
                {
                  "id": "a",
                  "text": "open",
                  "explanation": "Correcto. Instrucción con imperativo: open the app."
                },
                {
                  "id": "b",
                  "text": "opens",
                  "explanation": "El imperativo no lleva «-s»."
                },
                {
                  "id": "c",
                  "text": "to open",
                  "explanation": "El imperativo no lleva «to»."
                },
                {
                  "id": "d",
                  "text": "opening",
                  "explanation": "El imperativo no lleva «-ing»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q4",
              "question": "He always __ his vocabulary in a personal journal.",
              "options": [
                {
                  "id": "a",
                  "text": "organisation",
                  "explanation": "«Organisation» es un nombre, no un verbo."
                },
                {
                  "id": "b",
                  "text": "organises",
                  "explanation": "Correcto. Present simple con «he» lleva «-s» (organises) y va con «always»."
                },
                {
                  "id": "c",
                  "text": "organising",
                  "explanation": "Falta un verbo conjugado."
                },
                {
                  "id": "d",
                  "text": "organised",
                  "explanation": "«Always» indica costumbre: va en presente, no en pasado."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q5",
              "question": "You __ practise if you want to reach your goals.",
              "options": [
                {
                  "id": "a",
                  "text": "could",
                  "explanation": "«Could» es posibilidad, no consejo."
                },
                {
                  "id": "b",
                  "text": "may",
                  "explanation": "«May» es permiso o posibilidad."
                },
                {
                  "id": "c",
                  "text": "should",
                  "explanation": "Correcto. «Should» da un consejo: deberías practicar."
                },
                {
                  "id": "d",
                  "text": "shall",
                  "explanation": "«Shall» se usa para ofrecer o sugerir con «I/we»."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q6",
              "question": "Choose the correct option: I created a list of terms with the suffix __.",
              "options": [
                {
                  "id": "a",
                  "text": "-ly",
                  "explanation": "«-ly» forma adverbios (quickly)."
                },
                {
                  "id": "b",
                  "text": "-ment",
                  "explanation": "Correcto. «-ment» forma nombres (development, management)."
                },
                {
                  "id": "c",
                  "text": "-ing",
                  "explanation": "«-ing» forma gerundios."
                },
                {
                  "id": "d",
                  "text": "-ful",
                  "explanation": "«-ful» forma adjetivos (useful)."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q7",
              "question": "The instructions were not very __. I couldn’t follow them.",
              "options": [
                {
                  "id": "a",
                  "text": "clearness",
                  "explanation": "«Clearness» es un nombre."
                },
                {
                  "id": "b",
                  "text": "clearly",
                  "explanation": "«Clearly» es un adverbio."
                },
                {
                  "id": "c",
                  "text": "clarify",
                  "explanation": "«Clarify» es un verbo."
                },
                {
                  "id": "d",
                  "text": "clear",
                  "explanation": "Correcto. Después de «were» va un adjetivo: clear (claras)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q8",
              "question": "They __ finish the vocabulary task on time if they focus.",
              "options": [
                {
                  "id": "a",
                  "text": "would",
                  "explanation": "«Would» es para condicionales hipotéticos; aquí es una predicción real."
                },
                {
                  "id": "b",
                  "text": "going to",
                  "explanation": "Faltaría «are»: are going to."
                },
                {
                  "id": "c",
                  "text": "shall",
                  "explanation": "«Shall» no se usa así con «they»."
                },
                {
                  "id": "d",
                  "text": "will",
                  "explanation": "Correcto. Primer condicional: will + verbo (if they focus)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q9",
              "question": "She suggested __ the video before the quiz.",
              "options": [
                {
                  "id": "a",
                  "text": "watching",
                  "explanation": "Correcto. Después de «suggest» va el verbo con «-ing»: suggested watching."
                },
                {
                  "id": "b",
                  "text": "to watching",
                  "explanation": "«To watching» está mal."
                },
                {
                  "id": "c",
                  "text": "to watch",
                  "explanation": "Después de «suggest» no va «to» + verbo."
                },
                {
                  "id": "d",
                  "text": "watch",
                  "explanation": "Hace falta el «-ing»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q10",
              "question": "You __ use this planner to organise your learning routine.",
              "options": [
                {
                  "id": "a",
                  "text": "may to",
                  "explanation": "Después de un modal no va «to»."
                },
                {
                  "id": "b",
                  "text": "have can",
                  "explanation": "«Have can» no existe."
                },
                {
                  "id": "c",
                  "text": "musted",
                  "explanation": "«Musted» no existe."
                },
                {
                  "id": "d",
                  "text": "can",
                  "explanation": "Correcto. «Can» + verbo: puedes usar esta agenda."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q11",
              "question": "I __ review my notes after dinner every day.",
              "options": [
                {
                  "id": "a",
                  "text": "used",
                  "explanation": "«Used» no encaja aquí (used to = solía)."
                },
                {
                  "id": "b",
                  "text": "usual",
                  "explanation": "«Usual» es un adjetivo."
                },
                {
                  "id": "c",
                  "text": "usefully",
                  "explanation": "«Usefully» significa «de forma útil»."
                },
                {
                  "id": "d",
                  "text": "usually",
                  "explanation": "Correcto. «Usually» (normalmente) es el adverbio de frecuencia."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q12",
              "question": "She __ to join the course before checking the reviews.",
              "options": [
                {
                  "id": "a",
                  "text": "decide",
                  "explanation": "Falta el pasado: decided."
                },
                {
                  "id": "b",
                  "text": "has decide",
                  "explanation": "Mal: sería «has decided»."
                },
                {
                  "id": "c",
                  "text": "decided",
                  "explanation": "Correcto. Past simple: decided."
                },
                {
                  "id": "d",
                  "text": "was decide",
                  "explanation": "«Was decide» no es correcto."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q13",
              "question": "Look at those clouds! It’s __ to rain soon.",
              "options": [
                {
                  "id": "a",
                  "text": "shall",
                  "explanation": "«Shall» no encaja con «It's»."
                },
                {
                  "id": "b",
                  "text": "might",
                  "explanation": "Con «It's» delante no puede ir «might»."
                },
                {
                  "id": "c",
                  "text": "going",
                  "explanation": "Correcto. «It's going to rain»: predicción porque ves las nubes."
                },
                {
                  "id": "d",
                  "text": "will",
                  "explanation": "Con «It's» delante no puede ir «will»."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q14",
              "question": "We __ finish the task before 6 if we don’t focus.",
              "options": [
                {
                  "id": "a",
                  "text": "don’t",
                  "explanation": "«Don't» no va con el resultado del condicional."
                },
                {
                  "id": "b",
                  "text": "wouldn’t",
                  "explanation": "«Wouldn't» es para hipótesis (segundo condicional)."
                },
                {
                  "id": "c",
                  "text": "can’t",
                  "explanation": "«Can't» cambia el sentido."
                },
                {
                  "id": "d",
                  "text": "won’t",
                  "explanation": "Correcto. Primer condicional: won't + verbo (if we don't focus)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q15",
              "question": "He needs to __ his time better during the week.",
              "options": [
                {
                  "id": "a",
                  "text": "manage",
                  "explanation": "Correcto. Después de «to» va el verbo en infinitivo: to manage."
                },
                {
                  "id": "b",
                  "text": "managing",
                  "explanation": "Después de «to» no va «-ing»."
                },
                {
                  "id": "c",
                  "text": "management",
                  "explanation": "«Management» es un nombre."
                },
                {
                  "id": "d",
                  "text": "manages",
                  "explanation": "Después de «to» no va «-s»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q16",
              "question": "I’m __ to start an online course next week.",
              "options": [
                {
                  "id": "a",
                  "text": "will",
                  "explanation": "«Will» no va después de «I'm»."
                },
                {
                  "id": "b",
                  "text": "going",
                  "explanation": "Correcto. «I'm going to» + verbo: un plan para el futuro."
                },
                {
                  "id": "c",
                  "text": "would",
                  "explanation": "«Would» no va después de «I'm»."
                },
                {
                  "id": "d",
                  "text": "shall",
                  "explanation": "«Shall» no va después de «I'm»."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q17",
              "question": "The tool you use must be __ and accurate.",
              "options": [
                {
                  "id": "a",
                  "text": "reliably",
                  "explanation": "«Reliably» es un adverbio."
                },
                {
                  "id": "b",
                  "text": "reliance",
                  "explanation": "«Reliance» es un nombre."
                },
                {
                  "id": "c",
                  "text": "reliable",
                  "explanation": "Correcto. Después de «be» va un adjetivo: reliable (fiable)."
                },
                {
                  "id": "d",
                  "text": "rely",
                  "explanation": "«Rely» es un verbo."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q18",
              "question": "We avoided __ long texts in the beginning.",
              "options": [
                {
                  "id": "a",
                  "text": "reading",
                  "explanation": "Correcto. Después de «avoid» va el verbo con «-ing»: avoided reading."
                },
                {
                  "id": "b",
                  "text": "to read",
                  "explanation": "Después de «avoid» no va «to»."
                },
                {
                  "id": "c",
                  "text": "to reading",
                  "explanation": "«To reading» está mal."
                },
                {
                  "id": "d",
                  "text": "read",
                  "explanation": "Hace falta el «-ing»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q19",
              "question": "We’ll have problems understanding if we __ the audio again.",
              "options": [
                {
                  "id": "a",
                  "text": "didn’t play",
                  "explanation": "En el primer condicional se usa presente, no pasado."
                },
                {
                  "id": "b",
                  "text": "don’t play",
                  "explanation": "Correcto. Primer condicional: if + presente (don't play), will + verbo."
                },
                {
                  "id": "c",
                  "text": "not play",
                  "explanation": "Falta el auxiliar: don't play."
                },
                {
                  "id": "d",
                  "text": "won’t play",
                  "explanation": "En la parte del «if» no se usa «will»."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT5"
            },
            {
              "id": "ingles-ut5-q20",
              "question": "I recommend __ a digital dictionary like Cambridge.",
              "options": [
                {
                  "id": "a",
                  "text": "using",
                  "explanation": "Correcto. Después de «recommend» va el verbo con «-ing»: recommend using."
                },
                {
                  "id": "b",
                  "text": "use",
                  "explanation": "Hace falta el «-ing»."
                },
                {
                  "id": "c",
                  "text": "to using",
                  "explanation": "«To using» está mal."
                },
                {
                  "id": "d",
                  "text": "used",
                  "explanation": "«Used» no encaja aquí."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT5"
            }
          ]
        },
        {
          "id": "ut6",
          "title": "Unidad 6",
          "questions": [
            {
              "id": "ingles-ut6-q1",
              "question": "Which sentence is in the passive voice?",
              "options": [
                {
                  "id": "a",
                  "text": "A confirmation email was sent to me.",
                  "explanation": "Correcto. Pasiva: was + participio (sent). Lo importante es el email, no quién lo envía."
                },
                {
                  "id": "b",
                  "text": "The shop will send the phone tomorrow.",
                  "explanation": "Es activa: el sujeto «the shop» hace la acción."
                },
                {
                  "id": "c",
                  "text": "They are packing the order now.",
                  "explanation": "Es activa en present continuous."
                },
                {
                  "id": "d",
                  "text": "The company sent me an email.",
                  "explanation": "Es activa: «the company» hace la acción."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q2",
              "question": "Why is the passive voice often used in reports or complaints?",
              "options": [
                {
                  "id": "a",
                  "text": "To write faster and shorter",
                  "explanation": "Incorrecto: no es para escribir más rápido."
                },
                {
                  "id": "b",
                  "text": "To make the text more personal",
                  "explanation": "Incorrecto: la pasiva hace el texto más impersonal, no más personal."
                },
                {
                  "id": "c",
                  "text": "Because active voice is not allowed",
                  "explanation": "Incorrecto: la voz activa sí se puede usar."
                },
                {
                  "id": "d",
                  "text": "To focus on the actions instead of the person",
                  "explanation": "Correcto. La pasiva pone el foco en lo que pasó, no en quién lo hizo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q3",
              "question": "Every Monday, she _______ to the hospital to volunteer.",
              "options": [
                {
                  "id": "a",
                  "text": "go",
                  "explanation": "Con «she» el present simple lleva «-s»."
                },
                {
                  "id": "b",
                  "text": "is going",
                  "explanation": "El present continuous no encaja con «every Monday»."
                },
                {
                  "id": "c",
                  "text": "goes",
                  "explanation": "Correcto. Present simple con «she»: goes (costumbre: every Monday)."
                },
                {
                  "id": "d",
                  "text": "went",
                  "explanation": "«Went» es pasado."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q4",
              "question": "She usually _______ her homework after dinner.",
              "options": [
                {
                  "id": "a",
                  "text": "does",
                  "explanation": "Correcto. Present simple: does (costumbre: usually)."
                },
                {
                  "id": "b",
                  "text": "is doing",
                  "explanation": "«Usually» va con present simple."
                },
                {
                  "id": "c",
                  "text": "did",
                  "explanation": "«Did» es pasado."
                },
                {
                  "id": "d",
                  "text": "do",
                  "explanation": "Con «she» es «does»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q5",
              "question": "Why should contractions (like I’m or don’t) be avoided in a letter of application?",
              "options": [
                {
                  "id": "a",
                  "text": "Because they are informal",
                  "explanation": "Correcto. Las contracciones son informales; en una carta formal se escribe «I am», «do not»."
                },
                {
                  "id": "b",
                  "text": "Because they are old-fashioned",
                  "explanation": "Incorrecto: no es que sean anticuadas."
                },
                {
                  "id": "c",
                  "text": "Because they are not understood",
                  "explanation": "Incorrecto: se entienden perfectamente."
                },
                {
                  "id": "d",
                  "text": "Because they are too long",
                  "explanation": "Incorrecto: son más cortas, no más largas."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q6",
              "question": "We _______ visit my grandparents this weekend. It’s already planned.",
              "options": [
                {
                  "id": "a",
                  "text": "have",
                  "explanation": "«Have» no tiene sentido aquí."
                },
                {
                  "id": "b",
                  "text": "are going to",
                  "explanation": "Correcto. «Going to»: plan ya decidido (it's already planned)."
                },
                {
                  "id": "c",
                  "text": "will",
                  "explanation": "«Will» es para decisiones del momento, no planes ya hechos."
                },
                {
                  "id": "d",
                  "text": "did",
                  "explanation": "«Did» es pasado."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q7",
              "question": "I _______ in this town since I was a child.",
              "options": [
                {
                  "id": "a",
                  "text": "live",
                  "explanation": "Con «since» se usa present perfect."
                },
                {
                  "id": "b",
                  "text": "am living",
                  "explanation": "Con «since» se usa present perfect."
                },
                {
                  "id": "c",
                  "text": "have lived",
                  "explanation": "Correcto. Present perfect + «since»: vivo aquí desde niño."
                },
                {
                  "id": "d",
                  "text": "lived",
                  "explanation": "«Lived» sería que ya no vives ahí."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q8",
              "question": "I promise I _______ help you with your letter later.",
              "options": [
                {
                  "id": "a",
                  "text": "have",
                  "explanation": "«Have» no tiene sentido aquí."
                },
                {
                  "id": "b",
                  "text": "will",
                  "explanation": "Correcto. «Will» se usa para promesas."
                },
                {
                  "id": "c",
                  "text": "do",
                  "explanation": "«Do» no encaja aquí."
                },
                {
                  "id": "d",
                  "text": "am going to",
                  "explanation": "Para promesas se usa «will»."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q9",
              "question": "Which passive sentence is correct for a complaint?",
              "options": [
                {
                  "id": "a",
                  "text": "The company promised a replacement.",
                  "explanation": "Es activa, no pasiva."
                },
                {
                  "id": "b",
                  "text": "The customers promise a replacement.",
                  "explanation": "Es activa, no pasiva."
                },
                {
                  "id": "c",
                  "text": "A replacement promised by them.",
                  "explanation": "Falta «was»: a replacement was promised."
                },
                {
                  "id": "d",
                  "text": "A replacement was promised, but not received.",
                  "explanation": "Correcto. Pasiva (was promised): se prometió un reemplazo que no llegó."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q10",
              "question": "Look at those dark clouds! It _______ rain soon.",
              "options": [
                {
                  "id": "a",
                  "text": "has",
                  "explanation": "«Has» no tiene sentido."
                },
                {
                  "id": "b",
                  "text": "was going to",
                  "explanation": "«Was going to» es pasado."
                },
                {
                  "id": "c",
                  "text": "will",
                  "explanation": "Para predicción con pruebas (nubes) se usa «going to»."
                },
                {
                  "id": "d",
                  "text": "is going to",
                  "explanation": "Correcto. «Is going to»: predicción porque ves las nubes."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q11",
              "question": "Which sentence explains why you want a hospital job in a formal way?",
              "options": [
                {
                  "id": "a",
                  "text": "I want to work in a hospital because I like helping people.",
                  "explanation": "Correcto. Es una razón formal y positiva: me gusta ayudar a la gente."
                },
                {
                  "id": "b",
                  "text": "I want money, so this job is good.",
                  "explanation": "Hablar solo del dinero da mala imagen."
                },
                {
                  "id": "c",
                  "text": "Hospitals are interesting, so I’ll try.",
                  "explanation": "Suena poco serio."
                },
                {
                  "id": "d",
                  "text": "My parents told me to apply.",
                  "explanation": "No muestra motivación propia."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q12",
              "question": "Which ending is correct after “Dear Sir or Madam”?",
              "options": [
                {
                  "id": "a",
                  "text": "Cheers,",
                  "explanation": "«Cheers» es informal."
                },
                {
                  "id": "b",
                  "text": "Best wishes,",
                  "explanation": "«Best wishes» es para personas que conoces."
                },
                {
                  "id": "c",
                  "text": "Yours faithfully,",
                  "explanation": "Correcto. Con «Dear Sir or Madam» (sin nombre) se cierra con «Yours faithfully»."
                },
                {
                  "id": "d",
                  "text": "Yours sincerely,",
                  "explanation": "«Yours sincerely» se usa cuando sabes el nombre."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q13",
              "question": "Which sentence is written in a formal style suitable for a letter of application?",
              "options": [
                {
                  "id": "a",
                  "text": "I have good communication skills and I enjoy working with people.",
                  "explanation": "Correcto. Frase formal y sin contracciones."
                },
                {
                  "id": "b",
                  "text": "I’m good with people and I wanna work with you.",
                  "explanation": "Informal: «I'm» y «wanna»."
                },
                {
                  "id": "c",
                  "text": "I’m super nice and easy to get along with.",
                  "explanation": "Informal: «super nice»."
                },
                {
                  "id": "d",
                  "text": "This job looks cool and I need it.",
                  "explanation": "Informal: «cool»."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q14",
              "question": "Be careful! That box looks heavy. I _______ carry it for you.",
              "options": [
                {
                  "id": "a",
                  "text": "did",
                  "explanation": "«Did» es pasado."
                },
                {
                  "id": "b",
                  "text": "have",
                  "explanation": "«Have» no tiene sentido aquí."
                },
                {
                  "id": "c",
                  "text": "am going to",
                  "explanation": "«Going to» es para planes previos, no decisiones del momento."
                },
                {
                  "id": "d",
                  "text": "will",
                  "explanation": "Correcto. «Will» para una decisión u ofrecimiento en el momento."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q15",
              "question": "They _______ already finished their project.",
              "options": [
                {
                  "id": "a",
                  "text": "are",
                  "explanation": "«Are» no forma el present perfect."
                },
                {
                  "id": "b",
                  "text": "did",
                  "explanation": "«Did» no va con «already finished»."
                },
                {
                  "id": "c",
                  "text": "will",
                  "explanation": "«Will» es futuro."
                },
                {
                  "id": "d",
                  "text": "have",
                  "explanation": "Correcto. Present perfect: have + already + finished."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q16",
              "question": "In a complaint letter, which is the most formal request for action?",
              "options": [
                {
                  "id": "a",
                  "text": "I want my money back now.",
                  "explanation": "Suena exigente e informal."
                },
                {
                  "id": "b",
                  "text": "Please send it tomorrow.",
                  "explanation": "Es poco formal."
                },
                {
                  "id": "c",
                  "text": "A refund or replacement is expected as soon as possible.",
                  "explanation": "Correcto. Pasiva formal: se espera un reembolso o un reemplazo lo antes posible."
                },
                {
                  "id": "d",
                  "text": "You need to fix this quickly.",
                  "explanation": "Suena exigente."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q17",
              "question": "Choose the best passive form: “The package _______ on time yesterday.”",
              "options": [
                {
                  "id": "a",
                  "text": "delivered",
                  "explanation": "Falta «was» para la pasiva."
                },
                {
                  "id": "b",
                  "text": "was delivered",
                  "explanation": "Correcto. Pasiva en pasado: was + delivered."
                },
                {
                  "id": "c",
                  "text": "delivers",
                  "explanation": "Es presente."
                },
                {
                  "id": "d",
                  "text": "is delivering",
                  "explanation": "Es present continuous."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q18",
              "question": "How should you begin a formal letter when you don’t know the name of the person?",
              "options": [
                {
                  "id": "a",
                  "text": "Dear friend,",
                  "explanation": "Demasiado informal."
                },
                {
                  "id": "b",
                  "text": "Hello,",
                  "explanation": "Demasiado informal para una carta formal."
                },
                {
                  "id": "c",
                  "text": "Hi there,",
                  "explanation": "Informal."
                },
                {
                  "id": "d",
                  "text": "Dear Sir or Madam,",
                  "explanation": "Correcto. «Dear Sir or Madam» cuando no sabes el nombre."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q19",
              "question": "Which is the best opening sentence for a letter of application?",
              "options": [
                {
                  "id": "a",
                  "text": "I saw your ad.",
                  "explanation": "Demasiado simple e informal."
                },
                {
                  "id": "b",
                  "text": "I am writing to apply for the position of Hospital Assistant.",
                  "explanation": "Correcto. «I am writing to apply for…»: apertura formal típica de una carta de solicitud."
                },
                {
                  "id": "c",
                  "text": "Please give me the Hospital Assistant job.",
                  "explanation": "Suena exigente."
                },
                {
                  "id": "d",
                  "text": "I really want this job and I hope you give it to me.",
                  "explanation": "Informal y poco profesional."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación Inglés UT6"
            },
            {
              "id": "ingles-ut6-q20",
              "question": "Which sentence is the most polite way to ask for an interview?",
              "options": [
                {
                  "id": "a",
                  "text": "You must give me an interview.",
                  "explanation": "Suena exigente."
                },
                {
                  "id": "b",
                  "text": "Can I have an interview?",
                  "explanation": "Es educado, pero no formal."
                },
                {
                  "id": "c",
                  "text": "I would be grateful if you could consider me for an interview.",
                  "explanation": "Correcto. «I would be grateful if you could…» es la petición más educada y formal."
                },
                {
                  "id": "d",
                  "text": "Give me an interview, please.",
                  "explanation": "Aunque lleve «please», sigue siendo una orden."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación Inglés UT6"
            }
          ]
        }
      ]
    },
    {
      "id": "ssrs",
      "name": "SSRS",
      "finalExamSize": 30,
      "units": []
    },
    {
      "id": "fdh",
      "name": "Fundamentos del Hardware",
      "finalExamSize": 30,
      "units": []
    },
    {
      "id": "sad",
      "name": "Seguridad y Alta Disponibilidad",
      "finalExamSize": 30,
      "units": []
    },
    {
      "id": "ipe2",
      "name": "IPE II",
      "finalExamSize": 30,
      "units": []
    }
  ]
};
