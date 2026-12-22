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
      "units": [
        {
          "id": "ut1",
          "title": "Unidad 1",
          "questions": [
            {
              "id": "ssrs-ut1-q1",
              "question": "¿Qué principio de Zero Trust establece que debemos asumir una brecha por defecto?",
              "options": [
                {
                  "id": "a",
                  "text": "Eliminar firewalls",
                  "explanation": "Los firewalls siguen siendo útiles, sobre todo para segmentar."
                },
                {
                  "id": "b",
                  "text": "Acceso ilimitado",
                  "explanation": "Es lo contrario: se aplica el mínimo privilegio."
                },
                {
                  "id": "c",
                  "text": "Asumir brecha por defecto",
                  "explanation": "Correcto. Se trabaja como si el atacante ya estuviera dentro: se verifica todo y se limita el daño."
                },
                {
                  "id": "d",
                  "text": "No usar contraseñas",
                  "explanation": "Zero Trust refuerza la autenticación; no dice que se quiten las contraseñas."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q2",
              "question": "¿Qué control asegura la integridad de los datos?",
              "options": [
                {
                  "id": "a",
                  "text": "Hash criptográfico",
                  "explanation": "Correcto. Si el dato cambia, cambia su hash, así que se detecta la alteración."
                },
                {
                  "id": "b",
                  "text": "VPN",
                  "explanation": "Protege la comunicación creando un túnel cifrado."
                },
                {
                  "id": "c",
                  "text": "DLP",
                  "explanation": "Evita fugas de información, es decir, protege la confidencialidad."
                },
                {
                  "id": "d",
                  "text": "Cifrado AES",
                  "explanation": "Cifrar protege la confidencialidad, no es el control típico de integridad."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q3",
              "question": "¿Cuál es un ejemplo de ataque pasivo?",
              "options": [
                {
                  "id": "a",
                  "text": "Ransomware",
                  "explanation": "Cifra los archivos de la víctima, es activo."
                },
                {
                  "id": "b",
                  "text": "Sniffing",
                  "explanation": "Correcto. Solo escucha el tráfico, sin modificar nada."
                },
                {
                  "id": "c",
                  "text": "SQL Injection",
                  "explanation": "Manipula consultas a la base de datos, es activo."
                },
                {
                  "id": "d",
                  "text": "Defacement",
                  "explanation": "Modifica una web, así que es un ataque activo."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q4",
              "question": "¿Qué técnica de ingeniería social explota la urgencia o autoridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Hardening",
                  "explanation": "Es una defensa: configurar el sistema de forma segura."
                },
                {
                  "id": "b",
                  "text": "Hashing",
                  "explanation": "Es una función criptográfica, no un engaño."
                },
                {
                  "id": "c",
                  "text": "Microsegmentación",
                  "explanation": "Es una defensa que divide la red en zonas pequeñas."
                },
                {
                  "id": "d",
                  "text": "Phishing",
                  "explanation": "Correcto. Engaña con mensajes urgentes o que parecen de un jefe o un banco."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q5",
              "question": "¿Qué malware cifra archivos para pedir rescate?",
              "options": [
                {
                  "id": "a",
                  "text": "Troyano",
                  "explanation": "Se hace pasar por un programa legítimo."
                },
                {
                  "id": "b",
                  "text": "Spyware",
                  "explanation": "Espía y roba información sin que se note."
                },
                {
                  "id": "c",
                  "text": "Adware",
                  "explanation": "Muestra publicidad no deseada."
                },
                {
                  "id": "d",
                  "text": "Ransomware",
                  "explanation": "Correcto. Cifra los archivos y pide un rescate para recuperarlos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q6",
              "question": "¿Qué caso real evidenció la importancia de parches en SMBv1?",
              "options": [
                {
                  "id": "a",
                  "text": "Stuxnet",
                  "explanation": "Atacó sistemas industriales en Irán."
                },
                {
                  "id": "b",
                  "text": "WannaCry",
                  "explanation": "Correcto. En 2017 se propagó con EternalBlue, un fallo de SMBv1 que ya tenía parche."
                },
                {
                  "id": "c",
                  "text": "Sony Pictures",
                  "explanation": "Fue un robo y destrucción de datos en 2014, no el caso típico de SMBv1."
                },
                {
                  "id": "d",
                  "text": "Colonial Pipeline",
                  "explanation": "Fue un ransomware de 2021 que entró por una cuenta VPN sin MFA."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q7",
              "question": "¿Qué fase del análisis de riesgos identifica activos y amenazas?",
              "options": [
                {
                  "id": "a",
                  "text": "Tratamiento",
                  "explanation": "Decide qué hacer con los riesgos ya identificados y evaluados."
                },
                {
                  "id": "b",
                  "text": "Planificación",
                  "explanation": "Organiza el trabajo, pero no identifica los activos y amenazas."
                },
                {
                  "id": "c",
                  "text": "Seguimiento",
                  "explanation": "Revisa los riesgos y controles con el tiempo."
                },
                {
                  "id": "d",
                  "text": "Identificación",
                  "explanation": "Correcto. Primero se identifica qué hay que proteger y de qué."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q8",
              "question": "¿Qué normativa establece principios de privacidad desde el diseño en la UE?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO 27001",
                  "explanation": "Es una norma de gestión de seguridad, no una ley europea de privacidad."
                },
                {
                  "id": "b",
                  "text": "ENS",
                  "explanation": "Es el esquema de seguridad del sector público español."
                },
                {
                  "id": "c",
                  "text": "NIST CSF",
                  "explanation": "Es un marco de ciberseguridad de Estados Unidos."
                },
                {
                  "id": "d",
                  "text": "RGPD",
                  "explanation": "Correcto. Su artículo 25 exige la protección de datos desde el diseño y por defecto."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q9",
              "question": "¿Qué control correctivo asegura recuperación tras un incidente?",
              "options": [
                {
                  "id": "a",
                  "text": "UEBA",
                  "explanation": "Es de detección: analiza comportamientos raros."
                },
                {
                  "id": "b",
                  "text": "VPN",
                  "explanation": "Es preventivo: protege la comunicación."
                },
                {
                  "id": "c",
                  "text": "Backups verificados",
                  "explanation": "Correcto. Permiten restaurar los datos, y al estar verificados se sabe que funcionan."
                },
                {
                  "id": "d",
                  "text": "MFA",
                  "explanation": "Es preventivo: dificulta el acceso no autorizado."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q10",
              "question": "¿Qué técnica mitiga ataques de 'password spraying'?",
              "options": [
                {
                  "id": "a",
                  "text": "Backup 3-2-1",
                  "explanation": "Sirve para recuperar datos."
                },
                {
                  "id": "b",
                  "text": "Deshabilitar macros",
                  "explanation": "Protege de documentos maliciosos."
                },
                {
                  "id": "c",
                  "text": "Segmentación de red",
                  "explanation": "Limita el movimiento por la red, no los intentos de contraseña."
                },
                {
                  "id": "d",
                  "text": "MFA",
                  "explanation": "Correcto. Aunque acierten la contraseña, falta el segundo factor."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q11",
              "question": "¿Qué es un activo lógico?",
              "options": [
                {
                  "id": "a",
                  "text": "Router",
                  "explanation": "Es un equipo físico."
                },
                {
                  "id": "b",
                  "text": "CPD",
                  "explanation": "Es una instalación física."
                },
                {
                  "id": "c",
                  "text": "Servidor físico",
                  "explanation": "Es un equipo físico."
                },
                {
                  "id": "d",
                  "text": "Base de datos",
                  "explanation": "Correcto. Es información o software, no algo físico."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q12",
              "question": "¿Qué herramienta detecta comportamientos anómalos en endpoints?",
              "options": [
                {
                  "id": "a",
                  "text": "KMS",
                  "explanation": "Gestiona claves de cifrado."
                },
                {
                  "id": "b",
                  "text": "EDR",
                  "explanation": "Correcto. Endpoint Detection and Response: vigila los equipos y responde a amenazas."
                },
                {
                  "id": "c",
                  "text": "Backup",
                  "explanation": "Guarda copias de los datos."
                },
                {
                  "id": "d",
                  "text": "IAM",
                  "explanation": "Gestiona identidades y permisos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q13",
              "question": "¿Qué estándar regula la seguridad en España en el sector público?",
              "options": [
                {
                  "id": "a",
                  "text": "ENS",
                  "explanation": "Correcto. El Esquema Nacional de Seguridad es obligatorio en el sector público español."
                },
                {
                  "id": "b",
                  "text": "RGPD",
                  "explanation": "Regula los datos personales en toda la UE."
                },
                {
                  "id": "c",
                  "text": "ISO 27001",
                  "explanation": "Es una norma internacional y voluntaria."
                },
                {
                  "id": "d",
                  "text": "NIST CSF",
                  "explanation": "Es un marco de Estados Unidos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q14",
              "question": "¿Qué práctica protege la confidencialidad de contraseñas?",
              "options": [
                {
                  "id": "a",
                  "text": "Gestores de contraseñas",
                  "explanation": "Correcto. Guardan las contraseñas cifradas y permiten usar una distinta en cada sitio."
                },
                {
                  "id": "b",
                  "text": "Hash criptográfico",
                  "explanation": "Lo usa el servidor para almacenarlas; la práctica de protección para el usuario es el gestor."
                },
                {
                  "id": "c",
                  "text": "VPN",
                  "explanation": "Protege la conexión, no cómo guardas las contraseñas."
                },
                {
                  "id": "d",
                  "text": "Backup",
                  "explanation": "Sirve para recuperar datos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q15",
              "question": "¿Qué control se usa para detectar MFA fatigue?",
              "options": [
                {
                  "id": "a",
                  "text": "Cifrado TLS",
                  "explanation": "Protege los datos en tránsito."
                },
                {
                  "id": "b",
                  "text": "Reglas SIEM",
                  "explanation": "Correcto. Detectan muchas peticiones MFA seguidas y generan una alerta."
                },
                {
                  "id": "c",
                  "text": "Política IAM",
                  "explanation": "Define permisos, pero no detecta el bombardeo de avisos."
                },
                {
                  "id": "d",
                  "text": "Redundancia N+1",
                  "explanation": "Da disponibilidad, no detecta ataques."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT1"
            },
            {
              "id": "ssrs-ut1-q16",
              "question": "¿Qué significa la 'C' de la tríada CID?",
              "options": [
                {
                  "id": "a",
                  "text": "Confidencialidad",
                  "explanation": "Correcto. CID = Confidencialidad, Integridad y Disponibilidad."
                },
                {
                  "id": "b",
                  "text": "Control",
                  "explanation": "No forma parte de la tríada; los controles sirven para proteger sus tres pilares."
                },
                {
                  "id": "c",
                  "text": "Cifrado",
                  "explanation": "El cifrado es una técnica para lograr la confidencialidad, no el pilar en sí."
                },
                {
                  "id": "d",
                  "text": "Continuidad",
                  "explanation": "La continuidad de negocio está relacionada con la disponibilidad, pero no es la 'C'."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q17",
              "question": "¿Qué control protege disponibilidad?",
              "options": [
                {
                  "id": "a",
                  "text": "Cifrado de discos",
                  "explanation": "Protege la confidencialidad de los datos, no la disponibilidad."
                },
                {
                  "id": "b",
                  "text": "Redundancia N+1",
                  "explanation": "Correcto. Tener un elemento de reserva mantiene el servicio si uno falla."
                },
                {
                  "id": "c",
                  "text": "Hash criptográfico",
                  "explanation": "Sirve para comprobar la integridad."
                },
                {
                  "id": "d",
                  "text": "Gestor de contraseñas",
                  "explanation": "Protege la confidencialidad de las credenciales."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q18",
              "question": "¿Qué vector usan campañas de spear-phishing?",
              "options": [
                {
                  "id": "a",
                  "text": "Ataques DDoS",
                  "explanation": "Buscan tumbar un servicio, no engañar a una persona."
                },
                {
                  "id": "b",
                  "text": "Escaneo de puertos",
                  "explanation": "Es una técnica de reconocimiento técnico, no de engaño."
                },
                {
                  "id": "c",
                  "text": "Correos electrónicos dirigidos",
                  "explanation": "Correcto. Son correos personalizados para una persona o empresa concreta."
                },
                {
                  "id": "d",
                  "text": "Memorias USB abandonadas",
                  "explanation": "Eso se llama baiting, otra técnica de ingeniería social."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q19",
              "question": "¿Qué modelo de seguridad es 'shift-left'?",
              "options": [
                {
                  "id": "a",
                  "text": "Zero Trust",
                  "explanation": "Se basa en no confiar por defecto en nadie, no en adelantar la seguridad en el desarrollo."
                },
                {
                  "id": "b",
                  "text": "Defensa perimetral",
                  "explanation": "Protege el borde de la red, no el ciclo de desarrollo."
                },
                {
                  "id": "c",
                  "text": "ITIL",
                  "explanation": "Es un marco de gestión de servicios TI."
                },
                {
                  "id": "d",
                  "text": "DevSecOps",
                  "explanation": "Correcto. Lleva la seguridad 'a la izquierda', a las primeras fases del desarrollo."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q20",
              "question": "¿Qué control limita privilegios en cloud?",
              "options": [
                {
                  "id": "a",
                  "text": "IAM/PAM",
                  "explanation": "Correcto. IAM gestiona identidades y permisos; PAM controla las cuentas privilegiadas."
                },
                {
                  "id": "b",
                  "text": "CDN",
                  "explanation": "Es una red de distribución de contenido; mejora la velocidad, no los permisos."
                },
                {
                  "id": "c",
                  "text": "Balanceador de carga",
                  "explanation": "Reparte el tráfico entre servidores."
                },
                {
                  "id": "d",
                  "text": "Backups",
                  "explanation": "Sirven para recuperar datos, no para limitar privilegios."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q21",
              "question": "¿Qué organismo nacional en España coordina respuesta a incidentes para ciudadanos y empresas?",
              "options": [
                {
                  "id": "a",
                  "text": "CCN-CERT",
                  "explanation": "Atiende al sector público y la información clasificada."
                },
                {
                  "id": "b",
                  "text": "INCIBE-CERT",
                  "explanation": "Correcto. Es el CERT nacional para ciudadanos y empresas (teléfono 017)."
                },
                {
                  "id": "c",
                  "text": "AEPD",
                  "explanation": "Es la autoridad de protección de datos."
                },
                {
                  "id": "d",
                  "text": "ENISA",
                  "explanation": "Es la agencia europea de ciberseguridad, no la española."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q22",
              "question": "¿Qué marco clasifica tácticas y técnicas de adversarios en ciberseguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO 27001",
                  "explanation": "Es una norma de gestión de la seguridad."
                },
                {
                  "id": "b",
                  "text": "OWASP Top 10",
                  "explanation": "Es un ranking de vulnerabilidades web."
                },
                {
                  "id": "c",
                  "text": "MITRE ATT&CK",
                  "explanation": "Correcto. Es una matriz con las tácticas y técnicas reales de los atacantes."
                },
                {
                  "id": "d",
                  "text": "ITIL",
                  "explanation": "Es un marco de gestión de servicios TI."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q23",
              "question": "¿Qué tecnología automatiza flujos de respuesta ante alertas de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "SIEM",
                  "explanation": "Recoge y correlaciona eventos y genera alertas, pero no automatiza la respuesta."
                },
                {
                  "id": "b",
                  "text": "VPN",
                  "explanation": "Crea túneles cifrados."
                },
                {
                  "id": "c",
                  "text": "NAS",
                  "explanation": "Es almacenamiento en red."
                },
                {
                  "id": "d",
                  "text": "SOAR",
                  "explanation": "Correcto. Orquesta y automatiza la respuesta (por ejemplo, bloquear una IP sola)."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q24",
              "question": "¿Qué es un playbook en respuesta a incidentes?",
              "options": [
                {
                  "id": "a",
                  "text": "Procedimiento paso a paso para responder a un tipo de incidente",
                  "explanation": "Correcto. Por ejemplo, el playbook de ransomware o de phishing."
                },
                {
                  "id": "b",
                  "text": "Un informe final del incidente",
                  "explanation": "El informe se hace al cierre."
                },
                {
                  "id": "c",
                  "text": "Un tipo de malware",
                  "explanation": "No es malware."
                },
                {
                  "id": "d",
                  "text": "Una lista de contraseñas",
                  "explanation": "No tiene relación."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q25",
              "question": "¿Qué métrica mide el tiempo medio necesario para detectar un incidente?",
              "options": [
                {
                  "id": "a",
                  "text": "MTTR",
                  "explanation": "Mide el tiempo medio de respuesta o recuperación."
                },
                {
                  "id": "b",
                  "text": "MTTD",
                  "explanation": "Correcto. Mean Time To Detect: cuánto se tarda de media en detectar."
                },
                {
                  "id": "c",
                  "text": "RPO",
                  "explanation": "Es la pérdida máxima de datos aceptable."
                },
                {
                  "id": "d",
                  "text": "SLA",
                  "explanation": "Es un acuerdo de nivel de servicio."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q26",
              "question": "¿Qué métrica mide el tiempo medio de respuesta y contención?",
              "options": [
                {
                  "id": "a",
                  "text": "MTTD",
                  "explanation": "Mide el tiempo medio de detección."
                },
                {
                  "id": "b",
                  "text": "RTO",
                  "explanation": "Es el tiempo máximo aceptable de recuperación, un objetivo, no una media."
                },
                {
                  "id": "c",
                  "text": "MTTR",
                  "explanation": "Correcto. Mean Time To Respond/Recover."
                },
                {
                  "id": "d",
                  "text": "PUE",
                  "explanation": "Mide la eficiencia energética del CPD."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q27",
              "question": "¿Qué técnica permite buscar amenazas ocultas antes de que salten alertas?",
              "options": [
                {
                  "id": "a",
                  "text": "Pentesting",
                  "explanation": "Ataca el sistema para encontrar fallos, no busca intrusos ya dentro."
                },
                {
                  "id": "b",
                  "text": "Backup",
                  "explanation": "Es una copia de seguridad."
                },
                {
                  "id": "c",
                  "text": "Hardening",
                  "explanation": "Es bastionar el sistema."
                },
                {
                  "id": "d",
                  "text": "Threat Hunting",
                  "explanation": "Correcto. Se buscan atacantes de forma proactiva, sin esperar a una alerta."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut1-q28",
              "question": "¿Qué es un ejercicio tabletop en ciberseguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Simulación teórica de crisis para entrenar toma de decisiones",
                  "explanation": "Correcto. El equipo debate alrededor de una mesa cómo respondería a un escenario."
                },
                {
                  "id": "b",
                  "text": "Un ataque real a la red de la empresa",
                  "explanation": "Es una simulación teórica, no un ataque."
                },
                {
                  "id": "c",
                  "text": "Una auditoría de licencias",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "d",
                  "text": "Una prueba de carga del servidor",
                  "explanation": "Mide rendimiento, no la respuesta del equipo."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut2",
          "title": "Unidad 2",
          "questions": [
            {
              "id": "ssrs-ut2-q1",
              "question": "¿Qué es la seguridad física en entornos TIC?",
              "options": [
                {
                  "id": "a",
                  "text": "Gestión de usuarios en Linux",
                  "explanation": "Es seguridad lógica."
                },
                {
                  "id": "b",
                  "text": "Implementación de TLS",
                  "explanation": "Es seguridad lógica: cifra comunicaciones."
                },
                {
                  "id": "c",
                  "text": "Medidas para proteger hardware e instalaciones",
                  "explanation": "Correcto. Protege lo material: equipos, salas, accesos, energía y clima."
                },
                {
                  "id": "d",
                  "text": "Configuración de contraseñas seguras",
                  "explanation": "Es seguridad lógica."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q2",
              "question": "¿Qué elemento pertenece a la seguridad física?",
              "options": [
                {
                  "id": "a",
                  "text": "Configuración de firewalls",
                  "explanation": "Es seguridad lógica de red."
                },
                {
                  "id": "b",
                  "text": "Control de accesos biométricos",
                  "explanation": "Correcto. Controla quién entra físicamente en la sala."
                },
                {
                  "id": "c",
                  "text": "Gestión de logs",
                  "explanation": "Es seguridad lógica."
                },
                {
                  "id": "d",
                  "text": "Cifrado LUKS",
                  "explanation": "Es seguridad lógica: cifra discos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q3",
              "question": "¿Qué parámetros ambientales son críticos en un CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "Número de usuarios conectados",
                  "explanation": "Es un dato de uso del sistema."
                },
                {
                  "id": "b",
                  "text": "Temperatura y humedad",
                  "explanation": "Correcto. El calor y la humedad inadecuada dañan los equipos."
                },
                {
                  "id": "c",
                  "text": "Cantidad de discos duros",
                  "explanation": "Es un dato de almacenamiento."
                },
                {
                  "id": "d",
                  "text": "Memoria RAM y CPU",
                  "explanation": "Son recursos del equipo, no del ambiente."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q4",
              "question": "¿Qué sistema de extinción protege mejor equipos TIC?",
              "options": [
                {
                  "id": "a",
                  "text": "Gases inertizados (FM-200, Novec 1230)",
                  "explanation": "Correcto. Apagan el fuego sin mojar ni dejar residuos en los equipos."
                },
                {
                  "id": "b",
                  "text": "Agua a presión",
                  "explanation": "Provoca cortocircuitos y destruye los equipos."
                },
                {
                  "id": "c",
                  "text": "Arena química",
                  "explanation": "Deja residuos y no es adecuada para equipos."
                },
                {
                  "id": "d",
                  "text": "Extintores de espuma",
                  "explanation": "La espuma contiene agua y daña los equipos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q5",
              "question": "¿Qué es el hardening?",
              "options": [
                {
                  "id": "a",
                  "text": "Una técnica de backup",
                  "explanation": "El backup sirve para recuperar datos."
                },
                {
                  "id": "b",
                  "text": "Una política de VLAN",
                  "explanation": "Las VLAN segmentan la red."
                },
                {
                  "id": "c",
                  "text": "Un tipo de RAID",
                  "explanation": "El RAID combina discos."
                },
                {
                  "id": "d",
                  "text": "Configuración segura para reducir vulnerabilidades",
                  "explanation": "Correcto. Se quitan servicios innecesarios y se ajusta la configuración para reducir riesgos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q6",
              "question": "¿Qué organización publica benchmarks de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO",
                  "explanation": "Publica normas como la ISO 27001."
                },
                {
                  "id": "b",
                  "text": "CIS (Center for Internet Security)",
                  "explanation": "Correcto. Publica los CIS Benchmarks, guías de configuración segura."
                },
                {
                  "id": "c",
                  "text": "NIST",
                  "explanation": "Publica marcos y guías como el CSF; los benchmarks conocidos son los del CIS."
                },
                {
                  "id": "d",
                  "text": "IEEE",
                  "explanation": "Publica estándares técnicos como el 802.11."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q7",
              "question": "¿Qué establece el principio de mínimos privilegios?",
              "options": [
                {
                  "id": "a",
                  "text": "Permitir todo por defecto",
                  "explanation": "Es lo contrario: se deniega por defecto."
                },
                {
                  "id": "b",
                  "text": "Evitar contraseñas",
                  "explanation": "No tiene relación con las contraseñas."
                },
                {
                  "id": "c",
                  "text": "Conceder solo permisos necesarios",
                  "explanation": "Correcto. Cada usuario tiene solo lo que necesita para su trabajo."
                },
                {
                  "id": "d",
                  "text": "Asignar siempre privilegios de root",
                  "explanation": "Dar root a todos es justo lo que se evita."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q8",
              "question": "¿Qué marco gestiona autenticación en Linux?",
              "options": [
                {
                  "id": "a",
                  "text": "WSUS",
                  "explanation": "Distribuye actualizaciones de Windows."
                },
                {
                  "id": "b",
                  "text": "PAM",
                  "explanation": "Correcto. Pluggable Authentication Modules: módulos que controlan la autenticación."
                },
                {
                  "id": "c",
                  "text": "IIS",
                  "explanation": "Es el servidor web de Microsoft."
                },
                {
                  "id": "d",
                  "text": "Ansible",
                  "explanation": "Automatiza configuraciones."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q9",
              "question": "¿Qué significa MFA?",
              "options": [
                {
                  "id": "a",
                  "text": "Auditoría manual",
                  "explanation": "No tiene relación con auditorías."
                },
                {
                  "id": "b",
                  "text": "Almacenamiento redundante",
                  "explanation": "Eso sería, por ejemplo, un RAID."
                },
                {
                  "id": "c",
                  "text": "Autenticación multifactor",
                  "explanation": "Correcto. Combina dos o más factores: algo que sabes, tienes o eres."
                },
                {
                  "id": "d",
                  "text": "Firewall de aplicaciones",
                  "explanation": "Eso es un WAF."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q10",
              "question": "¿Qué herramienta cifra discos en Windows?",
              "options": [
                {
                  "id": "a",
                  "text": "BitLocker",
                  "explanation": "Correcto. Es el cifrado de disco completo incluido en Windows."
                },
                {
                  "id": "b",
                  "text": "TPM",
                  "explanation": "Es el chip que guarda las claves; el cifrado lo hace BitLocker."
                },
                {
                  "id": "c",
                  "text": "OpenSSL",
                  "explanation": "Es una biblioteca para cifrado y certificados."
                },
                {
                  "id": "d",
                  "text": "LUKS",
                  "explanation": "Es el cifrado de disco de Linux."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q11",
              "question": "¿Qué estándar usa LUKS habitualmente?",
              "options": [
                {
                  "id": "a",
                  "text": "AES",
                  "explanation": "Correcto. Es un cifrado simétrico, rápido y seguro para discos."
                },
                {
                  "id": "b",
                  "text": "SHA1",
                  "explanation": "Es una función hash obsoleta, no cifra."
                },
                {
                  "id": "c",
                  "text": "MD5",
                  "explanation": "Es una función hash insegura, no cifra."
                },
                {
                  "id": "d",
                  "text": "RSA",
                  "explanation": "Es asimétrico y lento para cifrar un disco."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q12",
              "question": "¿Qué protocolo cifra comunicaciones en red?",
              "options": [
                {
                  "id": "a",
                  "text": "SNMP",
                  "explanation": "Las versiones 1 y 2c no cifran; solo lo permite la v3."
                },
                {
                  "id": "b",
                  "text": "FTP",
                  "explanation": "Envía todo en texto plano."
                },
                {
                  "id": "c",
                  "text": "SMTP",
                  "explanation": "Por sí solo no cifra el correo."
                },
                {
                  "id": "d",
                  "text": "TLS",
                  "explanation": "Correcto. Cifra los datos en tránsito, como en HTTPS."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q13",
              "question": "¿Qué chip asegura claves y arranque íntegro?",
              "options": [
                {
                  "id": "a",
                  "text": "CPU",
                  "explanation": "Ejecuta instrucciones; la función de guardar claves es del TPM."
                },
                {
                  "id": "b",
                  "text": "GPU",
                  "explanation": "Procesa gráficos."
                },
                {
                  "id": "c",
                  "text": "SSD",
                  "explanation": "Es almacenamiento."
                },
                {
                  "id": "d",
                  "text": "TPM",
                  "explanation": "Correcto. Guarda claves y mediciones de arranque en hardware protegido."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q14",
              "question": "¿Qué herramienta de automatización despliega parches?",
              "options": [
                {
                  "id": "a",
                  "text": "DHCP",
                  "explanation": "Asigna direcciones IP."
                },
                {
                  "id": "b",
                  "text": "Ansible",
                  "explanation": "Correcto. Con playbooks aplica parches a muchos equipos a la vez."
                },
                {
                  "id": "c",
                  "text": "Samba",
                  "explanation": "Comparte archivos e impresoras."
                },
                {
                  "id": "d",
                  "text": "Apache",
                  "explanation": "Es un servidor web."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q15",
              "question": "¿Qué herramienta recolecta y analiza logs?",
              "options": [
                {
                  "id": "a",
                  "text": "Wazuh",
                  "explanation": "Correcto. Es una plataforma SIEM/XDR open source que centraliza y analiza logs."
                },
                {
                  "id": "b",
                  "text": "RAID",
                  "explanation": "Combina discos."
                },
                {
                  "id": "c",
                  "text": "BitLocker",
                  "explanation": "Cifra discos en Windows."
                },
                {
                  "id": "d",
                  "text": "LUKS",
                  "explanation": "Cifra discos en Linux."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT2"
            },
            {
              "id": "ssrs-ut2-q16",
              "question": "¿Qué sistema permite vigilar instalaciones TIC en tiempo real?",
              "options": [
                {
                  "id": "a",
                  "text": "SIEM",
                  "explanation": "Vigila eventos lógicos (logs), no las instalaciones físicas."
                },
                {
                  "id": "b",
                  "text": "CCTV",
                  "explanation": "Correcto. El circuito cerrado de televisión graba y muestra las cámaras en directo."
                },
                {
                  "id": "c",
                  "text": "SAI",
                  "explanation": "Da energía durante un corte eléctrico."
                },
                {
                  "id": "d",
                  "text": "IDS",
                  "explanation": "Detecta intrusiones en la red, no vigila salas."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q17",
              "question": "¿Qué dispositivo garantiza energía durante un corte eléctrico?",
              "options": [
                {
                  "id": "a",
                  "text": "PDU",
                  "explanation": "Reparte la corriente en el rack, pero no la mantiene si hay un corte."
                },
                {
                  "id": "b",
                  "text": "Regleta con interruptor",
                  "explanation": "Solo reparte la corriente; sin batería no aguanta un corte."
                },
                {
                  "id": "c",
                  "text": "SAI (UPS)",
                  "explanation": "Correcto. El Sistema de Alimentación Ininterrumpida da energía con sus baterías."
                },
                {
                  "id": "d",
                  "text": "Fuente de alimentación (PSU)",
                  "explanation": "Convierte la corriente para el equipo, pero se apaga si falla la luz."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q18",
              "question": "¿Qué riesgo provoca una mala refrigeración en un CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "Pérdida de conexión a Internet",
                  "explanation": "No es la consecuencia directa de una mala refrigeración."
                },
                {
                  "id": "b",
                  "text": "Robo de datos",
                  "explanation": "Es un riesgo de seguridad lógica, no ambiental."
                },
                {
                  "id": "c",
                  "text": "Exceso de humedad en los cables de red",
                  "explanation": "La humedad se controla aparte; el riesgo de la refrigeración es el calor."
                },
                {
                  "id": "d",
                  "text": "Sobrecalentamiento de equipos",
                  "explanation": "Correcto. El calor provoca fallos, apagados y acorta la vida del hardware."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q19",
              "question": "¿Qué es la seguridad perimetral física?",
              "options": [
                {
                  "id": "a",
                  "text": "Protección de accesos externos al edificio",
                  "explanation": "Correcto. Vallas, tornos, puertas y controles en el exterior del edificio."
                },
                {
                  "id": "b",
                  "text": "Un firewall en el borde de la red",
                  "explanation": "Eso es seguridad perimetral lógica, no física."
                },
                {
                  "id": "c",
                  "text": "El cifrado de los discos",
                  "explanation": "Es seguridad lógica de los datos."
                },
                {
                  "id": "d",
                  "text": "La copia de seguridad fuera de la empresa",
                  "explanation": "Es una medida de recuperación, no de control de accesos."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q20",
              "question": "¿Qué norma o estándar regula la seguridad de la información incluyendo controles físicos?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO 9001",
                  "explanation": "Es la norma de gestión de la calidad."
                },
                {
                  "id": "b",
                  "text": "ISO 27001",
                  "explanation": "Correcto. Incluye controles organizativos, de personas, físicos y tecnológicos."
                },
                {
                  "id": "c",
                  "text": "ISO 14001",
                  "explanation": "Es la norma de gestión medioambiental."
                },
                {
                  "id": "d",
                  "text": "RGPD",
                  "explanation": "Regula la protección de datos personales, no es un estándar de controles de seguridad."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q21",
              "question": "¿Qué buena práctica protege racks de servidores?",
              "options": [
                {
                  "id": "a",
                  "text": "Dejar las puertas del rack abiertas para ventilar",
                  "explanation": "Cualquiera podría manipular los equipos."
                },
                {
                  "id": "b",
                  "text": "Etiquetar las contraseñas en los equipos",
                  "explanation": "Expone las credenciales a cualquiera que pase."
                },
                {
                  "id": "c",
                  "text": "Cerraduras con llave o control electrónico",
                  "explanation": "Correcto. Solo el personal autorizado puede abrir el rack."
                },
                {
                  "id": "d",
                  "text": "Colocar el rack en una zona de paso",
                  "explanation": "Aumenta el riesgo de accesos no autorizados."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q22",
              "question": "¿Qué es la seguridad lógica?",
              "options": [
                {
                  "id": "a",
                  "text": "Protección de edificios e instalaciones",
                  "explanation": "Eso es seguridad física."
                },
                {
                  "id": "b",
                  "text": "Control de la temperatura del CPD",
                  "explanation": "Es una medida ambiental (física)."
                },
                {
                  "id": "c",
                  "text": "Uso de vigilantes de seguridad",
                  "explanation": "Es una medida física."
                },
                {
                  "id": "d",
                  "text": "Protección de software, datos y accesos digitales",
                  "explanation": "Correcto. Incluye contraseñas, permisos, cifrado, antivirus, etc."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q23",
              "question": "¿Qué principio limita los permisos de usuario al mínimo necesario?",
              "options": [
                {
                  "id": "a",
                  "text": "Mínimo privilegio",
                  "explanation": "Correcto. Cada usuario tiene solo los permisos que necesita para su trabajo."
                },
                {
                  "id": "b",
                  "text": "Defensa en profundidad",
                  "explanation": "Consiste en poner varias capas de protección."
                },
                {
                  "id": "c",
                  "text": "Separación de funciones",
                  "explanation": "Reparte tareas críticas entre varias personas; está relacionado pero no es lo mismo."
                },
                {
                  "id": "d",
                  "text": "Zero Trust",
                  "explanation": "Consiste en no confiar por defecto y verificar siempre."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q24",
              "question": "¿Qué técnica protege datos en reposo mediante transformación criptográfica?",
              "options": [
                {
                  "id": "a",
                  "text": "Compresión",
                  "explanation": "Reduce el tamaño, pero no protege los datos."
                },
                {
                  "id": "b",
                  "text": "Cifrado",
                  "explanation": "Correcto. Sin la clave los datos guardados no se pueden leer (ej. BitLocker, LUKS)."
                },
                {
                  "id": "c",
                  "text": "Hash",
                  "explanation": "Sirve para comprobar integridad; no se puede descifrar para recuperar los datos."
                },
                {
                  "id": "d",
                  "text": "Copia de seguridad",
                  "explanation": "Protege frente a la pérdida, no frente a quien lee los datos."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q25",
              "question": "¿Qué archivo suele usarse para auditar accesos en sistemas Linux?",
              "options": [
                {
                  "id": "a",
                  "text": "/etc/passwd",
                  "explanation": "Contiene la lista de usuarios, no registra accesos."
                },
                {
                  "id": "b",
                  "text": "/etc/hosts",
                  "explanation": "Resuelve nombres de equipo localmente."
                },
                {
                  "id": "c",
                  "text": "/var/log/auth.log",
                  "explanation": "Correcto. Registra inicios de sesión, sudo y accesos SSH (en Debian/Ubuntu)."
                },
                {
                  "id": "d",
                  "text": "/var/log/apache2/access.log",
                  "explanation": "Registra las peticiones al servidor web, no los inicios de sesión."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q26",
              "question": "¿Qué práctica reduce superficie de ataque en servidores?",
              "options": [
                {
                  "id": "a",
                  "text": "Abrir todos los puertos para evitar fallos",
                  "explanation": "Aumenta la superficie de ataque."
                },
                {
                  "id": "b",
                  "text": "Usar la misma contraseña en todos los servicios",
                  "explanation": "Si se filtra una, caen todos."
                },
                {
                  "id": "c",
                  "text": "Desactivar las actualizaciones",
                  "explanation": "Deja vulnerabilidades sin corregir."
                },
                {
                  "id": "d",
                  "text": "Deshabilitar servicios innecesarios",
                  "explanation": "Correcto. Cada servicio activo es una posible puerta de entrada."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q27",
              "question": "¿Qué comando en Linux muestra permisos de un archivo?",
              "options": [
                {
                  "id": "a",
                  "text": "ls -l",
                  "explanation": "Correcto. Muestra los permisos (rwx), el propietario y el grupo."
                },
                {
                  "id": "b",
                  "text": "chmod",
                  "explanation": "Cambia los permisos, no los muestra."
                },
                {
                  "id": "c",
                  "text": "pwd",
                  "explanation": "Muestra el directorio actual."
                },
                {
                  "id": "d",
                  "text": "cat",
                  "explanation": "Muestra el contenido del archivo."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q28",
              "question": "¿Qué es una copia de seguridad incremental?",
              "options": [
                {
                  "id": "a",
                  "text": "Copia todos los datos cada vez",
                  "explanation": "Eso es una copia completa."
                },
                {
                  "id": "b",
                  "text": "Copia solo datos modificados desde el último respaldo",
                  "explanation": "Correcto. Es rápida y ocupa poco, pero para restaurar hacen falta todas las copias."
                },
                {
                  "id": "c",
                  "text": "Copia los cambios desde la última copia completa",
                  "explanation": "Eso es una copia diferencial."
                },
                {
                  "id": "d",
                  "text": "Copia solo el sistema operativo",
                  "explanation": "No define qué datos se copian, sino cuándo."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut2-q29",
              "question": "¿Qué principio combina seguridad física y lógica para reducir riesgos?",
              "options": [
                {
                  "id": "a",
                  "text": "Mínimo privilegio",
                  "explanation": "Limita permisos, pero no combina capas físicas y lógicas."
                },
                {
                  "id": "b",
                  "text": "Seguridad por oscuridad",
                  "explanation": "Confía en ocultar cosas; no es una buena práctica."
                },
                {
                  "id": "c",
                  "text": "Defensa en profundidad",
                  "explanation": "Correcto. Varias capas de protección: si una falla, actúa la siguiente."
                },
                {
                  "id": "d",
                  "text": "Deny-by-default",
                  "explanation": "Es la política base de un firewall."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut3",
          "title": "Unidad 3",
          "questions": [
            {
              "id": "ssrs-ut3-q1",
              "question": "¿Qué protocolo añade firmas digitales para validar respuestas DNS?",
              "options": [
                {
                  "id": "a",
                  "text": "DHCP",
                  "explanation": "Asigna direcciones IP."
                },
                {
                  "id": "b",
                  "text": "SMTP",
                  "explanation": "Envía correo."
                },
                {
                  "id": "c",
                  "text": "ICMP",
                  "explanation": "Envía mensajes de control, como el ping."
                },
                {
                  "id": "d",
                  "text": "DNSSEC",
                  "explanation": "Correcto. Firma los registros DNS para comprobar que no se han falsificado."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q2",
              "question": "¿Qué técnica separa las consultas DNS internas y externas?",
              "options": [
                {
                  "id": "a",
                  "text": "Subnetting",
                  "explanation": "Divide una red IP en subredes."
                },
                {
                  "id": "b",
                  "text": "Proxy ARP",
                  "explanation": "Responde peticiones ARP en nombre de otro equipo."
                },
                {
                  "id": "c",
                  "text": "NAT",
                  "explanation": "Traduce direcciones privadas y públicas."
                },
                {
                  "id": "d",
                  "text": "Split-DNS",
                  "explanation": "Correcto. Da respuestas distintas según la consulta venga de dentro o de fuera."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q3",
              "question": "¿Qué ataque explota respuestas DNS para saturar a una víctima?",
              "options": [
                {
                  "id": "a",
                  "text": "ARP spoofing",
                  "explanation": "Falsifica la relación IP-MAC en la red local."
                },
                {
                  "id": "b",
                  "text": "SQL injection",
                  "explanation": "Ataca la base de datos de una aplicación."
                },
                {
                  "id": "c",
                  "text": "Amplificación DNS",
                  "explanation": "Correcto. Con consultas pequeñas y la IP falsificada se envían respuestas enormes a la víctima."
                },
                {
                  "id": "d",
                  "text": "Ping sweep",
                  "explanation": "Busca qué equipos están activos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q4",
              "question": "¿Qué cabecera HTTP fuerza a los navegadores a usar siempre HTTPS?",
              "options": [
                {
                  "id": "a",
                  "text": "X-Frame-Options",
                  "explanation": "Evita que la web se cargue dentro de un marco."
                },
                {
                  "id": "b",
                  "text": "CSP",
                  "explanation": "Define de dónde se puede cargar contenido."
                },
                {
                  "id": "c",
                  "text": "HSTS",
                  "explanation": "Correcto. Strict-Transport-Security: el navegador usa solo HTTPS con ese sitio."
                },
                {
                  "id": "d",
                  "text": "X-Powered-By",
                  "explanation": "Solo informa de la tecnología del servidor; conviene ocultarla."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q5",
              "question": "¿Qué sistema añade una firma digital a los correos electrónicos?",
              "options": [
                {
                  "id": "a",
                  "text": "TLS",
                  "explanation": "Cifra la conexión, no firma el mensaje."
                },
                {
                  "id": "b",
                  "text": "DKIM",
                  "explanation": "Correcto. Firma el mensaje con una clave privada y la pública se publica en el DNS."
                },
                {
                  "id": "c",
                  "text": "FTP",
                  "explanation": "Transfiere archivos."
                },
                {
                  "id": "d",
                  "text": "SPF",
                  "explanation": "Indica qué servidores pueden enviar correo, pero no firma."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q6",
              "question": "¿Qué protocolo reemplaza FTP plano transmitiendo datos cifrados sobre SSH?",
              "options": [
                {
                  "id": "a",
                  "text": "SFTP",
                  "explanation": "Correcto. Transfiere archivos dentro de una conexión SSH cifrada."
                },
                {
                  "id": "b",
                  "text": "POP3",
                  "explanation": "Sirve para descargar correo."
                },
                {
                  "id": "c",
                  "text": "HTTP",
                  "explanation": "Es el protocolo web sin cifrar."
                },
                {
                  "id": "d",
                  "text": "TFTP",
                  "explanation": "Es una versión simple de FTP, sin cifrado ni autenticación."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q7",
              "question": "¿Qué protocolo cifra la señalización en VoIP para proteger mensajes SIP?",
              "options": [
                {
                  "id": "a",
                  "text": "ICMP",
                  "explanation": "Es un protocolo de control de red."
                },
                {
                  "id": "b",
                  "text": "BGP",
                  "explanation": "Intercambia rutas entre sistemas autónomos."
                },
                {
                  "id": "c",
                  "text": "SRTP",
                  "explanation": "Cifra la voz (el audio), no la señalización."
                },
                {
                  "id": "d",
                  "text": "TLS",
                  "explanation": "Correcto. Protege la señalización SIP (SIPS)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q8",
              "question": "¿Qué amenaza en VoIP consiste en realizar llamadas internacionales fraudulentas?",
              "options": [
                {
                  "id": "a",
                  "text": "ARP spoofing",
                  "explanation": "Falsifica direcciones MAC en la red local."
                },
                {
                  "id": "b",
                  "text": "Toll fraud",
                  "explanation": "Correcto. El atacante usa la centralita ajena para hacer llamadas caras."
                },
                {
                  "id": "c",
                  "text": "Phishing",
                  "explanation": "Engaña para robar datos, no es fraude de llamadas."
                },
                {
                  "id": "d",
                  "text": "Ping of death",
                  "explanation": "Es un ataque con paquetes ping mal formados."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q9",
              "question": "¿Qué protocolo automatiza la emisión y renovación de certificados TLS gratuitos?",
              "options": [
                {
                  "id": "a",
                  "text": "SCP",
                  "explanation": "Copia archivos por SSH."
                },
                {
                  "id": "b",
                  "text": "SSLv2",
                  "explanation": "Es una versión de SSL obsoleta e insegura."
                },
                {
                  "id": "c",
                  "text": "ACME/Let’s Encrypt",
                  "explanation": "Correcto. ACME es el protocolo y Let’s Encrypt la autoridad que da certificados gratuitos."
                },
                {
                  "id": "d",
                  "text": "SMTP",
                  "explanation": "Envía correo."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q10",
              "question": "¿Qué técnica incluye el estado de un certificado durante el handshake TLS?",
              "options": [
                {
                  "id": "a",
                  "text": "NAT",
                  "explanation": "Traduce direcciones IP."
                },
                {
                  "id": "b",
                  "text": "SPF",
                  "explanation": "Valida servidores de correo."
                },
                {
                  "id": "c",
                  "text": "OCSP stapling",
                  "explanation": "Correcto. El servidor adjunta la respuesta OCSP, que dice si el certificado está revocado."
                },
                {
                  "id": "d",
                  "text": "CSP",
                  "explanation": "Controla qué contenido carga una web."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q11",
              "question": "¿Qué política obliga a los navegadores a usar siempre HTTPS?",
              "options": [
                {
                  "id": "a",
                  "text": "SSLv2",
                  "explanation": "Es un cifrado obsoleto."
                },
                {
                  "id": "b",
                  "text": "DNSSEC",
                  "explanation": "Firma respuestas DNS."
                },
                {
                  "id": "c",
                  "text": "ICMP",
                  "explanation": "Es un protocolo de control de red."
                },
                {
                  "id": "d",
                  "text": "HSTS",
                  "explanation": "Correcto. Tras recibirla, el navegador no vuelve a usar HTTP con ese sitio."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q12",
              "question": "¿Qué métrica mide la calidad de un servicio, como latencia o disponibilidad?",
              "options": [
                {
                  "id": "a",
                  "text": "KPI",
                  "explanation": "Mide objetivos de negocio en general."
                },
                {
                  "id": "b",
                  "text": "API",
                  "explanation": "Es una interfaz entre programas."
                },
                {
                  "id": "c",
                  "text": "SLI",
                  "explanation": "Correcto. Service Level Indicator: es el valor medido, como latencia o disponibilidad."
                },
                {
                  "id": "d",
                  "text": "SLA",
                  "explanation": "Es el acuerdo o contrato, no la medición."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q13",
              "question": "¿Qué herramienta correlaciona eventos de seguridad y permite orquestar respuestas?",
              "options": [
                {
                  "id": "a",
                  "text": "FTP",
                  "explanation": "Transfiere archivos."
                },
                {
                  "id": "b",
                  "text": "SIEM/SOAR",
                  "explanation": "Correcto. El SIEM correlaciona los eventos y el SOAR automatiza la respuesta."
                },
                {
                  "id": "c",
                  "text": "DNSSEC",
                  "explanation": "Solo protege el DNS."
                },
                {
                  "id": "d",
                  "text": "IDS",
                  "explanation": "Detecta intrusiones, pero no orquesta respuestas."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q14",
              "question": "¿Qué concepto en cloud define permisos y accesos basados en mínimos privilegios?",
              "options": [
                {
                  "id": "a",
                  "text": "VPN",
                  "explanation": "Crea un túnel cifrado."
                },
                {
                  "id": "b",
                  "text": "MPLS",
                  "explanation": "Es una técnica de transporte en redes de operador."
                },
                {
                  "id": "c",
                  "text": "SLA",
                  "explanation": "Es un acuerdo de nivel de servicio."
                },
                {
                  "id": "d",
                  "text": "IAM",
                  "explanation": "Correcto. Identity and Access Management: quién puede acceder y a qué."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT3"
            },
            {
              "id": "ssrs-ut3-q15",
              "question": "¿Qué sistema mantiene inventarios y topologías lógicas de red?",
              "options": [
                {
                  "id": "a",
                  "text": "SMTP",
                  "explanation": "Envía correo."
                },
                {
                  "id": "b",
                  "text": "DNS",
                  "explanation": "Resuelve nombres."
                },
                {
                  "id": "c",
                  "text": "FTP",
                  "explanation": "Transfiere archivos."
                },
                {
                  "id": "d",
                  "text": "CMDB",
                  "explanation": "Correcto. Guarda los elementos de configuración y sus relaciones."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT3"
            }
          ]
        },
        {
          "id": "ut4",
          "title": "Unidad 4",
          "questions": [
            {
              "id": "ssrs-ut4-q1",
              "question": "¿Qué tipo de vulnerabilidad permite inyectar código en las entradas de usuario?",
              "options": [
                {
                  "id": "a",
                  "text": "CSRF",
                  "explanation": "Aprovecha la sesión del usuario para enviar peticiones."
                },
                {
                  "id": "b",
                  "text": "XSS",
                  "explanation": "Es un caso concreto que se ejecuta en el navegador; la categoría general es inyección."
                },
                {
                  "id": "c",
                  "text": "SSRF",
                  "explanation": "Hace que el servidor lance peticiones."
                },
                {
                  "id": "d",
                  "text": "Inyección",
                  "explanation": "Correcto. La entrada del usuario se interpreta como código o consulta, como en SQLi."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q2",
              "question": "¿Qué vulnerabilidad permite ejecutar scripts en el navegador de otro usuario?",
              "options": [
                {
                  "id": "a",
                  "text": "XSS",
                  "explanation": "Correcto. Cross-Site Scripting: el script se ejecuta en el navegador de la víctima."
                },
                {
                  "id": "b",
                  "text": "XXE",
                  "explanation": "Abusa del procesado de XML."
                },
                {
                  "id": "c",
                  "text": "CSRF",
                  "explanation": "Envía peticiones en nombre del usuario, sin inyectar scripts."
                },
                {
                  "id": "d",
                  "text": "SQLi",
                  "explanation": "Ataca la base de datos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q3",
              "question": "¿Qué ataque explota documentos XML para acceder a archivos internos?",
              "options": [
                {
                  "id": "a",
                  "text": "XXE",
                  "explanation": "Correcto. XML External Entity: usa entidades externas para leer archivos del servidor."
                },
                {
                  "id": "b",
                  "text": "SSRF",
                  "explanation": "Fuerza peticiones desde el servidor, no se basa en XML."
                },
                {
                  "id": "c",
                  "text": "CSRF",
                  "explanation": "Abusa de la sesión del usuario."
                },
                {
                  "id": "d",
                  "text": "XSS",
                  "explanation": "Ejecuta scripts en el navegador."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q4",
              "question": "¿Qué ataque induce a un usuario autenticado a realizar acciones no deseadas?",
              "options": [
                {
                  "id": "a",
                  "text": "CSRF",
                  "explanation": "Correcto. Aprovecha que la sesión está abierta para enviar peticiones sin que lo sepa."
                },
                {
                  "id": "b",
                  "text": "XSS",
                  "explanation": "Ejecuta scripts en el navegador."
                },
                {
                  "id": "c",
                  "text": "SSRF",
                  "explanation": "La petición la hace el servidor, no el usuario."
                },
                {
                  "id": "d",
                  "text": "XXE",
                  "explanation": "Abusa del procesado de XML."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q5",
              "question": "¿Qué vulnerabilidad permite a un servidor acceder a recursos internos o externos?",
              "options": [
                {
                  "id": "a",
                  "text": "CSRF",
                  "explanation": "La petición sale del navegador del usuario."
                },
                {
                  "id": "b",
                  "text": "XSS",
                  "explanation": "El código se ejecuta en el navegador."
                },
                {
                  "id": "c",
                  "text": "SQLi",
                  "explanation": "Ataca la base de datos con consultas."
                },
                {
                  "id": "d",
                  "text": "SSRF",
                  "explanation": "Correcto. Server-Side Request Forgery: el atacante hace que el servidor lance peticiones."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q6",
              "question": "¿Qué herramienta se usa para análisis estático del código fuente?",
              "options": [
                {
                  "id": "a",
                  "text": "OWASP ZAP",
                  "explanation": "Es análisis dinámico de la web en marcha."
                },
                {
                  "id": "b",
                  "text": "Burp Suite",
                  "explanation": "Intercepta y prueba la web en marcha."
                },
                {
                  "id": "c",
                  "text": "Dradis",
                  "explanation": "Sirve para organizar hallazgos e informes."
                },
                {
                  "id": "d",
                  "text": "SonarQube",
                  "explanation": "Correcto. Es SAST: revisa el código sin ejecutarlo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q7",
              "question": "¿Qué herramienta permite analizar vulnerabilidades en dependencias externas?",
              "options": [
                {
                  "id": "a",
                  "text": "Splunk",
                  "explanation": "Analiza logs."
                },
                {
                  "id": "b",
                  "text": "Metasploit",
                  "explanation": "Sirve para explotar vulnerabilidades."
                },
                {
                  "id": "c",
                  "text": "OWASP Dependency-Check",
                  "explanation": "Correcto. Compara las librerías del proyecto con las vulnerabilidades (CVE) conocidas."
                },
                {
                  "id": "d",
                  "text": "ELK Stack",
                  "explanation": "Centraliza y visualiza logs."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q8",
              "question": "¿Qué cabecera obliga al navegador a usar HTTPS?",
              "options": [
                {
                  "id": "a",
                  "text": "X-Frame-Options",
                  "explanation": "Evita que la web se cargue en un marco."
                },
                {
                  "id": "b",
                  "text": "CSP",
                  "explanation": "Controla las fuentes de contenido."
                },
                {
                  "id": "c",
                  "text": "X-Content-Type-Options",
                  "explanation": "Evita que el navegador adivine el tipo de archivo."
                },
                {
                  "id": "d",
                  "text": "HSTS",
                  "explanation": "Correcto. Fuerza al navegador a conectarse siempre por HTTPS."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q9",
              "question": "¿Qué cabecera define qué fuentes de contenido son permitidas?",
              "options": [
                {
                  "id": "a",
                  "text": "CSP",
                  "explanation": "Correcto. Content-Security-Policy: lista de orígenes permitidos para scripts, imágenes, etc."
                },
                {
                  "id": "b",
                  "text": "HSTS",
                  "explanation": "Obliga a usar HTTPS."
                },
                {
                  "id": "c",
                  "text": "nosniff",
                  "explanation": "Evita que el navegador adivine el tipo de archivo."
                },
                {
                  "id": "d",
                  "text": "X-Frame-Options",
                  "explanation": "Solo controla los marcos (iframes)."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q10",
              "question": "¿Qué cabecera evita ataques de clickjacking?",
              "options": [
                {
                  "id": "a",
                  "text": "HSTS",
                  "explanation": "Obliga a usar HTTPS."
                },
                {
                  "id": "b",
                  "text": "X-Frame-Options",
                  "explanation": "Correcto. Impide que otra web cargue la página en un iframe para engañar con los clics."
                },
                {
                  "id": "c",
                  "text": "nosniff",
                  "explanation": "Evita que el navegador adivine el tipo de archivo."
                },
                {
                  "id": "d",
                  "text": "CSP",
                  "explanation": "Su directiva frame-ancestors también puede evitarlo, pero la cabecera específica es X-Frame-Options."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q11",
              "question": "¿Qué atributo de cookie impide acceso mediante JavaScript?",
              "options": [
                {
                  "id": "a",
                  "text": "SameSite",
                  "explanation": "Limita el envío desde otros sitios, útil contra CSRF."
                },
                {
                  "id": "b",
                  "text": "HttpOnly",
                  "explanation": "Correcto. JavaScript no puede leer la cookie, lo que reduce el robo de sesión por XSS."
                },
                {
                  "id": "c",
                  "text": "Domain",
                  "explanation": "Indica para qué dominio vale la cookie."
                },
                {
                  "id": "d",
                  "text": "Secure",
                  "explanation": "Hace que la cookie solo viaje por HTTPS."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q12",
              "question": "¿Qué técnica de autenticación requiere más de un factor de verificación?",
              "options": [
                {
                  "id": "a",
                  "text": "MFA",
                  "explanation": "Correcto. Pide al menos dos factores de distinto tipo."
                },
                {
                  "id": "b",
                  "text": "CAPTCHA",
                  "explanation": "Comprueba que eres una persona, no tu identidad."
                },
                {
                  "id": "c",
                  "text": "ABAC",
                  "explanation": "Da permisos según atributos."
                },
                {
                  "id": "d",
                  "text": "RBAC",
                  "explanation": "Da permisos según el rol."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q13",
              "question": "¿Qué documento lista todas las dependencias de una aplicación?",
              "options": [
                {
                  "id": "a",
                  "text": "GDPR",
                  "explanation": "Es el reglamento de protección de datos."
                },
                {
                  "id": "b",
                  "text": "SLA",
                  "explanation": "Es un acuerdo de servicio."
                },
                {
                  "id": "c",
                  "text": "CVSS",
                  "explanation": "Es la puntuación de gravedad de vulnerabilidades."
                },
                {
                  "id": "d",
                  "text": "SBOM",
                  "explanation": "Correcto. Software Bill of Materials: la lista de componentes y librerías."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q14",
              "question": "¿Qué herramienta se usa para centralizar y visualizar logs?",
              "options": [
                {
                  "id": "a",
                  "text": "Dradis",
                  "explanation": "Organiza hallazgos de auditoría."
                },
                {
                  "id": "b",
                  "text": "Nmap",
                  "explanation": "Escanea puertos y servicios."
                },
                {
                  "id": "c",
                  "text": "OWASP ZAP",
                  "explanation": "Analiza la seguridad de webs."
                },
                {
                  "id": "d",
                  "text": "ELK Stack",
                  "explanation": "Correcto. Elasticsearch, Logstash y Kibana: recoge, busca y muestra logs."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q15",
              "question": "¿Qué informe documenta hallazgos, riesgo y remediaciones?",
              "options": [
                {
                  "id": "a",
                  "text": "Informe de usuario",
                  "explanation": "No es el informe de una auditoría."
                },
                {
                  "id": "b",
                  "text": "Informe financiero",
                  "explanation": "Trata de dinero, no de vulnerabilidades."
                },
                {
                  "id": "c",
                  "text": "Informe técnico",
                  "explanation": "Correcto. Detalla los fallos, su riesgo y cómo corregirlos, para el equipo técnico."
                },
                {
                  "id": "d",
                  "text": "Informe ejecutivo",
                  "explanation": "Resume el riesgo para dirección, sin el detalle técnico."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT4"
            },
            {
              "id": "ssrs-ut4-q16",
              "question": "¿Cuál es la función principal de un servidor web en el modelo cliente-servidor?",
              "options": [
                {
                  "id": "a",
                  "text": "Asignar direcciones IP a los clientes",
                  "explanation": "Eso lo hace un servidor DHCP."
                },
                {
                  "id": "b",
                  "text": "Traducir nombres de dominio a IP",
                  "explanation": "Eso lo hace un servidor DNS."
                },
                {
                  "id": "c",
                  "text": "Filtrar el tráfico entre redes",
                  "explanation": "Eso lo hace un firewall."
                },
                {
                  "id": "d",
                  "text": "Recibir peticiones HTTP/HTTPS y devolver recursos o respuestas",
                  "explanation": "Correcto. El navegador pide y el servidor web responde con páginas o datos."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q17",
              "question": "¿Qué protocolo cifra y autentica las comunicaciones web en tránsito?",
              "options": [
                {
                  "id": "a",
                  "text": "HTTPS",
                  "explanation": "Correcto. Es HTTP sobre TLS: cifra los datos y autentica al servidor con su certificado."
                },
                {
                  "id": "b",
                  "text": "HTTP",
                  "explanation": "Envía todo en texto claro."
                },
                {
                  "id": "c",
                  "text": "FTP",
                  "explanation": "Es para transferir archivos y no cifra."
                },
                {
                  "id": "d",
                  "text": "Telnet",
                  "explanation": "Es acceso remoto sin cifrar."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q18",
              "question": "¿Qué ventaja ofrece HTTP/2 y HTTP/3 frente a HTTP/1.1?",
              "options": [
                {
                  "id": "a",
                  "text": "Eliminan la necesidad de usar TLS",
                  "explanation": "En la práctica los navegadores los usan siempre con TLS."
                },
                {
                  "id": "b",
                  "text": "Multiplexación y menor latencia en múltiples recursos",
                  "explanation": "Correcto. Envían varios recursos a la vez por una sola conexión."
                },
                {
                  "id": "c",
                  "text": "Solo permiten una petición por conexión",
                  "explanation": "Eso es una limitación de HTTP/1.1."
                },
                {
                  "id": "d",
                  "text": "Sustituyen al DNS",
                  "explanation": "No tienen nada que ver con la resolución de nombres."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q19",
              "question": "¿Qué vulnerabilidad permite ejecutar consultas maliciosas en la base de datos desde entradas web?",
              "options": [
                {
                  "id": "a",
                  "text": "XSS",
                  "explanation": "Inyecta JavaScript en el navegador de otros usuarios, no en la base de datos."
                },
                {
                  "id": "b",
                  "text": "CSRF",
                  "explanation": "Fuerza al usuario a hacer acciones sin querer."
                },
                {
                  "id": "c",
                  "text": "SQL Injection",
                  "explanation": "Correcto. El atacante mete código SQL en un formulario o en la URL."
                },
                {
                  "id": "d",
                  "text": "Clickjacking",
                  "explanation": "Engaña al usuario para que pulse en elementos ocultos."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q20",
              "question": "¿Qué medida previene eficazmente la inyección SQL en el desarrollo?",
              "options": [
                {
                  "id": "a",
                  "text": "Ocultar los mensajes de error",
                  "explanation": "Ayuda, pero no evita la inyección."
                },
                {
                  "id": "b",
                  "text": "Usar HTTPS",
                  "explanation": "Cifra el tráfico, pero no impide que se inyecte SQL."
                },
                {
                  "id": "c",
                  "text": "Cambiar el puerto de la base de datos",
                  "explanation": "No afecta a cómo se construyen las consultas."
                },
                {
                  "id": "d",
                  "text": "Consultas parametrizadas (prepared statements)",
                  "explanation": "Correcto. Separan el código SQL de los datos del usuario."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q21",
              "question": "¿Qué proyecto publica el ranking estándar de vulnerabilidades web más críticas?",
              "options": [
                {
                  "id": "a",
                  "text": "OWASP Top 10",
                  "explanation": "Correcto. Es la lista de referencia de los riesgos web más importantes."
                },
                {
                  "id": "b",
                  "text": "CVE",
                  "explanation": "Es un catálogo con un identificador para cada vulnerabilidad, no un ranking web."
                },
                {
                  "id": "c",
                  "text": "MITRE ATT&CK",
                  "explanation": "Clasifica tácticas y técnicas de atacantes."
                },
                {
                  "id": "d",
                  "text": "ISO 27001",
                  "explanation": "Es una norma de gestión de la seguridad."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q22",
              "question": "¿Qué atributo de cookie asegura su envío únicamente sobre conexiones HTTPS?",
              "options": [
                {
                  "id": "a",
                  "text": "HttpOnly",
                  "explanation": "Impide que JavaScript lea la cookie."
                },
                {
                  "id": "b",
                  "text": "Secure",
                  "explanation": "Correcto. Con Secure la cookie nunca viaja por HTTP sin cifrar."
                },
                {
                  "id": "c",
                  "text": "SameSite",
                  "explanation": "Controla el envío en peticiones entre sitios (ayuda contra CSRF)."
                },
                {
                  "id": "d",
                  "text": "Expires",
                  "explanation": "Indica cuándo caduca la cookie."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q23",
              "question": "¿Qué atributo de cookie ayuda a mitigar ataques CSRF?",
              "options": [
                {
                  "id": "a",
                  "text": "Secure",
                  "explanation": "Obliga a usar HTTPS, pero no frena el CSRF."
                },
                {
                  "id": "b",
                  "text": "HttpOnly",
                  "explanation": "Protege frente al robo de cookies por XSS, no frente a CSRF."
                },
                {
                  "id": "c",
                  "text": "SameSite",
                  "explanation": "Correcto. Evita que la cookie se envíe en peticiones lanzadas desde otros sitios."
                },
                {
                  "id": "d",
                  "text": "Path",
                  "explanation": "Limita la ruta en la que se envía la cookie."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q24",
              "question": "¿Qué buena práctica de bastionado web oculta versión del servidor en cabeceras?",
              "options": [
                {
                  "id": "a",
                  "text": "Activar el listado de directorios",
                  "explanation": "Expone archivos; es una mala práctica."
                },
                {
                  "id": "b",
                  "text": "Mostrar los errores detallados al usuario",
                  "explanation": "Revela información interna."
                },
                {
                  "id": "c",
                  "text": "Usar el puerto 8080",
                  "explanation": "Cambiar el puerto no oculta la versión."
                },
                {
                  "id": "d",
                  "text": "Desactivar ServerTokens / server_tokens off",
                  "explanation": "Correcto. Así el atacante no sabe qué versión exacta buscar para explotar."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q25",
              "question": "¿Qué función aporta un WAF delante de una aplicación web?",
              "options": [
                {
                  "id": "a",
                  "text": "Filtrar peticiones HTTP maliciosas como SQLI y XSS",
                  "explanation": "Correcto. Analiza el tráfico web y bloquea ataques conocidos."
                },
                {
                  "id": "b",
                  "text": "Acelerar la carga con caché",
                  "explanation": "Eso lo hace una CDN o un proxy caché."
                },
                {
                  "id": "c",
                  "text": "Asignar certificados TLS",
                  "explanation": "Eso lo hace una autoridad de certificación."
                },
                {
                  "id": "d",
                  "text": "Hacer copias de seguridad de la web",
                  "explanation": "No es su función."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q26",
              "question": "¿Qué archivo de registro muestra peticiones HTTP recibidas por Nginx o Apache?",
              "options": [
                {
                  "id": "a",
                  "text": "error.log",
                  "explanation": "Guarda los errores del servidor, no cada petición."
                },
                {
                  "id": "b",
                  "text": "access.log",
                  "explanation": "Correcto. Guarda cada petición: IP, fecha, URL y código de respuesta."
                },
                {
                  "id": "c",
                  "text": "auth.log",
                  "explanation": "Registra inicios de sesión del sistema."
                },
                {
                  "id": "d",
                  "text": "syslog",
                  "explanation": "Es el registro general del sistema."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q27",
              "question": "¿Qué herramienta permite probar cabeceras y respuestas HTTP desde terminal?",
              "options": [
                {
                  "id": "a",
                  "text": "ping",
                  "explanation": "Comprueba si un equipo responde, sin HTTP."
                },
                {
                  "id": "b",
                  "text": "nslookup",
                  "explanation": "Consulta el DNS."
                },
                {
                  "id": "c",
                  "text": "curl",
                  "explanation": "Correcto. Por ejemplo, curl -I muestra las cabeceras de la respuesta."
                },
                {
                  "id": "d",
                  "text": "traceroute",
                  "explanation": "Muestra el camino de los paquetes."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q28",
              "question": "¿Qué vulnerabilidad ocurre cuando un usuario accede a recursos ajenos modificando un identificador en la URL?",
              "options": [
                {
                  "id": "a",
                  "text": "SSRF",
                  "explanation": "Hace que el servidor haga peticiones a otros sistemas."
                },
                {
                  "id": "b",
                  "text": "XSS",
                  "explanation": "Inyecta JavaScript en el navegador de otros."
                },
                {
                  "id": "c",
                  "text": "CSRF",
                  "explanation": "Fuerza acciones del usuario sin que lo sepa."
                },
                {
                  "id": "d",
                  "text": "IDOR",
                  "explanation": "Correcto. Insecure Direct Object Reference: el servidor no comprueba si el recurso es tuyo."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut4-q29",
              "question": "¿Qué práctica reduce el impacto en caso de compromiso de un servidor web?",
              "options": [
                {
                  "id": "a",
                  "text": "Ejecutar el servicio con usuario sin privilegios y en DMZ",
                  "explanation": "Correcto. Si lo atacan, el intruso tiene pocos permisos y queda separado de la red interna."
                },
                {
                  "id": "b",
                  "text": "Ejecutarlo como root",
                  "explanation": "Si lo comprometen, el atacante controla todo el sistema."
                },
                {
                  "id": "c",
                  "text": "Ponerlo en la red interna junto a los servidores críticos",
                  "explanation": "Facilita que el atacante salte al resto."
                },
                {
                  "id": "d",
                  "text": "Desactivar los logs",
                  "explanation": "Impide investigar lo ocurrido."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut5",
          "title": "Unidad 5",
          "questions": [
            {
              "id": "ssrs-ut5-q1",
              "question": "¿Qué técnica permite dividir una red física en varios dominios lógicos independientes?",
              "options": [
                {
                  "id": "a",
                  "text": "ARP spoofing",
                  "explanation": "Es un ataque en la red local."
                },
                {
                  "id": "b",
                  "text": "MITM",
                  "explanation": "Es un ataque que intercepta comunicaciones."
                },
                {
                  "id": "c",
                  "text": "DHCP snooping",
                  "explanation": "Protege de servidores DHCP falsos."
                },
                {
                  "id": "d",
                  "text": "VLAN",
                  "explanation": "Correcto. Separa una red física en varias redes lógicas."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q2",
              "question": "¿Qué protocolo de seguridad inalámbrica utiliza SAE para una autenticación más robusta?",
              "options": [
                {
                  "id": "a",
                  "text": "WEP",
                  "explanation": "Es antiguo y se rompe en minutos."
                },
                {
                  "id": "b",
                  "text": "WPA3",
                  "explanation": "Correcto. Usa SAE, que resiste los ataques de diccionario sin conexión."
                },
                {
                  "id": "c",
                  "text": "TKIP",
                  "explanation": "Es un cifrado antiguo, usado en WPA."
                },
                {
                  "id": "d",
                  "text": "WPA2",
                  "explanation": "Su modo personal usa PSK con 4-way handshake."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q3",
              "question": "¿Qué herramienta se utiliza para detectar y prevenir intrusiones en la red?",
              "options": [
                {
                  "id": "a",
                  "text": "tcpdump",
                  "explanation": "Captura tráfico por consola, pero no previene."
                },
                {
                  "id": "b",
                  "text": "Ping",
                  "explanation": "Solo comprueba si un equipo responde."
                },
                {
                  "id": "c",
                  "text": "Snort",
                  "explanation": "Correcto. Es un IDS/IPS que analiza el tráfico con reglas."
                },
                {
                  "id": "d",
                  "text": "Wireshark",
                  "explanation": "Captura y muestra tráfico, pero no previene."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q4",
              "question": "¿Qué protocolo se utiliza para exportar información de flujos de red y detectar anomalías?",
              "options": [
                {
                  "id": "a",
                  "text": "ICMP",
                  "explanation": "Envía mensajes de control."
                },
                {
                  "id": "b",
                  "text": "ARP",
                  "explanation": "Relaciona direcciones IP y MAC."
                },
                {
                  "id": "c",
                  "text": "NetFlow",
                  "explanation": "Correcto. Exporta quién habla con quién, cuánto y cuándo."
                },
                {
                  "id": "d",
                  "text": "SMTP",
                  "explanation": "Envía correo."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q5",
              "question": "¿Cuál de las siguientes opciones describe mejor el propósito de una VPN?",
              "options": [
                {
                  "id": "a",
                  "text": "Permitir accesos públicos",
                  "explanation": "Es lo contrario: protege un acceso privado."
                },
                {
                  "id": "b",
                  "text": "Bloquear todo el tráfico saliente",
                  "explanation": "Eso lo haría un firewall."
                },
                {
                  "id": "c",
                  "text": "Crear un túnel cifrado para comunicación segura",
                  "explanation": "Correcto. Protege los datos aunque pasen por una red no segura."
                },
                {
                  "id": "d",
                  "text": "Aumentar la velocidad de la red",
                  "explanation": "El cifrado puede incluso reducirla un poco."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q6",
              "question": "¿Qué protocolo de comunicación segura se recomienda actualmente para HTTPS?",
              "options": [
                {
                  "id": "a",
                  "text": "TLS 1.3",
                  "explanation": "Correcto. Es la versión más actual, segura y rápida."
                },
                {
                  "id": "b",
                  "text": "TLS 1.0",
                  "explanation": "Está retirada por insegura."
                },
                {
                  "id": "c",
                  "text": "SSL 2.0",
                  "explanation": "Es obsoleta e insegura."
                },
                {
                  "id": "d",
                  "text": "SSH 1.0",
                  "explanation": "No es para HTTPS y además es obsoleta."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q7",
              "question": "¿Qué política obliga al navegador a usar siempre HTTPS?",
              "options": [
                {
                  "id": "a",
                  "text": "NAT",
                  "explanation": "Traduce direcciones IP."
                },
                {
                  "id": "b",
                  "text": "CSP",
                  "explanation": "Controla las fuentes de contenido."
                },
                {
                  "id": "c",
                  "text": "HSTS",
                  "explanation": "Correcto. El navegador se conecta siempre por HTTPS a ese sitio."
                },
                {
                  "id": "d",
                  "text": "DLP",
                  "explanation": "Evita fugas de datos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q8",
              "question": "¿Qué técnica limita el número de solicitudes o conexiones por unidad de tiempo?",
              "options": [
                {
                  "id": "a",
                  "text": "Flooding",
                  "explanation": "Es un ataque de saturación."
                },
                {
                  "id": "b",
                  "text": "Rate limiting",
                  "explanation": "Correcto. Frena abusos, fuerza bruta y parte de los DoS."
                },
                {
                  "id": "c",
                  "text": "NAT dinámico",
                  "explanation": "Traduce direcciones, no limita solicitudes."
                },
                {
                  "id": "d",
                  "text": "VLAN hopping",
                  "explanation": "Es un ataque para saltar de VLAN."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q9",
              "question": "¿Qué tecnología distribuye contenido para mitigar ataques y mejorar la disponibilidad?",
              "options": [
                {
                  "id": "a",
                  "text": "DHCP",
                  "explanation": "Asigna direcciones IP."
                },
                {
                  "id": "b",
                  "text": "DNS",
                  "explanation": "Resuelve nombres."
                },
                {
                  "id": "c",
                  "text": "IDS",
                  "explanation": "Detecta intrusiones."
                },
                {
                  "id": "d",
                  "text": "CDN",
                  "explanation": "Correcto. Reparte el contenido en muchos servidores y absorbe ataques."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q10",
              "question": "¿Qué extensión de BGP permite distribuir reglas de filtrado contra ataques DDoS?",
              "options": [
                {
                  "id": "a",
                  "text": "STP",
                  "explanation": "Evita bucles entre switches."
                },
                {
                  "id": "b",
                  "text": "VRF",
                  "explanation": "Separa tablas de rutas en un router."
                },
                {
                  "id": "c",
                  "text": "IPSec",
                  "explanation": "Cifra tráfico IP."
                },
                {
                  "id": "d",
                  "text": "Flowspec",
                  "explanation": "Correcto. Reparte reglas de filtrado entre routers usando BGP."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q11",
              "question": "¿Qué protocolo móvil puede ser atacado mediante IMSI Catchers?",
              "options": [
                {
                  "id": "a",
                  "text": "WiFi",
                  "explanation": "Es una red local inalámbrica, no una red móvil."
                },
                {
                  "id": "b",
                  "text": "NFC",
                  "explanation": "Es de muy corto alcance y no usa IMSI para conectarse."
                },
                {
                  "id": "c",
                  "text": "4G",
                  "explanation": "Correcto. De las opciones, es la única red móvil; el IMSI Catcher se hace pasar por una antena."
                },
                {
                  "id": "d",
                  "text": "Ethernet",
                  "explanation": "Es una red cableada."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q12",
              "question": "¿Qué tecnología de corto alcance se usa en pagos móviles y puede sufrir relay attacks?",
              "options": [
                {
                  "id": "a",
                  "text": "Bluetooth",
                  "explanation": "Tiene más alcance y no es la de pagos contactless."
                },
                {
                  "id": "b",
                  "text": "LTE",
                  "explanation": "Es una red móvil de largo alcance."
                },
                {
                  "id": "c",
                  "text": "ZigBee",
                  "explanation": "Se usa en domótica."
                },
                {
                  "id": "d",
                  "text": "NFC",
                  "explanation": "Correcto. En el relay attack se retransmite la señal entre la tarjeta y el terminal."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q13",
              "question": "¿Qué arquitectura separa el plano de control y el de datos en las redes?",
              "options": [
                {
                  "id": "a",
                  "text": "VPN",
                  "explanation": "Es un túnel cifrado."
                },
                {
                  "id": "b",
                  "text": "SDN",
                  "explanation": "Correcto. Software Defined Networking: un controlador central dirige la red."
                },
                {
                  "id": "c",
                  "text": "LAN",
                  "explanation": "Es una red local."
                },
                {
                  "id": "d",
                  "text": "WLAN",
                  "explanation": "Es una red local inalámbrica."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q14",
              "question": "¿Qué mecanismo valida la correspondencia IP-MAC para evitar ataques ARP falsos?",
              "options": [
                {
                  "id": "a",
                  "text": "NAT estático",
                  "explanation": "Traduce una IP fija por otra."
                },
                {
                  "id": "b",
                  "text": "DNSSEC",
                  "explanation": "Firma respuestas DNS."
                },
                {
                  "id": "c",
                  "text": "Dynamic ARP Inspection",
                  "explanation": "Correcto. DAI compara los paquetes ARP con la tabla de DHCP snooping."
                },
                {
                  "id": "d",
                  "text": "Port mirroring",
                  "explanation": "Copia el tráfico a otro puerto para analizarlo."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT5"
            },
            {
              "id": "ssrs-ut5-q15",
              "question": "¿Qué tecnología permite controlar el acceso a la red verificando identidad y cumplimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "DHCP",
                  "explanation": "Asigna direcciones IP."
                },
                {
                  "id": "b",
                  "text": "NAC",
                  "explanation": "Correcto. Network Access Control: comprueba quién eres y si el equipo cumple las normas."
                },
                {
                  "id": "c",
                  "text": "FTP",
                  "explanation": "Transfiere archivos."
                },
                {
                  "id": "d",
                  "text": "SMTP",
                  "explanation": "Envía correo."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT5"
            }
          ]
        },
        {
          "id": "ut6",
          "title": "Unidad 6",
          "questions": [
            {
              "id": "ssrs-ut6-q1",
              "question": "En iOS, el almacenamiento seguro de credenciales se gestiona mediante:",
              "options": [
                {
                  "id": "a",
                  "text": "SafeStore",
                  "explanation": "No es un componente de iOS."
                },
                {
                  "id": "b",
                  "text": "Vault",
                  "explanation": "No es el almacén de credenciales de iOS."
                },
                {
                  "id": "c",
                  "text": "Registry",
                  "explanation": "Es la base de configuración de Windows."
                },
                {
                  "id": "d",
                  "text": "Keychain",
                  "explanation": "Correcto. Es el almacén cifrado de contraseñas y claves de Apple."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q2",
              "question": "¿Qué componente proporciona almacenamiento de claves protegido por hardware en Android?",
              "options": [
                {
                  "id": "a",
                  "text": "Keystore",
                  "explanation": "Correcto. Guarda las claves de forma que no se puedan extraer, con apoyo del hardware."
                },
                {
                  "id": "b",
                  "text": "TrustStore",
                  "explanation": "Guarda certificados de confianza, no claves privadas protegidas."
                },
                {
                  "id": "c",
                  "text": "BIOS",
                  "explanation": "Es firmware de PC."
                },
                {
                  "id": "d",
                  "text": "TPM",
                  "explanation": "Es el chip típico de los PC."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q3",
              "question": "¿Qué estándar inalámbrico IoT se basa en IEEE 802.15.4?",
              "options": [
                {
                  "id": "a",
                  "text": "NFC",
                  "explanation": "Usa otras normas, como la ISO 14443."
                },
                {
                  "id": "b",
                  "text": "Zigbee",
                  "explanation": "Correcto. Usa IEEE 802.15.4, con bajo consumo y red en malla."
                },
                {
                  "id": "c",
                  "text": "Wi-Fi",
                  "explanation": "Usa IEEE 802.11."
                },
                {
                  "id": "d",
                  "text": "Bluetooth",
                  "explanation": "Viene del IEEE 802.15.1."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q4",
              "question": "¿Qué elemento central en MQTT gestiona la comunicación entre publicadores y suscriptores?",
              "options": [
                {
                  "id": "a",
                  "text": "Router",
                  "explanation": "Encamina paquetes entre redes."
                },
                {
                  "id": "b",
                  "text": "Gateway",
                  "explanation": "Conecta redes o protocolos distintos."
                },
                {
                  "id": "c",
                  "text": "Proxy",
                  "explanation": "Hace de intermediario web, no es parte de MQTT."
                },
                {
                  "id": "d",
                  "text": "Broker",
                  "explanation": "Correcto. Recibe los mensajes y los reparte a los suscriptores de cada tema (topic)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q5",
              "question": "¿Cuál es una amenaza común en dispositivos IoT?",
              "options": [
                {
                  "id": "a",
                  "text": "Alta redundancia",
                  "explanation": "Mejora la disponibilidad."
                },
                {
                  "id": "b",
                  "text": "Uso de credenciales por defecto",
                  "explanation": "Correcto. Muchos equipos siguen con admin/admin; así se propagó Mirai."
                },
                {
                  "id": "c",
                  "text": "Actualización automática",
                  "explanation": "Es una buena práctica."
                },
                {
                  "id": "d",
                  "text": "Batería de larga duración",
                  "explanation": "Es una ventaja, no una amenaza."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q6",
              "question": "¿Qué mecanismo garantiza que un dispositivo solo ejecute firmware firmado?",
              "options": [
                {
                  "id": "a",
                  "text": "Root Access",
                  "explanation": "Es acceso total, lo que aumenta el riesgo."
                },
                {
                  "id": "b",
                  "text": "BIOS Lock",
                  "explanation": "No es el mecanismo que verifica firmas."
                },
                {
                  "id": "c",
                  "text": "Secure Boot",
                  "explanation": "Correcto. Comprueba la firma del firmware antes de ejecutarlo."
                },
                {
                  "id": "d",
                  "text": "TPM",
                  "explanation": "Guarda claves y mediciones, pero no bloquea por sí solo el firmware."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q7",
              "question": "¿Qué entorno aislado protege operaciones criptográficas dentro del procesador?",
              "options": [
                {
                  "id": "a",
                  "text": "Sandbox",
                  "explanation": "Aísla aplicaciones por software, no es una zona segura del procesador."
                },
                {
                  "id": "b",
                  "text": "Debug",
                  "explanation": "Es para depurar y puede ser un riesgo."
                },
                {
                  "id": "c",
                  "text": "BIOS",
                  "explanation": "Es firmware de arranque."
                },
                {
                  "id": "d",
                  "text": "TEE",
                  "explanation": "Correcto. Trusted Execution Environment: zona aislada y segura del procesador."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q8",
              "question": "¿Qué función permite eliminar remotamente datos corporativos en caso de pérdida?",
              "options": [
                {
                  "id": "a",
                  "text": "Desinstalación masiva",
                  "explanation": "Quita aplicaciones, no es la función ante una pérdida."
                },
                {
                  "id": "b",
                  "text": "Factory reboot",
                  "explanation": "Es solo un reinicio, no borra los datos a distancia."
                },
                {
                  "id": "c",
                  "text": "Bloqueo biométrico",
                  "explanation": "Protege el acceso, pero no borra."
                },
                {
                  "id": "d",
                  "text": "Borrado remoto",
                  "explanation": "Correcto. Remote wipe: borra los datos a distancia si se pierde el móvil."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q9",
              "question": "¿Qué servicio de gestión móvil permite separar datos personales y corporativos?",
              "options": [
                {
                  "id": "a",
                  "text": "VPN",
                  "explanation": "Cifra la conexión."
                },
                {
                  "id": "b",
                  "text": "IDS",
                  "explanation": "Detecta intrusiones."
                },
                {
                  "id": "c",
                  "text": "SIEM",
                  "explanation": "Correlaciona eventos de seguridad."
                },
                {
                  "id": "d",
                  "text": "MAM",
                  "explanation": "Correcto. Mobile Application Management: gestiona solo las apps y datos de empresa."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q10",
              "question": "¿Qué mecanismo protege la confidencialidad de las comunicaciones IoT?",
              "options": [
                {
                  "id": "a",
                  "text": "Cifrado TLS",
                  "explanation": "Correcto. Cifra los datos que viajan entre el dispositivo y el servidor."
                },
                {
                  "id": "b",
                  "text": "Hash MD5",
                  "explanation": "Es un hash inseguro y no cifra."
                },
                {
                  "id": "c",
                  "text": "NAT",
                  "explanation": "Traduce direcciones, no cifra."
                },
                {
                  "id": "d",
                  "text": "ACL",
                  "explanation": "Controla accesos, pero no cifra."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q11",
              "question": "¿Qué práctica reduce el riesgo de explotación por firmware desactualizado?",
              "options": [
                {
                  "id": "a",
                  "text": "Reinicio forzado",
                  "explanation": "Reiniciar no corrige el firmware."
                },
                {
                  "id": "b",
                  "text": "Reinicio periódico",
                  "explanation": "Reiniciar no corrige el firmware."
                },
                {
                  "id": "c",
                  "text": "Desactivación de red",
                  "explanation": "Deja el equipo sin servicio y no corrige el fallo."
                },
                {
                  "id": "d",
                  "text": "Actualización OTA",
                  "explanation": "Correcto. Over-The-Air: instala parches a distancia."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q12",
              "question": "¿Qué acción inicial debe realizarse ante un dispositivo comprometido?",
              "options": [
                {
                  "id": "a",
                  "text": "Eliminación",
                  "explanation": "Puede destruir pruebas y no es el primer paso."
                },
                {
                  "id": "b",
                  "text": "Restauración",
                  "explanation": "Se hace después, en la recuperación."
                },
                {
                  "id": "c",
                  "text": "Reconfiguración",
                  "explanation": "Se hace después de contener y analizar."
                },
                {
                  "id": "d",
                  "text": "Aislamiento",
                  "explanation": "Correcto. Se separa de la red para que el ataque no se extienda."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q13",
              "question": "¿Qué herramienta facilita la gestión centralizada de dispositivos móviles?",
              "options": [
                {
                  "id": "a",
                  "text": "DHCP",
                  "explanation": "Asigna direcciones IP."
                },
                {
                  "id": "b",
                  "text": "MDM",
                  "explanation": "Correcto. Mobile Device Management: configura, controla y bloquea los móviles de la empresa."
                },
                {
                  "id": "c",
                  "text": "IDS",
                  "explanation": "Detecta intrusiones."
                },
                {
                  "id": "d",
                  "text": "DNS",
                  "explanation": "Resuelve nombres."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q14",
              "question": "¿Qué componente de red IoT actúa como puente hacia Internet?",
              "options": [
                {
                  "id": "a",
                  "text": "Switch",
                  "explanation": "Conecta equipos dentro de la red local."
                },
                {
                  "id": "b",
                  "text": "Router",
                  "explanation": "Encamina paquetes, pero no traduce protocolos IoT como el gateway."
                },
                {
                  "id": "c",
                  "text": "Gateway",
                  "explanation": "Correcto. Une los dispositivos IoT con Internet y traduce protocolos."
                },
                {
                  "id": "d",
                  "text": "Bridge",
                  "explanation": "Une segmentos de la misma red."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT6"
            },
            {
              "id": "ssrs-ut6-q15",
              "question": "¿Qué entorno técnico permite registrar mediciones del arranque para detectar manipulaciones?",
              "options": [
                {
                  "id": "a",
                  "text": "Measured Boot",
                  "explanation": "Correcto. Registra en el TPM cada paso del arranque para revisarlo después."
                },
                {
                  "id": "b",
                  "text": "Fast Boot",
                  "explanation": "Solo acelera el arranque."
                },
                {
                  "id": "c",
                  "text": "Dynamic Boot",
                  "explanation": "No es un mecanismo de seguridad."
                },
                {
                  "id": "d",
                  "text": "BIOS Boot",
                  "explanation": "No registra mediciones."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT6"
            }
          ]
        },
        {
          "id": "ut7",
          "title": "Unidad 7",
          "questions": [
            {
              "id": "ssrs-ut7-q1",
              "question": "¿Qué documento define los principios y directrices generales de seguridad en una organización?",
              "options": [
                {
                  "id": "a",
                  "text": "Instructivo",
                  "explanation": "Explica una tarea muy concreta."
                },
                {
                  "id": "b",
                  "text": "Política de seguridad",
                  "explanation": "Correcto. Es el documento de más alto nivel y lo aprueba la dirección."
                },
                {
                  "id": "c",
                  "text": "Guía",
                  "explanation": "Da recomendaciones."
                },
                {
                  "id": "d",
                  "text": "Procedimiento",
                  "explanation": "Detalla pasos, no principios."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q2",
              "question": "¿Qué documento detalla los pasos operativos para ejecutar una tarea de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Procedimiento",
                  "explanation": "Correcto. Explica paso a paso cómo hacer la tarea."
                },
                {
                  "id": "b",
                  "text": "Política",
                  "explanation": "Da principios generales."
                },
                {
                  "id": "c",
                  "text": "Plan",
                  "explanation": "Organiza acciones y plazos."
                },
                {
                  "id": "d",
                  "text": "Informe",
                  "explanation": "Presenta resultados."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q3",
              "question": "¿Qué tipo de documento ofrece recomendaciones y buenas prácticas?",
              "options": [
                {
                  "id": "a",
                  "text": "Política",
                  "explanation": "Es de obligado cumplimiento."
                },
                {
                  "id": "b",
                  "text": "Norma",
                  "explanation": "Es de obligado cumplimiento."
                },
                {
                  "id": "c",
                  "text": "Estándar",
                  "explanation": "Fija requisitos concretos obligatorios."
                },
                {
                  "id": "d",
                  "text": "Guía",
                  "explanation": "Correcto. Orienta y recomienda; no es obligatoria."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q4",
              "question": "¿Qué base de datos contiene información de activos tecnológicos y sus relaciones?",
              "options": [
                {
                  "id": "a",
                  "text": "LDAP",
                  "explanation": "Es un protocolo de directorio."
                },
                {
                  "id": "b",
                  "text": "SQL",
                  "explanation": "Es un lenguaje de consulta."
                },
                {
                  "id": "c",
                  "text": "SIEM",
                  "explanation": "Gestiona eventos de seguridad."
                },
                {
                  "id": "d",
                  "text": "CMDB",
                  "explanation": "Correcto. Configuration Management Database: activos y sus relaciones."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q5",
              "question": "¿Qué documento lista los controles aplicables y su estado de implementación?",
              "options": [
                {
                  "id": "a",
                  "text": "SoA",
                  "explanation": "Correcto. Statement of Applicability: la declaración de aplicabilidad de la ISO 27001."
                },
                {
                  "id": "b",
                  "text": "Plan CAPA",
                  "explanation": "Recoge acciones correctivas y preventivas."
                },
                {
                  "id": "c",
                  "text": "Plan estratégico",
                  "explanation": "Marca objetivos a largo plazo."
                },
                {
                  "id": "d",
                  "text": "KPI",
                  "explanation": "Es un indicador."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q6",
              "question": "¿Qué análisis identifica las diferencias entre la situación actual y los requisitos normativos?",
              "options": [
                {
                  "id": "a",
                  "text": "Auditoría",
                  "explanation": "Comprueba el cumplimiento con evidencias; el análisis de diferencias es el gap analysis."
                },
                {
                  "id": "b",
                  "text": "Monitoreo",
                  "explanation": "Vigila de forma continua."
                },
                {
                  "id": "c",
                  "text": "Gap analysis",
                  "explanation": "Correcto. Compara dónde estás con dónde deberías estar."
                },
                {
                  "id": "d",
                  "text": "Benchmarking",
                  "explanation": "Compara con otras organizaciones."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q7",
              "question": "¿Qué herramienta de mejora continua se basa en las fases Plan-Do-Check-Act?",
              "options": [
                {
                  "id": "a",
                  "text": "ROI",
                  "explanation": "Es el retorno de la inversión."
                },
                {
                  "id": "b",
                  "text": "CAPA",
                  "explanation": "Son acciones correctivas y preventivas."
                },
                {
                  "id": "c",
                  "text": "CMDB",
                  "explanation": "Es una base de datos de activos."
                },
                {
                  "id": "d",
                  "text": "PDCA",
                  "explanation": "Correcto. Planificar, Hacer, Verificar y Actuar: el ciclo de Deming."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q8",
              "question": "¿Qué tipo de indicador mide el rendimiento de los controles de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "ROI",
                  "explanation": "Mide la rentabilidad."
                },
                {
                  "id": "b",
                  "text": "SLA",
                  "explanation": "Es un acuerdo de servicio."
                },
                {
                  "id": "c",
                  "text": "KRI",
                  "explanation": "Mide el riesgo, no el rendimiento."
                },
                {
                  "id": "d",
                  "text": "KPI",
                  "explanation": "Correcto. Key Performance Indicator: mide si los controles funcionan bien."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q9",
              "question": "¿Qué tipo de acción busca evitar la aparición futura de incidentes?",
              "options": [
                {
                  "id": "a",
                  "text": "Preventiva",
                  "explanation": "Correcto. Actúa antes de que ocurra el problema."
                },
                {
                  "id": "b",
                  "text": "Correctiva",
                  "explanation": "Elimina la causa de algo que ya ha ocurrido."
                },
                {
                  "id": "c",
                  "text": "Reactiva",
                  "explanation": "Responde cuando ya ha ocurrido."
                },
                {
                  "id": "d",
                  "text": "Documental",
                  "explanation": "Solo deja constancia por escrito."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q10",
              "question": "¿Qué tipo de iniciativa genera beneficios inmediatos y de rápida ejecución?",
              "options": [
                {
                  "id": "a",
                  "text": "Quick win",
                  "explanation": "Correcto. Es una mejora rápida, con poco esfuerzo y resultado inmediato."
                },
                {
                  "id": "b",
                  "text": "Estratégica",
                  "explanation": "Da resultados a largo plazo."
                },
                {
                  "id": "c",
                  "text": "Preventiva",
                  "explanation": "Evita incidentes, pero no implica rapidez."
                },
                {
                  "id": "d",
                  "text": "Planificada",
                  "explanation": "Solo indica que está programada."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q11",
              "question": "¿Qué herramienta permite generar automáticamente informes de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "CMDB",
                  "explanation": "Guarda activos y relaciones."
                },
                {
                  "id": "b",
                  "text": "VPN",
                  "explanation": "Crea un túnel cifrado."
                },
                {
                  "id": "c",
                  "text": "LDAP",
                  "explanation": "Es un protocolo de directorio."
                },
                {
                  "id": "d",
                  "text": "SIEM",
                  "explanation": "Correcto. Reúne los eventos y genera informes y alertas."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q12",
              "question": "¿Qué plataforma integra documentación, flujos de trabajo y auditoría?",
              "options": [
                {
                  "id": "a",
                  "text": "SIEM",
                  "explanation": "Analiza eventos, no gestiona flujos de trabajo documentales."
                },
                {
                  "id": "b",
                  "text": "DHCP",
                  "explanation": "Asigna direcciones IP."
                },
                {
                  "id": "c",
                  "text": "ITSM",
                  "explanation": "Correcto. IT Service Management: gestiona servicios, tickets y registros, como ServiceNow."
                },
                {
                  "id": "d",
                  "text": "VPN",
                  "explanation": "Crea un túnel cifrado."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q13",
              "question": "¿Qué ciclo operativo de mejora continua utiliza indicadores KPI/KRI?",
              "options": [
                {
                  "id": "a",
                  "text": "ROI",
                  "explanation": "Es el retorno de la inversión."
                },
                {
                  "id": "b",
                  "text": "SWOT",
                  "explanation": "Es el análisis DAFO."
                },
                {
                  "id": "c",
                  "text": "RACI",
                  "explanation": "Es una matriz de responsabilidades."
                },
                {
                  "id": "d",
                  "text": "PDCA",
                  "explanation": "Correcto. En la fase Check se revisan los indicadores para decidir mejoras."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q14",
              "question": "¿Qué herramienta facilita la colaboración documental con control de versiones?",
              "options": [
                {
                  "id": "a",
                  "text": "SIEM",
                  "explanation": "Analiza eventos de seguridad."
                },
                {
                  "id": "b",
                  "text": "Proxy",
                  "explanation": "Es un intermediario de red."
                },
                {
                  "id": "c",
                  "text": "VPN",
                  "explanation": "Crea un túnel cifrado."
                },
                {
                  "id": "d",
                  "text": "Wiki corporativa",
                  "explanation": "Correcto. Permite editar entre varios y ver el historial de cambios."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q15",
              "question": "¿Qué plan define las acciones de seguridad a corto, medio y largo plazo?",
              "options": [
                {
                  "id": "a",
                  "text": "Política de acceso",
                  "explanation": "Define quién puede acceder y a qué."
                },
                {
                  "id": "b",
                  "text": "Roadmap de seguridad",
                  "explanation": "Correcto. Ordena en el tiempo las acciones y prioridades de seguridad."
                },
                {
                  "id": "c",
                  "text": "Plan de continuidad",
                  "explanation": "Define cómo seguir funcionando tras un desastre."
                },
                {
                  "id": "d",
                  "text": "CMDB",
                  "explanation": "Es una base de datos de activos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SSRS UT7"
            },
            {
              "id": "ssrs-ut7-q16",
              "question": "¿Cuál es el objetivo principal de la gestión de incidentes de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Buscar culpables dentro de la empresa",
                  "explanation": "No es el objetivo; se buscan causas para mejorar."
                },
                {
                  "id": "b",
                  "text": "Contener, erradicar y recuperar servicios minimizando el impacto",
                  "explanation": "Correcto. Volver a la normalidad cuanto antes y con el menor daño."
                },
                {
                  "id": "c",
                  "text": "Evitar que existan incidentes",
                  "explanation": "Eso es prevención; la gestión actúa cuando ya han ocurrido."
                },
                {
                  "id": "d",
                  "text": "Comprar más hardware",
                  "explanation": "No es su objetivo."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut7-q17",
              "question": "¿Cuál es la primera fase del ciclo de respuesta a incidentes según NIST?",
              "options": [
                {
                  "id": "a",
                  "text": "Contención",
                  "explanation": "Es posterior: se hace una vez detectado el incidente."
                },
                {
                  "id": "b",
                  "text": "Detección y análisis",
                  "explanation": "Es la segunda fase."
                },
                {
                  "id": "c",
                  "text": "Preparación",
                  "explanation": "Correcto. Antes del incidente: equipo, herramientas, procedimientos y formación."
                },
                {
                  "id": "d",
                  "text": "Lecciones aprendidas",
                  "explanation": "Es la última fase."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "ssrs-ut7-q18",
              "question": "¿Qué actividad se realiza en la fase de lecciones aprendidas?",
              "options": [
                {
                  "id": "a",
                  "text": "Aislar el equipo infectado",
                  "explanation": "Eso es contención."
                },
                {
                  "id": "b",
                  "text": "Eliminar el malware",
                  "explanation": "Eso es erradicación."
                },
                {
                  "id": "c",
                  "text": "Restaurar los backups",
                  "explanation": "Eso es recuperación."
                },
                {
                  "id": "d",
                  "text": "Analizar causas, fallos y mejoras en controles y procesos",
                  "explanation": "Correcto. Sirve para que no vuelva a pasar y alimenta el plan de mejora."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        }
      ]
    },
    {
      "id": "fdh",
      "name": "Fundamentos del Hardware",
      "finalExamSize": 30,
      "units": [
        {
          "id": "ut1",
          "title": "Unidad 1",
          "questions": [
            {
              "id": "fdh-ut1-q1",
              "question": "¿Qué arquitectura utiliza un único bus para instrucciones y datos?",
              "options": [
                {
                  "id": "a",
                  "text": "ARM",
                  "explanation": "Es una familia de procesadores RISC, no define un bus único."
                },
                {
                  "id": "b",
                  "text": "Harvard",
                  "explanation": "Es justo la contraria: usa buses separados para instrucciones y datos."
                },
                {
                  "id": "c",
                  "text": "Von Neumann",
                  "explanation": "Correcto. Instrucciones y datos comparten la misma memoria y el mismo bus."
                },
                {
                  "id": "d",
                  "text": "RISC",
                  "explanation": "Es un tipo de juego de instrucciones (reducido), no una organización de buses."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q2",
              "question": "¿Qué arquitectura separa físicamente el bus de datos y el de instrucciones?",
              "options": [
                {
                  "id": "a",
                  "text": "Von Neumann",
                  "explanation": "Usa un único bus compartido para instrucciones y datos."
                },
                {
                  "id": "b",
                  "text": "RISC",
                  "explanation": "Se refiere a instrucciones simples y reducidas, no a los buses."
                },
                {
                  "id": "c",
                  "text": "CISC",
                  "explanation": "Se refiere a instrucciones complejas, no a los buses."
                },
                {
                  "id": "d",
                  "text": "Harvard",
                  "explanation": "Correcto. Tiene memorias y buses independientes, así puede leer instrucción y dato a la vez."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q3",
              "question": "¿Qué componente ejecuta instrucciones y coordina el funcionamiento global?",
              "options": [
                {
                  "id": "a",
                  "text": "HDD",
                  "explanation": "Solo guarda datos de forma permanente."
                },
                {
                  "id": "b",
                  "text": "CPU",
                  "explanation": "Correcto. Es el procesador: ejecuta las instrucciones y coordina al resto de componentes."
                },
                {
                  "id": "c",
                  "text": "Chipset",
                  "explanation": "Gestiona la comunicación entre componentes de la placa, pero no ejecuta los programas."
                },
                {
                  "id": "d",
                  "text": "RAM",
                  "explanation": "Guarda temporalmente lo que se está usando, pero no ejecuta nada."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q4",
              "question": "¿Qué elemento de la CPU realiza operaciones matemáticas y lógicas?",
              "options": [
                {
                  "id": "a",
                  "text": "Caché",
                  "explanation": "Memoria rápida que guarda los datos más usados, no hace cálculos."
                },
                {
                  "id": "b",
                  "text": "Unidad de Control",
                  "explanation": "Interpreta las instrucciones y dirige al resto, pero no calcula."
                },
                {
                  "id": "c",
                  "text": "ALU",
                  "explanation": "Correcto. Es la Unidad Aritmético-Lógica: sumas, restas, comparaciones, AND, OR..."
                },
                {
                  "id": "d",
                  "text": "Registros",
                  "explanation": "Son pequeñas memorias internas que guardan los datos de la operación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q5",
              "question": "¿Qué memoria es volátil y almacena datos temporalmente?",
              "options": [
                {
                  "id": "a",
                  "text": "ROM",
                  "explanation": "No es volátil: conserva su contenido sin corriente."
                },
                {
                  "id": "b",
                  "text": "RAM",
                  "explanation": "Correcto. Es la memoria principal de trabajo y se borra al apagar el equipo."
                },
                {
                  "id": "c",
                  "text": "Caché",
                  "explanation": "También es volátil, pero su función es acelerar el acceso de la CPU; la memoria de trabajo es la RAM."
                },
                {
                  "id": "d",
                  "text": "Virtual",
                  "explanation": "Es espacio de disco usado como ampliación de la RAM, no una memoria física volátil."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q6",
              "question": "¿Qué memoria contiene el firmware inicial de un sistema?",
              "options": [
                {
                  "id": "a",
                  "text": "RAM",
                  "explanation": "Se vacía al apagar, así que no puede conservar el firmware."
                },
                {
                  "id": "b",
                  "text": "Caché",
                  "explanation": "Es volátil y solo acelera el acceso de la CPU a los datos."
                },
                {
                  "id": "c",
                  "text": "ROM",
                  "explanation": "Correcto. Es una memoria no volátil que guarda el firmware de arranque (hoy suele ser flash)."
                },
                {
                  "id": "d",
                  "text": "Virtual",
                  "explanation": "Es espacio de disco que usa el sistema operativo ya arrancado."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q7",
              "question": "¿Qué dispositivo de almacenamiento no tiene partes móviles?",
              "options": [
                {
                  "id": "a",
                  "text": "HDD",
                  "explanation": "Tiene platos que giran y un cabezal que se mueve."
                },
                {
                  "id": "b",
                  "text": "DVD",
                  "explanation": "El disco gira dentro del lector óptico."
                },
                {
                  "id": "c",
                  "text": "Cinta magnética",
                  "explanation": "La cinta se desplaza y se enrolla para leer y escribir."
                },
                {
                  "id": "d",
                  "text": "SSD",
                  "explanation": "Correcto. Usa memoria flash, sin platos ni cabezales; por eso es rápido y resiste golpes."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q8",
              "question": "¿Qué dispositivo combina tecnología HDD con memoria flash?",
              "options": [
                {
                  "id": "a",
                  "text": "RAM",
                  "explanation": "Es memoria volátil de trabajo, no almacenamiento."
                },
                {
                  "id": "b",
                  "text": "SSHD",
                  "explanation": "Correcto. Es un disco híbrido: platos de HDD con una pequeña parte de memoria flash."
                },
                {
                  "id": "c",
                  "text": "ROM",
                  "explanation": "Es memoria de solo lectura, no un disco híbrido."
                },
                {
                  "id": "d",
                  "text": "SSD",
                  "explanation": "Solo usa memoria flash, sin platos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q9",
              "question": "¿Qué firmware clásico inicializa el hardware al arrancar un PC?",
              "options": [
                {
                  "id": "a",
                  "text": "POST",
                  "explanation": "Es la comprobación que hace la BIOS al encender, no el firmware."
                },
                {
                  "id": "b",
                  "text": "CMOS",
                  "explanation": "Es la memoria donde se guarda la configuración de la BIOS."
                },
                {
                  "id": "c",
                  "text": "BIOS",
                  "explanation": "Correcto. Es el firmware tradicional que inicializa el hardware y busca el arranque."
                },
                {
                  "id": "d",
                  "text": "UEFI",
                  "explanation": "Hace esa función, pero es el sustituto moderno, no el clásico."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q10",
              "question": "¿Qué reemplazo moderno de la BIOS permite Secure Boot y discos >2TB?",
              "options": [
                {
                  "id": "a",
                  "text": "CMOS",
                  "explanation": "Solo guarda la configuración del firmware."
                },
                {
                  "id": "b",
                  "text": "Bootloader",
                  "explanation": "Es el cargador del sistema operativo; lo lanza el firmware."
                },
                {
                  "id": "c",
                  "text": "POST",
                  "explanation": "Es la prueba inicial del hardware."
                },
                {
                  "id": "d",
                  "text": "UEFI",
                  "explanation": "Correcto. Sustituye a la BIOS, admite Secure Boot y arranca desde discos GPT de más de 2 TB."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q11",
              "question": "¿Qué prueba inicial verifica los componentes básicos del hardware?",
              "options": [
                {
                  "id": "a",
                  "text": "Hand-off",
                  "explanation": "Es el momento en que el firmware cede el control al cargador del sistema."
                },
                {
                  "id": "b",
                  "text": "POST",
                  "explanation": "Correcto. Power-On Self-Test: comprueba CPU, RAM, vídeo, etc. al encender."
                },
                {
                  "id": "c",
                  "text": "Kernel",
                  "explanation": "Es el núcleo del sistema operativo y se carga más tarde."
                },
                {
                  "id": "d",
                  "text": "CMOS",
                  "explanation": "Es la memoria de configuración, no una prueba."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q12",
              "question": "¿Qué bus transporta datos entre CPU, memoria y periféricos?",
              "options": [
                {
                  "id": "a",
                  "text": "Bus de control",
                  "explanation": "Lleva las señales de orden y sincronización (leer, escribir...)."
                },
                {
                  "id": "b",
                  "text": "Bus de direcciones",
                  "explanation": "Indica la posición de memoria o dispositivo, no lleva los datos."
                },
                {
                  "id": "c",
                  "text": "Bus PCIe",
                  "explanation": "Es un bus de expansión para tarjetas y SSD, no el bus general de datos."
                },
                {
                  "id": "d",
                  "text": "Bus de datos",
                  "explanation": "Correcto. Por él viaja la información que se lee o se escribe."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q13",
              "question": "¿Qué componente conecta todos los elementos del ordenador en un circuito principal?",
              "options": [
                {
                  "id": "a",
                  "text": "CPU",
                  "explanation": "Procesa, pero va montada en el socket de la placa base."
                },
                {
                  "id": "b",
                  "text": "HDD",
                  "explanation": "Es un disco que se conecta a la placa."
                },
                {
                  "id": "c",
                  "text": "Placa base",
                  "explanation": "Correcto. Es el circuito principal donde se conectan CPU, RAM, discos y tarjetas."
                },
                {
                  "id": "d",
                  "text": "SSD",
                  "explanation": "Es una unidad de almacenamiento que se conecta a la placa."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q14",
              "question": "¿Qué conector interno se usa para discos duros tradicionales?",
              "options": [
                {
                  "id": "a",
                  "text": "USB header",
                  "explanation": "Sirve para llevar los puertos USB al frontal de la caja."
                },
                {
                  "id": "b",
                  "text": "M.2",
                  "explanation": "Se usa para SSD en formato de tarjeta, no para discos duros."
                },
                {
                  "id": "c",
                  "text": "SATA",
                  "explanation": "Correcto. Es la conexión habitual de los HDD y SSD de 2,5 pulgadas."
                },
                {
                  "id": "d",
                  "text": "PCIe",
                  "explanation": "Se usa para tarjetas de expansión y unidades NVMe."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q15",
              "question": "¿Qué interfaz interna compacta se emplea en SSD NVMe?",
              "options": [
                {
                  "id": "a",
                  "text": "IDE",
                  "explanation": "Conexión antigua de cable ancho para discos viejos."
                },
                {
                  "id": "b",
                  "text": "SATA",
                  "explanation": "Usa cable y es más lenta; NVMe no funciona sobre SATA."
                },
                {
                  "id": "c",
                  "text": "PCIe",
                  "explanation": "Es el bus por el que viajan los datos NVMe; el conector compacto es el M.2."
                },
                {
                  "id": "d",
                  "text": "M.2",
                  "explanation": "Correcto. Es el formato compacto que se atornilla a la placa, habitual en los SSD NVMe."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q16",
              "question": "¿Qué periférico es considerado dispositivo de entrada?",
              "options": [
                {
                  "id": "a",
                  "text": "Teclado",
                  "explanation": "Correcto. Envía datos del usuario al ordenador."
                },
                {
                  "id": "b",
                  "text": "Monitor",
                  "explanation": "Es de salida: muestra la imagen."
                },
                {
                  "id": "c",
                  "text": "Altavoces",
                  "explanation": "Son de salida: reproducen sonido."
                },
                {
                  "id": "d",
                  "text": "Impresora",
                  "explanation": "Es de salida: pasa la información a papel."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q17",
              "question": "¿Qué periférico es mixto (entrada y salida)?",
              "options": [
                {
                  "id": "a",
                  "text": "Pantalla táctil",
                  "explanation": "Correcto. Muestra la imagen (salida) y recoge las pulsaciones (entrada)."
                },
                {
                  "id": "b",
                  "text": "Altavoces",
                  "explanation": "Solo son de salida."
                },
                {
                  "id": "c",
                  "text": "Ratón",
                  "explanation": "Solo es de entrada."
                },
                {
                  "id": "d",
                  "text": "Teclado",
                  "explanation": "Se considera de entrada."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q18",
              "question": "¿Qué interfaz transmite audio y vídeo digital en televisores y consolas?",
              "options": [
                {
                  "id": "a",
                  "text": "VGA",
                  "explanation": "Es analógica y solo lleva vídeo."
                },
                {
                  "id": "b",
                  "text": "HDMI",
                  "explanation": "Correcto. Lleva audio y vídeo digital por un solo cable y es el estándar en teles y consolas."
                },
                {
                  "id": "c",
                  "text": "DVI",
                  "explanation": "Está pensada para vídeo de monitores, no es la de teles y consolas."
                },
                {
                  "id": "d",
                  "text": "DisplayPort",
                  "explanation": "También lleva audio y vídeo, pero se usa sobre todo en monitores de PC."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q19",
              "question": "¿Qué interfaz se prefiere en entornos profesionales (altas resoluciones y multimonitor)?",
              "options": [
                {
                  "id": "a",
                  "text": "HDMI",
                  "explanation": "Es más propia de teles y consolas y no permite encadenar monitores como DisplayPort."
                },
                {
                  "id": "b",
                  "text": "DisplayPort",
                  "explanation": "Correcto. Da mucho ancho de banda y permite encadenar varios monitores (MST)."
                },
                {
                  "id": "c",
                  "text": "USB",
                  "explanation": "Es una conexión general de periféricos, no la interfaz de vídeo de referencia."
                },
                {
                  "id": "d",
                  "text": "VGA",
                  "explanation": "Es analógica y antigua, con peor calidad en altas resoluciones."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT1"
            },
            {
              "id": "fdh-ut1-q20",
              "question": "¿Qué tecnología inalámbrica se usa para pagos contactless?",
              "options": [
                {
                  "id": "a",
                  "text": "Bluetooth",
                  "explanation": "Conecta periféricos a unos metros; el pago contactless usa NFC."
                },
                {
                  "id": "b",
                  "text": "Wi-Fi",
                  "explanation": "Se usa para redes locales, con mucho más alcance."
                },
                {
                  "id": "c",
                  "text": "Zigbee",
                  "explanation": "Se usa en domótica y sensores de bajo consumo."
                },
                {
                  "id": "d",
                  "text": "NFC",
                  "explanation": "Correcto. Funciona a pocos centímetros, ideal para pagar acercando tarjeta o móvil."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT1"
            }
          ]
        },
        {
          "id": "ut2",
          "title": "Unidad 2",
          "questions": [
            {
              "id": "fdh-ut2-q1",
              "question": "¿Qué elemento debe conectarse siempre a tierra común para reducir ESD?",
              "options": [
                {
                  "id": "a",
                  "text": "Tapete ESD",
                  "explanation": "Correcto. El tapete antiestático se conecta a tierra para descargar la electricidad estática."
                },
                {
                  "id": "b",
                  "text": "GPU",
                  "explanation": "Es un componente que hay que proteger, no un elemento de protección."
                },
                {
                  "id": "c",
                  "text": "Ventilador",
                  "explanation": "Solo refrigera, no protege de la estática."
                },
                {
                  "id": "d",
                  "text": "Destornillador",
                  "explanation": "Es una herramienta de montaje y no se conecta a tierra."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q2",
              "question": "¿Qué herramienta comprueba la continuidad de la pulsera ESD?",
              "options": [
                {
                  "id": "a",
                  "text": "Tarjeta POST",
                  "explanation": "Muestra códigos de error del arranque de la placa."
                },
                {
                  "id": "b",
                  "text": "Tester de continuidad",
                  "explanation": "Correcto. Comprueba que la pulsera hace buen contacto y descarga a tierra."
                },
                {
                  "id": "c",
                  "text": "Cámara térmica",
                  "explanation": "Detecta zonas calientes, no continuidad eléctrica."
                },
                {
                  "id": "d",
                  "text": "PSU tester",
                  "explanation": "Comprueba los voltajes de la fuente de alimentación."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q3",
              "question": "¿Qué rango de humedad relativa (RH) se recomienda para reducir ESD?",
              "options": [
                {
                  "id": "a",
                  "text": "10-20%",
                  "explanation": "Un aire tan seco favorece que se acumule electricidad estática."
                },
                {
                  "id": "b",
                  "text": "30-60%",
                  "explanation": "Correcto. Con una humedad media la carga estática se disipa mejor y no hay condensación."
                },
                {
                  "id": "c",
                  "text": "70-90%",
                  "explanation": "Demasiada humedad provoca condensación y corrosión en los componentes."
                },
                {
                  "id": "d",
                  "text": "0%",
                  "explanation": "Sin humedad el riesgo de descargas electrostáticas es máximo."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q4",
              "question": "¿Qué consumible es esencial para limpiar CPU y disipador antes de aplicar pasta térmica?",
              "options": [
                {
                  "id": "a",
                  "text": "Agua destilada",
                  "explanation": "No disuelve bien la pasta y tarda en secarse."
                },
                {
                  "id": "b",
                  "text": "Silicona térmica",
                  "explanation": "Es material para transmitir calor, no para limpiar."
                },
                {
                  "id": "c",
                  "text": "Limpiador multiusos",
                  "explanation": "Deja residuos y puede dañar los componentes."
                },
                {
                  "id": "d",
                  "text": "Alcohol isopropílico 99%",
                  "explanation": "Correcto. Quita la pasta vieja, se evapora rápido y no deja residuos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q5",
              "question": "¿Qué herramienta verifica voltajes de la PSU sin cargar el sistema?",
              "options": [
                {
                  "id": "a",
                  "text": "Cámara térmica",
                  "explanation": "Mide temperatura, no voltaje."
                },
                {
                  "id": "b",
                  "text": "PSU tester",
                  "explanation": "Correcto. Se conecta a la fuente y muestra los voltajes sin montar el equipo."
                },
                {
                  "id": "c",
                  "text": "Multímetro",
                  "explanation": "Mide voltajes, pero es de uso general; la herramienta específica para la fuente es el PSU tester."
                },
                {
                  "id": "d",
                  "text": "Tarjeta POST",
                  "explanation": "Necesita la placa encendida y da códigos de arranque."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q6",
              "question": "¿Qué comando de Linux lista discos y particiones detectadas?",
              "options": [
                {
                  "id": "a",
                  "text": "top",
                  "explanation": "Muestra los procesos y el uso de CPU y memoria."
                },
                {
                  "id": "b",
                  "text": "lsblk",
                  "explanation": "Correcto. Lista los dispositivos de bloque: discos, particiones y puntos de montaje."
                },
                {
                  "id": "c",
                  "text": "ifconfig",
                  "explanation": "Muestra y configura las interfaces de red."
                },
                {
                  "id": "d",
                  "text": "pwd",
                  "explanation": "Muestra la carpeta en la que estás."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q7",
              "question": "¿Qué checklist asegura la compatibilidad entre CPU, RAM, GPU y PSU?",
              "options": [
                {
                  "id": "a",
                  "text": "Plan de mantenimiento",
                  "explanation": "Organiza revisiones y limpiezas posteriores al montaje."
                },
                {
                  "id": "b",
                  "text": "Lista de compras",
                  "explanation": "Solo dice qué comprar, no si encaja entre sí."
                },
                {
                  "id": "c",
                  "text": "Registro de incidencias",
                  "explanation": "Recoge los problemas que han ocurrido."
                },
                {
                  "id": "d",
                  "text": "Checklist de compatibilidad",
                  "explanation": "Correcto. Revisa socket, tipo de RAM, espacio y potencia antes de comprar o montar."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q8",
              "question": "¿Qué acción permite actualizar la BIOS en placas con CPU no reconocida?",
              "options": [
                {
                  "id": "a",
                  "text": "BIOS Flashback",
                  "explanation": "Correcto. Actualiza la BIOS desde un USB sin que la CPU tenga que funcionar."
                },
                {
                  "id": "b",
                  "text": "Instalar Windows",
                  "explanation": "Si la CPU no se reconoce, el equipo ni siquiera arranca."
                },
                {
                  "id": "c",
                  "text": "Formatear el disco",
                  "explanation": "La BIOS está en un chip de la placa, no en el disco."
                },
                {
                  "id": "d",
                  "text": "Cambiar la GPU",
                  "explanation": "La tarjeta gráfica no influye en que se reconozca la CPU."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q9",
              "question": "¿Qué paso inicial es crítico al montar una CPU en socket LGA?",
              "options": [
                {
                  "id": "a",
                  "text": "Alinear la marca triangular y asentar sin forzar",
                  "explanation": "Correcto. Así entra en la posición correcta y no se doblan los pines del socket."
                },
                {
                  "id": "b",
                  "text": "Conectar PSU",
                  "explanation": "Se conecta después, y siempre se monta sin corriente."
                },
                {
                  "id": "c",
                  "text": "Colocar pasta térmica primero",
                  "explanation": "Se aplica con la CPU ya colocada, antes del disipador."
                },
                {
                  "id": "d",
                  "text": "Instalar RAM antes de CPU",
                  "explanation": "El orden de la RAM no es lo crítico para colocar la CPU."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q10",
              "question": "¿Qué patrón de apriete se recomienda al fijar un disipador?",
              "options": [
                {
                  "id": "a",
                  "text": "Circular, tornillo a tornillo hasta el tope",
                  "explanation": "Apretar uno a uno hasta el final inclina el disipador y reparte mal la presión."
                },
                {
                  "id": "b",
                  "text": "Solo los dos tornillos superiores",
                  "explanation": "Hay que apretar todos; si no, el disipador no asienta bien."
                },
                {
                  "id": "c",
                  "text": "Cruzado",
                  "explanation": "Correcto. Se aprieta en diagonal y poco a poco para repartir la presión sobre la CPU."
                },
                {
                  "id": "d",
                  "text": "Lo más fuerte posible desde el primer tornillo",
                  "explanation": "Un apriete excesivo y desigual puede dañar la CPU o la placa."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q11",
              "question": "¿Qué ranuras se usan habitualmente para dual-channel de RAM?",
              "options": [
                {
                  "id": "a",
                  "text": "B1/C1",
                  "explanation": "Las placas domésticas de dos canales no tienen canal C."
                },
                {
                  "id": "b",
                  "text": "A1/B1",
                  "explanation": "También están en canales distintos, pero los fabricantes suelen recomendar A2/B2."
                },
                {
                  "id": "c",
                  "text": "C2/D2",
                  "explanation": "Los canales C y D son de plataformas de cuatro canales."
                },
                {
                  "id": "d",
                  "text": "A2/B2",
                  "explanation": "Correcto. Con dos módulos, la mayoría de placas recomiendan la 2.ª y la 4.ª ranura."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q12",
              "question": "¿Qué prueba se recomienda antes de montar la placa en el chasis?",
              "options": [
                {
                  "id": "a",
                  "text": "CrystalDiskMark",
                  "explanation": "Mide la velocidad de los discos con Windows ya instalado."
                },
                {
                  "id": "b",
                  "text": "Bench test",
                  "explanation": "Correcto. Se prueba fuera de la caja con lo mínimo para detectar fallos antes de montarlo todo."
                },
                {
                  "id": "c",
                  "text": "MemTest86",
                  "explanation": "Prueba a fondo la RAM, no el montaje básico."
                },
                {
                  "id": "d",
                  "text": "Cinebench",
                  "explanation": "Mide el rendimiento de la CPU con el equipo ya funcionando."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q13",
              "question": "¿Qué certificación mínima es aconsejable en PSUs para estaciones de trabajo?",
              "options": [
                {
                  "id": "a",
                  "text": "Sin certificación",
                  "explanation": "No garantiza ni eficiencia ni calidad."
                },
                {
                  "id": "b",
                  "text": "80 Plus White",
                  "explanation": "Es el nivel básico, se queda corto para una estación de trabajo."
                },
                {
                  "id": "c",
                  "text": "60 Plus",
                  "explanation": "No existe como certificación."
                },
                {
                  "id": "d",
                  "text": "80 Plus Gold",
                  "explanation": "Correcto. Asegura una eficiencia alta, adecuada para equipos con mucha carga de trabajo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q14",
              "question": "¿Qué comando de Linux muestra información de CPU y flags?",
              "options": [
                {
                  "id": "a",
                  "text": "lscpu",
                  "explanation": "Correcto. Muestra modelo, núcleos, hilos, caché y flags del procesador."
                },
                {
                  "id": "b",
                  "text": "uname -a",
                  "explanation": "Muestra la versión del kernel y la arquitectura, no los flags."
                },
                {
                  "id": "c",
                  "text": "dmesg",
                  "explanation": "Muestra los mensajes del kernel."
                },
                {
                  "id": "d",
                  "text": "lsusb",
                  "explanation": "Lista los dispositivos USB."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q15",
              "question": "¿Qué protocolo de almacenamiento optimiza discos NVMe?",
              "options": [
                {
                  "id": "a",
                  "text": "AHCI",
                  "explanation": "Es el protocolo pensado para discos SATA; limita a un SSD NVMe."
                },
                {
                  "id": "b",
                  "text": "IDE",
                  "explanation": "Es un modo antiguo para discos PATA, muy lento."
                },
                {
                  "id": "c",
                  "text": "SCSI",
                  "explanation": "Es un protocolo clásico de servidores, no el nativo de NVMe."
                },
                {
                  "id": "d",
                  "text": "NVMe",
                  "explanation": "Correcto. NVMe es el propio protocolo, diseñado para SSD por PCIe con muchas colas en paralelo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q16",
              "question": "¿Qué parámetro debe habilitarse en BIOS para usar BitLocker?",
              "options": [
                {
                  "id": "a",
                  "text": "TPM 2.0",
                  "explanation": "Correcto. BitLocker guarda sus claves de cifrado en el chip TPM."
                },
                {
                  "id": "b",
                  "text": "Virtualización (VT-x)",
                  "explanation": "Sirve para máquinas virtuales, no para BitLocker."
                },
                {
                  "id": "c",
                  "text": "Modo CSM (legacy)",
                  "explanation": "Es el modo de arranque antiguo; BitLocker funciona mejor con UEFI."
                },
                {
                  "id": "d",
                  "text": "XMP",
                  "explanation": "Es un perfil para subir la velocidad de la RAM."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q17",
              "question": "¿Qué herramienta en Linux permite actualizar firmware de forma segura?",
              "options": [
                {
                  "id": "a",
                  "text": "apt-get firmware",
                  "explanation": "No existe ese comando; apt actualiza paquetes, no el firmware."
                },
                {
                  "id": "b",
                  "text": "fwupd",
                  "explanation": "Correcto. fwupd (comando fwupdmgr) descarga e instala firmware firmado desde LVFS."
                },
                {
                  "id": "c",
                  "text": "dmidecode",
                  "explanation": "Solo muestra información del hardware y la BIOS, no actualiza nada."
                },
                {
                  "id": "d",
                  "text": "lspci",
                  "explanation": "Lista los dispositivos PCI, no actualiza firmware."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q18",
              "question": "¿Qué herramienta mide rendimiento de I/O en Linux con cargas personalizadas?",
              "options": [
                {
                  "id": "a",
                  "text": "iperf3",
                  "explanation": "Mide la velocidad de la red."
                },
                {
                  "id": "b",
                  "text": "MemTest86",
                  "explanation": "Comprueba errores en la RAM."
                },
                {
                  "id": "c",
                  "text": "fio",
                  "explanation": "Correcto. Flexible I/O Tester: simula lecturas y escrituras a medida sobre el disco."
                },
                {
                  "id": "d",
                  "text": "stress-ng",
                  "explanation": "Sirve para someter a carga el sistema, no para medir el disco con detalle."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q19",
              "question": "¿Qué herramienta mide el throughput de red entre dos hosts?",
              "options": [
                {
                  "id": "a",
                  "text": "sensors",
                  "explanation": "Muestra temperaturas y voltajes."
                },
                {
                  "id": "b",
                  "text": "fio",
                  "explanation": "Mide el rendimiento del disco, no de la red."
                },
                {
                  "id": "c",
                  "text": "iperf3",
                  "explanation": "Correcto. Un equipo hace de servidor y otro de cliente, y mide la velocidad entre ambos."
                },
                {
                  "id": "d",
                  "text": "smartctl",
                  "explanation": "Consulta el estado SMART de los discos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT2"
            },
            {
              "id": "fdh-ut2-q20",
              "question": "¿Qué documento operativo recoge procedimientos paso a paso para incidencias?",
              "options": [
                {
                  "id": "a",
                  "text": "Inventario",
                  "explanation": "Es la lista de equipos y componentes."
                },
                {
                  "id": "b",
                  "text": "Checklist de limpieza",
                  "explanation": "Solo cubre tareas de limpieza."
                },
                {
                  "id": "c",
                  "text": "Runbook",
                  "explanation": "Correcto. Es la guía paso a paso para resolver una incidencia o tarea concreta."
                },
                {
                  "id": "d",
                  "text": "Factura",
                  "explanation": "Es un documento de compra."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT2"
            }
          ]
        },
        {
          "id": "ut3",
          "title": "Unidad 3",
          "questions": [
            {
              "id": "fdh-ut3-q1",
              "question": "¿Qué tipo de software incluye procesadores de texto, hojas de cálculo y presentaciones?",
              "options": [
                {
                  "id": "a",
                  "text": "Software de sistema",
                  "explanation": "Gestiona el equipo, como el sistema operativo."
                },
                {
                  "id": "b",
                  "text": "Software de programación",
                  "explanation": "Son herramientas para crear programas, como los compiladores."
                },
                {
                  "id": "c",
                  "text": "Software ofimático",
                  "explanation": "Correcto. Son los programas de oficina, como Microsoft Office o LibreOffice."
                },
                {
                  "id": "d",
                  "text": "Firmware",
                  "explanation": "Es el software grabado en el propio hardware."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q2",
              "question": "¿Qué característica distingue al software libre?",
              "options": [
                {
                  "id": "a",
                  "text": "Permite acceso, uso, modificación y distribución del código",
                  "explanation": "Correcto. Son las libertades que definen al software libre."
                },
                {
                  "id": "b",
                  "text": "Solo para Linux",
                  "explanation": "Hay software libre para Windows, macOS y otros, como LibreOffice."
                },
                {
                  "id": "c",
                  "text": "No se puede usar sin Internet",
                  "explanation": "La conexión no tiene que ver con el tipo de licencia."
                },
                {
                  "id": "d",
                  "text": "Solo con fines comerciales",
                  "explanation": "Se puede usar para cualquier fin, comercial o no."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q3",
              "question": "¿Qué función cumple un sistema operativo?",
              "options": [
                {
                  "id": "a",
                  "text": "Servir solo para crear programas",
                  "explanation": "Eso lo hacen las herramientas de programación."
                },
                {
                  "id": "b",
                  "text": "Sustituir al firmware de la placa",
                  "explanation": "El firmware sigue siendo necesario para arrancar."
                },
                {
                  "id": "c",
                  "text": "Almacenar datos sin procesarlos",
                  "explanation": "Eso lo hace una unidad de almacenamiento."
                },
                {
                  "id": "d",
                  "text": "Gestionar hardware, software y recursos del sistema",
                  "explanation": "Correcto. Hace de intermediario entre el equipo, los programas y el usuario."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q4",
              "question": "¿Qué diferencia principal presenta una aplicación portable?",
              "options": [
                {
                  "id": "a",
                  "text": "No requiere instalación en el sistema",
                  "explanation": "Correcto. Se ejecuta directamente, por ejemplo desde un USB."
                },
                {
                  "id": "b",
                  "text": "No guarda datos en dispositivos externos",
                  "explanation": "Al contrario, suele guardar sus datos en el propio USB."
                },
                {
                  "id": "c",
                  "text": "Solo funciona como administrador",
                  "explanation": "Normalmente no necesita permisos de administrador."
                },
                {
                  "id": "d",
                  "text": "Necesita Internet",
                  "explanation": "Puede funcionar sin conexión."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q5",
              "question": "¿Qué sucede si se elimina un programa sin seguir el procedimiento adecuado?",
              "options": [
                {
                  "id": "a",
                  "text": "Pueden quedar archivos residuales que afecten al sistema",
                  "explanation": "Correcto. Quedan restos de archivos, servicios o claves de registro."
                },
                {
                  "id": "b",
                  "text": "Se restablece el SO",
                  "explanation": "El sistema operativo no se restaura por borrar un programa."
                },
                {
                  "id": "c",
                  "text": "El sistema se optimiza solo",
                  "explanation": "Los restos pueden incluso empeorar el funcionamiento."
                },
                {
                  "id": "d",
                  "text": "Se convierte en portable",
                  "explanation": "Borrar la carpeta no cambia el tipo de programa."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q6",
              "question": "¿Qué herramienta de seguridad es básica en un sistema informático?",
              "options": [
                {
                  "id": "a",
                  "text": "Compresor de archivos",
                  "explanation": "Sirve para reducir el tamaño de los archivos, no protege."
                },
                {
                  "id": "b",
                  "text": "Navegador web",
                  "explanation": "Es software de aplicación, no una herramienta de seguridad."
                },
                {
                  "id": "c",
                  "text": "Antivirus",
                  "explanation": "Correcto. Detecta y elimina malware; es la protección básica de cualquier equipo."
                },
                {
                  "id": "d",
                  "text": "Reproductor multimedia",
                  "explanation": "Sirve para ver vídeo o escuchar audio."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q7",
              "question": "¿Qué licencia implica pagar para usar el software, sin acceso al código fuente?",
              "options": [
                {
                  "id": "a",
                  "text": "Propietaria",
                  "explanation": "Correcto. El código es cerrado y el uso está limitado por la licencia del fabricante."
                },
                {
                  "id": "b",
                  "text": "GNU GPL",
                  "explanation": "Es una licencia libre, con acceso al código."
                },
                {
                  "id": "c",
                  "text": "Creative Commons",
                  "explanation": "Se usa sobre todo para obras como textos, fotos o música."
                },
                {
                  "id": "d",
                  "text": "Pública",
                  "explanation": "Permite usar el software libremente, sin esa restricción."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q8",
              "question": "¿Qué utilidad tienen las copias de seguridad de software y datos?",
              "options": [
                {
                  "id": "a",
                  "text": "Eliminar programas innecesarios",
                  "explanation": "Para eso se usa la desinstalación."
                },
                {
                  "id": "b",
                  "text": "Sustituir al antivirus",
                  "explanation": "Se complementan: la copia recupera y el antivirus protege."
                },
                {
                  "id": "c",
                  "text": "Garantizar la recuperación en caso de fallo o pérdida",
                  "explanation": "Correcto. Permiten restaurar la información si algo falla o se borra."
                },
                {
                  "id": "d",
                  "text": "Hacer portable cualquier app",
                  "explanation": "Copiar un programa no lo convierte en portable."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q9",
              "question": "¿Qué gestor de paquetes se usa en sistemas Linux?",
              "options": [
                {
                  "id": "a",
                  "text": "NTFS",
                  "explanation": "Es el sistema de archivos de Windows."
                },
                {
                  "id": "b",
                  "text": "BIOS",
                  "explanation": "Es el firmware de la placa base."
                },
                {
                  "id": "c",
                  "text": "APT",
                  "explanation": "Correcto. Es el gestor de paquetes de Debian, Ubuntu y derivadas."
                },
                {
                  "id": "d",
                  "text": "MS-DOS",
                  "explanation": "Es un sistema operativo antiguo de Microsoft."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q10",
              "question": "¿Qué información debe incluir un inventario de software?",
              "options": [
                {
                  "id": "a",
                  "text": "Documentos de texto y multimedia",
                  "explanation": "Son archivos de usuario, no software."
                },
                {
                  "id": "b",
                  "text": "Solo configuración del hardware",
                  "explanation": "Eso corresponde al inventario de hardware."
                },
                {
                  "id": "c",
                  "text": "Programas instalados y sus licencias",
                  "explanation": "Correcto. Permite controlar versiones, licencias y actualizaciones."
                },
                {
                  "id": "d",
                  "text": "Contraseñas de usuarios",
                  "explanation": "Nunca deben guardarse en un inventario."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q11",
              "question": "¿Qué son las utilidades de recuperación de datos?",
              "options": [
                {
                  "id": "a",
                  "text": "Programas que restauran archivos eliminados o dañados",
                  "explanation": "Correcto. Por ejemplo, Recuva o TestDisk."
                },
                {
                  "id": "b",
                  "text": "Gestión de redes sociales",
                  "explanation": "No tiene relación con recuperar archivos."
                },
                {
                  "id": "c",
                  "text": "Diseño de bases de datos",
                  "explanation": "Eso se hace con gestores y herramientas de bases de datos."
                },
                {
                  "id": "d",
                  "text": "Edición gráfica",
                  "explanation": "Eso son programas como GIMP o Photoshop."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q12",
              "question": "¿Qué efecto puede tener una actualización mal gestionada?",
              "options": [
                {
                  "id": "a",
                  "text": "Mejora siempre el rendimiento",
                  "explanation": "Una actualización mal hecha no garantiza mejoras; puede empeorar el sistema."
                },
                {
                  "id": "b",
                  "text": "Libera espacio en disco",
                  "explanation": "No es el efecto típico; además puede dejar restos."
                },
                {
                  "id": "c",
                  "text": "Ninguno, las actualizaciones nunca fallan",
                  "explanation": "Sí pueden fallar; por eso se prueban antes y se hace copia de seguridad."
                },
                {
                  "id": "d",
                  "text": "Incompatibilidades y fallos en el sistema",
                  "explanation": "Correcto. Puede romper drivers o programas, por eso hay que probarlas antes."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q13",
              "question": "¿Qué se debe hacer antes de instalar software en un entorno corporativo?",
              "options": [
                {
                  "id": "a",
                  "text": "Revisar compatibilidad y licencias",
                  "explanation": "Correcto. Hay que comprobar que funciona con los equipos y que se tiene licencia legal."
                },
                {
                  "id": "b",
                  "text": "Instalarlo directamente en todos los equipos",
                  "explanation": "Sin comprobarlo antes puede dar problemas en toda la empresa."
                },
                {
                  "id": "c",
                  "text": "Desactivar el antivirus",
                  "explanation": "Eso deja el equipo desprotegido; no es un paso previo correcto."
                },
                {
                  "id": "d",
                  "text": "Borrar el software anterior sin copia",
                  "explanation": "Sin copia de seguridad se pueden perder datos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q14",
              "question": "¿Qué tipo de software controla el funcionamiento del hardware básico?",
              "options": [
                {
                  "id": "a",
                  "text": "Software ofimático",
                  "explanation": "Son programas de usuario como procesadores de texto y hojas de cálculo."
                },
                {
                  "id": "b",
                  "text": "Firmware",
                  "explanation": "Correcto. Va grabado en el propio hardware (por ejemplo la BIOS/UEFI) y lo controla a bajo nivel."
                },
                {
                  "id": "c",
                  "text": "Software multimedia",
                  "explanation": "Sirve para editar audio, vídeo o imagen."
                },
                {
                  "id": "d",
                  "text": "Aplicación portable",
                  "explanation": "Es un programa que funciona sin instalarse, no controla el hardware."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q15",
              "question": "¿Qué diferencia hay entre software de aplicación y de sistema?",
              "options": [
                {
                  "id": "a",
                  "text": "Hacen lo mismo",
                  "explanation": "Tienen funciones distintas."
                },
                {
                  "id": "b",
                  "text": "El de sistema solo incluye antivirus",
                  "explanation": "Incluye sistema operativo, drivers y utilidades."
                },
                {
                  "id": "c",
                  "text": "El de aplicación sustituye al firmware",
                  "explanation": "Una aplicación no puede hacer la función del firmware."
                },
                {
                  "id": "d",
                  "text": "El primero satisface necesidades del usuario y el segundo gestiona el hardware",
                  "explanation": "Correcto. Word es de aplicación; Windows es de sistema."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q16",
              "question": "¿Qué riesgo implica usar software sin licencia?",
              "options": [
                {
                  "id": "a",
                  "text": "Vulneración legal y riesgos de seguridad",
                  "explanation": "Correcto. Puede traer sanciones y malware, y no recibe soporte."
                },
                {
                  "id": "b",
                  "text": "Backups más rápidos",
                  "explanation": "No influye en las copias de seguridad."
                },
                {
                  "id": "c",
                  "text": "Mayor optimización",
                  "explanation": "No mejora el rendimiento."
                },
                {
                  "id": "d",
                  "text": "Actualizaciones automáticas",
                  "explanation": "Es al revés: suele quedarse sin actualizaciones."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q17",
              "question": "¿Qué utilidad tiene un antivirus?",
              "options": [
                {
                  "id": "a",
                  "text": "Crear presentaciones",
                  "explanation": "Eso lo hace PowerPoint o Impress."
                },
                {
                  "id": "b",
                  "text": "Detectar y eliminar malware",
                  "explanation": "Correcto. Analiza archivos y procesos para encontrar programas maliciosos."
                },
                {
                  "id": "c",
                  "text": "Gestionar hojas de cálculo",
                  "explanation": "Eso lo hace Excel o Calc."
                },
                {
                  "id": "d",
                  "text": "Optimizar la red",
                  "explanation": "No mejora la velocidad de la red."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q18",
              "question": "¿Qué tipo de software se emplea para edición multimedia?",
              "options": [
                {
                  "id": "a",
                  "text": "Programas de audio, vídeo e imagen",
                  "explanation": "Correcto. Por ejemplo, Audacity, DaVinci Resolve o GIMP."
                },
                {
                  "id": "b",
                  "text": "Gestores de BBDD",
                  "explanation": "Organizan y consultan datos."
                },
                {
                  "id": "c",
                  "text": "Firmware",
                  "explanation": "Controla el hardware a bajo nivel."
                },
                {
                  "id": "d",
                  "text": "Procesadores de texto",
                  "explanation": "Sirven para redactar documentos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q19",
              "question": "¿Qué función cumple la documentación técnica de un software?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituir la licencia del programa",
                  "explanation": "La documentación no da derecho de uso; eso es la licencia."
                },
                {
                  "id": "b",
                  "text": "Acelerar el programa",
                  "explanation": "La documentación no influye en el rendimiento."
                },
                {
                  "id": "c",
                  "text": "Facilitar instalación, uso y resolución de problemas",
                  "explanation": "Correcto. Explica cómo instalarlo, usarlo y solucionar fallos."
                },
                {
                  "id": "d",
                  "text": "Proteger el equipo frente a malware",
                  "explanation": "Eso es tarea del antivirus."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT3"
            },
            {
              "id": "fdh-ut3-q20",
              "question": "¿Qué se consigue con herramientas de optimización del sistema?",
              "options": [
                {
                  "id": "a",
                  "text": "Mejorar rendimiento y estabilidad del equipo",
                  "explanation": "Correcto. Limpian temporales, controlan el inicio y ordenan el disco."
                },
                {
                  "id": "b",
                  "text": "Sustituir el software propietario",
                  "explanation": "No reemplazan otros programas."
                },
                {
                  "id": "c",
                  "text": "Aumentar el tamaño físico del disco",
                  "explanation": "Pueden liberar espacio, pero la capacidad física no cambia."
                },
                {
                  "id": "d",
                  "text": "Desinstalar todo a la vez",
                  "explanation": "No es su objetivo y dejaría el equipo sin programas."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT3"
            }
          ]
        },
        {
          "id": "ut4",
          "title": "Unidad 4",
          "questions": [
            {
              "id": "fdh-ut4-q1",
              "question": "¿Qué es una instalación tradicional de un sistema operativo?",
              "options": [
                {
                  "id": "a",
                  "text": "Aplicar una imagen WIM",
                  "explanation": "Es un despliegue por imagen ya preparada."
                },
                {
                  "id": "b",
                  "text": "Clonar con partclone",
                  "explanation": "Copia particiones ya hechas, no instala desde cero."
                },
                {
                  "id": "c",
                  "text": "Usar PXE",
                  "explanation": "Es un arranque por red, propio de despliegues."
                },
                {
                  "id": "d",
                  "text": "Ejecutar el instalador y configurar manual o automáticamente",
                  "explanation": "Correcto. Se arranca el instalador y se siguen los pasos, a mano o con respuestas preparadas."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q2",
              "question": "¿Qué es una 'golden image'?",
              "options": [
                {
                  "id": "a",
                  "text": "Un gestor de arranque",
                  "explanation": "Eso es GRUB2 o Windows Boot Manager."
                },
                {
                  "id": "b",
                  "text": "Un snapshot de RAM",
                  "explanation": "No es una captura de la memoria, sino de un sistema preparado."
                },
                {
                  "id": "c",
                  "text": "Un archivo de logs",
                  "explanation": "Los logs registran eventos, no sirven para desplegar."
                },
                {
                  "id": "d",
                  "text": "Imagen maestra optimizada para desplegar en múltiples equipos",
                  "explanation": "Correcto. Se prepara una vez y sirve de modelo para todos los equipos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q3",
              "question": "¿Qué ventaja principal ofrece la clonación frente a la instalación manual?",
              "options": [
                {
                  "id": "a",
                  "text": "Personalización extrema",
                  "explanation": "Es al revés: todos los equipos quedan iguales."
                },
                {
                  "id": "b",
                  "text": "Rapidez y homogeneidad en el despliegue",
                  "explanation": "Correcto. Todos los equipos quedan iguales y en mucho menos tiempo."
                },
                {
                  "id": "c",
                  "text": "Menor consumo eléctrico",
                  "explanation": "No es el motivo para clonar."
                },
                {
                  "id": "d",
                  "text": "Detecta siempre hardware nuevo",
                  "explanation": "Con hardware distinto pueden faltar drivers."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q4",
              "question": "¿Qué herramienta de Windows generaliza una instalación antes de crear una imagen?",
              "options": [
                {
                  "id": "a",
                  "text": "MDT",
                  "explanation": "Automatiza despliegues, pero la generalización la hace Sysprep."
                },
                {
                  "id": "b",
                  "text": "DISM",
                  "explanation": "Captura, aplica y modifica imágenes, pero no generaliza el sistema."
                },
                {
                  "id": "c",
                  "text": "Rufus",
                  "explanation": "Crea memorias USB de arranque."
                },
                {
                  "id": "d",
                  "text": "Sysprep",
                  "explanation": "Correcto. Quita los datos únicos del equipo, como el SID, con la opción /generalize."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q5",
              "question": "¿Qué comando de Windows permite capturar una imagen en formato WIM?",
              "options": [
                {
                  "id": "a",
                  "text": "sysprep /generalize",
                  "explanation": "Sysprep prepara (generaliza) el sistema, pero no captura la imagen."
                },
                {
                  "id": "b",
                  "text": "bcdboot",
                  "explanation": "Restaura los archivos de arranque, no crea imágenes."
                },
                {
                  "id": "c",
                  "text": "diskpart",
                  "explanation": "Gestiona discos y particiones, no captura imágenes."
                },
                {
                  "id": "d",
                  "text": "DISM /Capture-Image",
                  "explanation": "Correcto. DISM captura la partición en un archivo .wim."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q6",
              "question": "¿Qué utilidad de Linux permite clonar únicamente los bloques utilizados de una partición?",
              "options": [
                {
                  "id": "a",
                  "text": "Partclone",
                  "explanation": "Correcto. Solo copia los bloques usados, así la imagen ocupa menos y se hace antes."
                },
                {
                  "id": "b",
                  "text": "dd",
                  "explanation": "dd copia bit a bit todo el disco, incluido el espacio vacío."
                },
                {
                  "id": "c",
                  "text": "fdisk",
                  "explanation": "Sirve para crear y borrar particiones, no para clonar."
                },
                {
                  "id": "d",
                  "text": "rsync",
                  "explanation": "Sincroniza archivos, no clona particiones a nivel de bloque."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q7",
              "question": "¿Qué formato de particionado se asocia de forma nativa a UEFI?",
              "options": [
                {
                  "id": "a",
                  "text": "NTFS",
                  "explanation": "Es un sistema de archivos, no una tabla de particiones."
                },
                {
                  "id": "b",
                  "text": "MBR",
                  "explanation": "Es el formato antiguo, asociado a la BIOS."
                },
                {
                  "id": "c",
                  "text": "EXT4",
                  "explanation": "Es un sistema de archivos de Linux."
                },
                {
                  "id": "d",
                  "text": "GPT",
                  "explanation": "Correcto. Es la tabla de particiones de UEFI: más de 2 TB y hasta 128 particiones en Windows."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q8",
              "question": "¿Qué es Secure Boot en un firmware UEFI?",
              "options": [
                {
                  "id": "a",
                  "text": "Backup en nube",
                  "explanation": "No hace copias de seguridad."
                },
                {
                  "id": "b",
                  "text": "Configuración de RAID",
                  "explanation": "El RAID se configura aparte, en la controladora o el sistema."
                },
                {
                  "id": "c",
                  "text": "Activación de licencias",
                  "explanation": "No tiene relación con las licencias de Windows."
                },
                {
                  "id": "d",
                  "text": "Verificación de firmas digitales de arranque",
                  "explanation": "Correcto. Solo deja arrancar software firmado y de confianza."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q9",
              "question": "¿Qué comando de Linux crea un USB arrancable a partir de una ISO híbrida?",
              "options": [
                {
                  "id": "a",
                  "text": "mkfs",
                  "explanation": "Formatea una partición con un sistema de archivos."
                },
                {
                  "id": "b",
                  "text": "rsync",
                  "explanation": "Sincroniza archivos y carpetas."
                },
                {
                  "id": "c",
                  "text": "cp",
                  "explanation": "Se usa para copiar archivos; la herramienta de referencia para grabar la ISO es dd."
                },
                {
                  "id": "d",
                  "text": "dd",
                  "explanation": "Correcto. Copia la ISO bloque a bloque en el USB, por ejemplo dd if=imagen.iso of=/dev/sdX."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q10",
              "question": "¿Qué gestor de arranque se usa comúnmente en Linux moderno?",
              "options": [
                {
                  "id": "a",
                  "text": "GRUB2",
                  "explanation": "Correcto. Es el gestor por defecto en la mayoría de distribuciones."
                },
                {
                  "id": "b",
                  "text": "LILO",
                  "explanation": "Es un gestor de Linux antiguo y ya abandonado."
                },
                {
                  "id": "c",
                  "text": "NTLDR",
                  "explanation": "Es el cargador antiguo de Windows XP."
                },
                {
                  "id": "d",
                  "text": "SYSLINUX",
                  "explanation": "Es ligero y se usa sobre todo en USB y medios de instalación."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q11",
              "question": "¿Qué protocolo permite arrancar un equipo por red para desplegar un SO?",
              "options": [
                {
                  "id": "a",
                  "text": "PXE",
                  "explanation": "Correcto. El equipo arranca desde la tarjeta de red usando DHCP y TFTP."
                },
                {
                  "id": "b",
                  "text": "DNS",
                  "explanation": "Traduce nombres a direcciones IP."
                },
                {
                  "id": "c",
                  "text": "FTP",
                  "explanation": "Transfiere archivos, pero no arranca equipos."
                },
                {
                  "id": "d",
                  "text": "SMB",
                  "explanation": "Comparte archivos e impresoras en red."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q12",
              "question": "¿Qué herramienta de Windows restaura el gestor de arranque con el comando 'bcdboot'?",
              "options": [
                {
                  "id": "a",
                  "text": "diskpart",
                  "explanation": "Gestiona discos y particiones."
                },
                {
                  "id": "b",
                  "text": "bootrec /fixboot",
                  "explanation": "También repara el arranque, pero escribe el sector de arranque y es otro comando."
                },
                {
                  "id": "c",
                  "text": "bcdboot",
                  "explanation": "Correcto. Copia los archivos de arranque y crea de nuevo el almacén BCD."
                },
                {
                  "id": "d",
                  "text": "sysprep",
                  "explanation": "Generaliza Windows antes de capturar una imagen."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q13",
              "question": "¿Qué herramienta de Linux se usa para crear y gestionar volúmenes lógicos?",
              "options": [
                {
                  "id": "a",
                  "text": "mdadm",
                  "explanation": "Gestiona RAID por software, no volúmenes lógicos."
                },
                {
                  "id": "b",
                  "text": "LVM",
                  "explanation": "Correcto. LVM agrupa discos y crea volúmenes lógicos que se pueden ampliar o reducir."
                },
                {
                  "id": "c",
                  "text": "GRUB",
                  "explanation": "Es el gestor de arranque."
                },
                {
                  "id": "d",
                  "text": "mkfs",
                  "explanation": "Da formato a una partición, no gestiona volúmenes."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q14",
              "question": "¿Qué utilidad de Linux gestiona arreglos RAID por software?",
              "options": [
                {
                  "id": "a",
                  "text": "mdadm",
                  "explanation": "Correcto. Crea, supervisa y repara RAID por software en Linux."
                },
                {
                  "id": "b",
                  "text": "parted",
                  "explanation": "Crea y modifica particiones."
                },
                {
                  "id": "c",
                  "text": "fsarchiver",
                  "explanation": "Guarda y restaura sistemas de archivos."
                },
                {
                  "id": "d",
                  "text": "tune2fs",
                  "explanation": "Ajusta parámetros de sistemas ext2/ext3/ext4."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q15",
              "question": "¿Qué formato de Microsoft soporta múltiples imágenes en un solo archivo y compresión?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO",
                  "explanation": "Es una imagen de disco óptico, no guarda varias imágenes de sistema."
                },
                {
                  "id": "b",
                  "text": "VHD",
                  "explanation": "Es un disco virtual; contiene un único disco."
                },
                {
                  "id": "c",
                  "text": "WIM",
                  "explanation": "Correcto. Windows Imaging Format guarda varias imágenes en un archivo y las comprime."
                },
                {
                  "id": "d",
                  "text": "IMG",
                  "explanation": "Es una copia en bruto de un disco, sin compresión."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q16",
              "question": "¿Qué técnica asegura que una imagen no esté corrupta tras transferirse?",
              "options": [
                {
                  "id": "a",
                  "text": "Crear snapshot",
                  "explanation": "Guarda un estado, pero no verifica la copia."
                },
                {
                  "id": "b",
                  "text": "Verificación de hash (SHA256)",
                  "explanation": "Correcto. Si el hash coincide con el original, el archivo ha llegado íntegro."
                },
                {
                  "id": "c",
                  "text": "Reiniciar tras copiar",
                  "explanation": "No comprueba el contenido del archivo."
                },
                {
                  "id": "d",
                  "text": "Guardar en DVD",
                  "explanation": "Solo cambia el soporte, no comprueba nada."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q17",
              "question": "¿Qué técnica de Linux captura una instantánea del sistema de archivos para clonación consistente?",
              "options": [
                {
                  "id": "a",
                  "text": "dd",
                  "explanation": "Copia bloques, pero si el sistema está en uso la copia puede quedar inconsistente."
                },
                {
                  "id": "b",
                  "text": "Secure Boot",
                  "explanation": "Verifica firmas en el arranque, no hace instantáneas."
                },
                {
                  "id": "c",
                  "text": "Snapshot LVM o btrfs",
                  "explanation": "Correcto. Congela el estado en un instante y permite copiarlo sin cambios a medias."
                },
                {
                  "id": "d",
                  "text": "wbadmin",
                  "explanation": "Es la herramienta de copias de Windows."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q18",
              "question": "¿Qué comando de Windows permite realizar copias de seguridad de volúmenes críticos ('wbadmin')?",
              "options": [
                {
                  "id": "a",
                  "text": "robocopy",
                  "explanation": "Copia archivos y carpetas, pero no hace copias de los volúmenes críticos del sistema."
                },
                {
                  "id": "b",
                  "text": "chkdsk",
                  "explanation": "Revisa y repara errores del disco."
                },
                {
                  "id": "c",
                  "text": "wbadmin",
                  "explanation": "Correcto. wbadmin start backup -allCritical copia lo necesario para recuperar el sistema."
                },
                {
                  "id": "d",
                  "text": "format",
                  "explanation": "Formatea un disco y borra su contenido."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q19",
              "question": "¿Qué buena práctica es esencial antes de capturar una imagen de sistema?",
              "options": [
                {
                  "id": "a",
                  "text": "Instalar drivers específicos",
                  "explanation": "Haría la imagen menos válida para otros equipos."
                },
                {
                  "id": "b",
                  "text": "Limpiar temporales y credenciales",
                  "explanation": "Correcto. La imagen ocupa menos y no reparte contraseñas ni datos privados."
                },
                {
                  "id": "c",
                  "text": "Ejecutar chkdsk",
                  "explanation": "Revisa el disco, pero no prepara la imagen para repartirla."
                },
                {
                  "id": "d",
                  "text": "Cambiar UUIDs",
                  "explanation": "Se hace, si hace falta, en los equipos ya clonados."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT4"
            },
            {
              "id": "fdh-ut4-q20",
              "question": "¿Qué se recomienda para validar una imagen antes de desplegarla masivamente?",
              "options": [
                {
                  "id": "a",
                  "text": "Guardarla en DVD",
                  "explanation": "Solo es almacenarla."
                },
                {
                  "id": "b",
                  "text": "Alinear particiones",
                  "explanation": "Mejora el rendimiento, pero no valida la imagen."
                },
                {
                  "id": "c",
                  "text": "Ejecutar bcdboot",
                  "explanation": "Repara el arranque, no prueba la imagen."
                },
                {
                  "id": "d",
                  "text": "Probarla en máquina virtual o hardware representativo",
                  "explanation": "Correcto. Así se detectan fallos antes de repetirlos en todos los equipos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT4"
            }
          ]
        },
        {
          "id": "ut5",
          "title": "Unidad 5",
          "questions": [
            {
              "id": "fdh-ut5-q1",
              "question": "¿Qué distingue habitualmente la memoria empresarial frente a la personal?",
              "options": [
                {
                  "id": "a",
                  "text": "Menor capacidad",
                  "explanation": "Los servidores admiten mucha más memoria."
                },
                {
                  "id": "b",
                  "text": "Uso de memoria ECC",
                  "explanation": "Correcto. Detecta y corrige errores de memoria, clave en servidores."
                },
                {
                  "id": "c",
                  "text": "Bajo coste",
                  "explanation": "Suele ser más cara."
                },
                {
                  "id": "d",
                  "text": "Mayor velocidad",
                  "explanation": "No suele ser más rápida; se busca fiabilidad."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q2",
              "question": "¿Qué significa hot-swap en servidores empresariales?",
              "options": [
                {
                  "id": "a",
                  "text": "Ampliar memoria",
                  "explanation": "Es una ampliación, no un cambio en caliente."
                },
                {
                  "id": "b",
                  "text": "Sustitución en caliente de componentes",
                  "explanation": "Correcto. Se cambian discos o fuentes sin apagar el servidor."
                },
                {
                  "id": "c",
                  "text": "Actualizar firmware",
                  "explanation": "Es una tarea de software y a menudo exige reiniciar."
                },
                {
                  "id": "d",
                  "text": "Instalar drivers",
                  "explanation": "Es una tarea de software."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q3",
              "question": "¿Qué interfaz de gestión remota es común en hardware empresarial de Dell?",
              "options": [
                {
                  "id": "a",
                  "text": "iLO",
                  "explanation": "Es la equivalente, pero de HPE."
                },
                {
                  "id": "b",
                  "text": "iDRAC",
                  "explanation": "Correcto. Es la controladora de Dell para gestionar el servidor en remoto, incluso apagado."
                },
                {
                  "id": "c",
                  "text": "XClarity (IMM)",
                  "explanation": "Es la de Lenovo."
                },
                {
                  "id": "d",
                  "text": "RDP",
                  "explanation": "Es el escritorio remoto de Windows; necesita que el sistema operativo esté encendido."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q4",
              "question": "¿Qué es un SLA en hardware y servicios empresariales?",
              "options": [
                {
                  "id": "a",
                  "text": "Acuerdo de nivel de servicio",
                  "explanation": "Correcto. Fija por contrato tiempos de respuesta, disponibilidad y penalizaciones."
                },
                {
                  "id": "b",
                  "text": "Protocolo de red",
                  "explanation": "Es un acuerdo, no un protocolo."
                },
                {
                  "id": "c",
                  "text": "Estándar eléctrico",
                  "explanation": "No regula la electricidad."
                },
                {
                  "id": "d",
                  "text": "Un tipo de UPS",
                  "explanation": "Los tipos de UPS son offline, line-interactive y online."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q5",
              "question": "¿Qué estándar de particionado es habitual en servidores modernos con UEFI?",
              "options": [
                {
                  "id": "a",
                  "text": "EXT4",
                  "explanation": "Es un sistema de archivos de Linux."
                },
                {
                  "id": "b",
                  "text": "GPT",
                  "explanation": "Correcto. Admite discos de más de 2 TB y guarda una copia de la tabla de particiones."
                },
                {
                  "id": "c",
                  "text": "MBR",
                  "explanation": "Es el esquema antiguo, limitado a 2 TB y 4 particiones primarias."
                },
                {
                  "id": "d",
                  "text": "NTFS",
                  "explanation": "Es un sistema de archivos de Windows."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q6",
              "question": "¿Qué organismo define recomendaciones de temperatura y humedad para CPD (ej. clase A1)?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO",
                  "explanation": "Publica normas de gestión como la 27001, no las clases térmicas A1-A4."
                },
                {
                  "id": "b",
                  "text": "IEEE",
                  "explanation": "Define estándares de redes y electrónica, como 802.3 o 802.11."
                },
                {
                  "id": "c",
                  "text": "Uptime Institute",
                  "explanation": "Define los niveles Tier de disponibilidad, no la temperatura."
                },
                {
                  "id": "d",
                  "text": "ASHRAE",
                  "explanation": "Correcto. ASHRAE fija los rangos de temperatura y humedad (clases A1-A4) para CPD."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q7",
              "question": "¿Qué redundancia eléctrica implica duplicidad completa de la cadena de alimentación?",
              "options": [
                {
                  "id": "a",
                  "text": "N",
                  "explanation": "Es lo justo para funcionar, sin redundancia."
                },
                {
                  "id": "b",
                  "text": "2N",
                  "explanation": "Correcto. Hay dos cadenas completas e independientes; si cae una, la otra aguanta todo."
                },
                {
                  "id": "c",
                  "text": "N+N",
                  "explanation": "Duplica los módulos necesarios; en el temario, la cadena completa duplicada se llama 2N."
                },
                {
                  "id": "d",
                  "text": "N+1",
                  "explanation": "Solo añade un elemento de reserva."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q8",
              "question": "¿Qué métrica mide la eficiencia energética de un CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "SLA",
                  "explanation": "Es un acuerdo de nivel de servicio."
                },
                {
                  "id": "b",
                  "text": "ECC",
                  "explanation": "Es memoria con corrección de errores."
                },
                {
                  "id": "c",
                  "text": "PUE",
                  "explanation": "Correcto. Energía total del CPD dividida entre la que usan los equipos TI; ideal, cerca de 1."
                },
                {
                  "id": "d",
                  "text": "RAID",
                  "explanation": "Es una forma de combinar discos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q9",
              "question": "¿Qué tipo de UPS se recomienda en CPD críticos por su doble conversión?",
              "options": [
                {
                  "id": "a",
                  "text": "UPS line-interactive",
                  "explanation": "Regula la tensión, pero tiene un pequeño tiempo de conmutación."
                },
                {
                  "id": "b",
                  "text": "UPS offline",
                  "explanation": "Es la más básica: solo entra cuando se va la luz."
                },
                {
                  "id": "c",
                  "text": "UPS online (double conversion)",
                  "explanation": "Correcto. Convierte la corriente de forma continua (AC-DC-AC), sin corte al fallar la red."
                },
                {
                  "id": "d",
                  "text": "UPS modular",
                  "explanation": "Describe cómo se amplía, no el tipo de conversión."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q10",
              "question": "¿Qué componente facilita distribución eléctrica y monitorización por outlet en racks?",
              "options": [
                {
                  "id": "a",
                  "text": "Generador diésel",
                  "explanation": "Da energía en cortes largos, no reparte por toma."
                },
                {
                  "id": "b",
                  "text": "PDU inteligente",
                  "explanation": "Correcto. Reparte la corriente en el rack y mide el consumo de cada toma."
                },
                {
                  "id": "c",
                  "text": "Busbar simple",
                  "explanation": "Distribuye corriente, pero no monitoriza por toma."
                },
                {
                  "id": "d",
                  "text": "UPS offline",
                  "explanation": "Da respaldo de batería, no monitoriza cada toma."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q11",
              "question": "¿Qué herramienta open source permite inventario y gestión de activos IT con agentes?",
              "options": [
                {
                  "id": "a",
                  "text": "SCCM",
                  "explanation": "Hace inventario, pero es de Microsoft y de pago."
                },
                {
                  "id": "b",
                  "text": "NetBox",
                  "explanation": "Documenta redes y racks, pero no recoge inventario con agentes."
                },
                {
                  "id": "c",
                  "text": "Zabbix",
                  "explanation": "Es open source, pero sirve para monitorizar."
                },
                {
                  "id": "d",
                  "text": "GLPI + FusionInventory",
                  "explanation": "Correcto. GLPI gestiona los activos y los agentes de FusionInventory envían los datos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q12",
              "question": "¿Qué es un asset tag en inventariado profesional?",
              "options": [
                {
                  "id": "a",
                  "text": "Etiqueta física con identificador único",
                  "explanation": "Correcto. Se pega en el equipo y relaciona ese aparato con su ficha del inventario."
                },
                {
                  "id": "b",
                  "text": "Una licencia de software",
                  "explanation": "No es una licencia; identifica un equipo físico."
                },
                {
                  "id": "c",
                  "text": "Una contraseña de la BIOS",
                  "explanation": "Nada que ver con contraseñas."
                },
                {
                  "id": "d",
                  "text": "Un tipo de contrato de soporte",
                  "explanation": "Los contratos de soporte son los SLA."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q13",
              "question": "¿Qué protocolo se utiliza para consultar sensores en un BMC (ejemplo con ipmitool)?",
              "options": [
                {
                  "id": "a",
                  "text": "SNMP",
                  "explanation": "También sirve para monitorizar, pero la herramienta ipmitool usa IPMI."
                },
                {
                  "id": "b",
                  "text": "SMTP",
                  "explanation": "Es el protocolo de envío de correo."
                },
                {
                  "id": "c",
                  "text": "IPMI",
                  "explanation": "Correcto. IPMI habla con el BMC para leer temperaturas, ventiladores o encender el servidor."
                },
                {
                  "id": "d",
                  "text": "DHCP",
                  "explanation": "Asigna direcciones IP automáticamente."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q14",
              "question": "¿Qué técnica de refrigeración organiza racks en pasillos fríos y calientes?",
              "options": [
                {
                  "id": "a",
                  "text": "CRAH",
                  "explanation": "Es una unidad que enfría el aire con agua fría, no una distribución de racks."
                },
                {
                  "id": "b",
                  "text": "Refrigeración líquida",
                  "explanation": "Enfría con líquido, no por la colocación de los racks."
                },
                {
                  "id": "c",
                  "text": "Hot aisle / Cold aisle",
                  "explanation": "Correcto. Alterna pasillos de aire frío y caliente para que no se mezclen."
                },
                {
                  "id": "d",
                  "text": "Free cooling",
                  "explanation": "Aprovecha el aire frío del exterior."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q15",
              "question": "¿Qué base de datos recoge relaciones entre activos y configuraciones (ITIL)?",
              "options": [
                {
                  "id": "a",
                  "text": "CMDB",
                  "explanation": "Correcto. Configuration Management Database: guarda los elementos y cómo se relacionan."
                },
                {
                  "id": "b",
                  "text": "LDAP",
                  "explanation": "Es un protocolo de directorio de usuarios y recursos."
                },
                {
                  "id": "c",
                  "text": "SQL",
                  "explanation": "Es un lenguaje de consulta de bases de datos."
                },
                {
                  "id": "d",
                  "text": "DCIM",
                  "explanation": "Gestiona la infraestructura física del CPD."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q16",
              "question": "¿Qué estándar internacional regula seguridad de la información y aplica a CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO 9001",
                  "explanation": "Es la norma de gestión de la calidad."
                },
                {
                  "id": "b",
                  "text": "ISO 14001",
                  "explanation": "Es la norma de gestión medioambiental."
                },
                {
                  "id": "c",
                  "text": "ISO 45001",
                  "explanation": "Es la norma de seguridad y salud laboral."
                },
                {
                  "id": "d",
                  "text": "ISO/IEC 27001",
                  "explanation": "Correcto. Es la norma del sistema de gestión de seguridad de la información (SGSI)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q17",
              "question": "¿Qué herramienta de Microsoft permite inventario y despliegue en entornos Windows empresariales?",
              "options": [
                {
                  "id": "a",
                  "text": "OCS Inventory",
                  "explanation": "Hace inventario, pero es open source, no de Microsoft."
                },
                {
                  "id": "b",
                  "text": "NetBox",
                  "explanation": "Documenta redes y racks, y no es de Microsoft."
                },
                {
                  "id": "c",
                  "text": "SCCM / Intune",
                  "explanation": "Correcto. Inventarían equipos y despliegan software; SCCM en local e Intune en la nube."
                },
                {
                  "id": "d",
                  "text": "ServiceNow",
                  "explanation": "Es una plataforma ITSM de otra empresa."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q18",
              "question": "¿Qué es PUE en eficiencia energética de CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "UPS modular",
                  "explanation": "Es un tipo de SAI ampliable."
                },
                {
                  "id": "b",
                  "text": "Plan de continuidad",
                  "explanation": "Define cómo seguir trabajando tras un desastre."
                },
                {
                  "id": "c",
                  "text": "Política de seguridad",
                  "explanation": "Es un documento de normas de seguridad."
                },
                {
                  "id": "d",
                  "text": "Power Usage Effectiveness",
                  "explanation": "Correcto. Es la relación entre la energía total del CPD y la de los equipos TI."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q19",
              "question": "¿Qué buena práctica se recomienda antes de la puesta en servicio de un CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "Montar RAID 0",
                  "explanation": "No tiene redundancia, mala idea en un CPD."
                },
                {
                  "id": "b",
                  "text": "Inventariado físico y lógico completo",
                  "explanation": "Correcto. Permite saber qué hay, dónde está y cómo está configurado."
                },
                {
                  "id": "c",
                  "text": "Instalar antivirus",
                  "explanation": "Es útil, pero no es la práctica clave de la puesta en servicio."
                },
                {
                  "id": "d",
                  "text": "Instalar drivers de GPU",
                  "explanation": "Es una tarea puntual de algunos equipos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            },
            {
              "id": "fdh-ut5-q20",
              "question": "¿Qué contrato es habitual en hardware empresarial para soporte inmediato 24x7?",
              "options": [
                {
                  "id": "a",
                  "text": "Licencia GNU",
                  "explanation": "Es una licencia de software libre."
                },
                {
                  "id": "b",
                  "text": "Contrato de soporte con SLA 24x7",
                  "explanation": "Correcto. Garantiza atención a cualquier hora con tiempos de respuesta pactados."
                },
                {
                  "id": "c",
                  "text": "Seguro de hogar",
                  "explanation": "No cubre soporte técnico empresarial."
                },
                {
                  "id": "d",
                  "text": "Certificado SSL",
                  "explanation": "Sirve para cifrar y autenticar webs."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT5"
            }
          ]
        },
        {
          "id": "ut6",
          "title": "Unidad 6",
          "questions": [
            {
              "id": "fdh-ut6-q1",
              "question": "¿Qué significa LOTO en prevención de riesgos?",
              "options": [
                {
                  "id": "a",
                  "text": "Lock-Out Tag-Out",
                  "explanation": "Correcto. Bloquear y etiquetar la fuente de energía para que nadie la conecte."
                },
                {
                  "id": "b",
                  "text": "Local Operations Testing Order",
                  "explanation": "Es un nombre inventado."
                },
                {
                  "id": "c",
                  "text": "Level Of Total Operation",
                  "explanation": "Es un nombre inventado."
                },
                {
                  "id": "d",
                  "text": "Line Of Technical Output",
                  "explanation": "Es un nombre inventado."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q2",
              "question": "¿Qué riesgo se asocia a la manipulación de PCBs sin protección?",
              "options": [
                {
                  "id": "a",
                  "text": "Descargas electrostáticas (ESD)",
                  "explanation": "Correcto. Tocar una placa sin pulsera o tapete puede dañarla con electricidad estática."
                },
                {
                  "id": "b",
                  "text": "Exposición a radiación",
                  "explanation": "Las placas de circuito no emiten radiación peligrosa."
                },
                {
                  "id": "c",
                  "text": "Ruido excesivo",
                  "explanation": "Una placa no hace ruido."
                },
                {
                  "id": "d",
                  "text": "Caída de objetos pesados",
                  "explanation": "Es un riesgo de otros trabajos, no de manipular una PCB."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q3",
              "question": "¿Qué norma regula los guantes dieléctricos?",
              "options": [
                {
                  "id": "a",
                  "text": "IEC 61340",
                  "explanation": "Trata de la electricidad estática (ESD)."
                },
                {
                  "id": "b",
                  "text": "ISO 45001",
                  "explanation": "Trata de la gestión de seguridad y salud en el trabajo."
                },
                {
                  "id": "c",
                  "text": "EN 374",
                  "explanation": "Es la de guantes contra productos químicos y microorganismos."
                },
                {
                  "id": "d",
                  "text": "EN 60903",
                  "explanation": "Correcto. Es la norma de guantes aislantes para trabajos con tensión."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q4",
              "question": "¿Qué debe incluir un registro de entrega de EPI?",
              "options": [
                {
                  "id": "a",
                  "text": "Precio de adquisición",
                  "explanation": "Es un dato de compras, no de la entrega."
                },
                {
                  "id": "b",
                  "text": "Fecha, lote, firma del receptor",
                  "explanation": "Correcto. Demuestra qué se entregó, cuándo y a quién."
                },
                {
                  "id": "c",
                  "text": "Marca del fabricante",
                  "explanation": "Por sí sola no acredita la entrega."
                },
                {
                  "id": "d",
                  "text": "Nombre del proveedor",
                  "explanation": "Es un dato de compras."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q5",
              "question": "¿Qué EPI es esencial para manipulación de baterías Li-ion dañadas?",
              "options": [
                {
                  "id": "a",
                  "text": "Pulsera antiestática",
                  "explanation": "Protege los componentes frente a la ESD, no a la persona frente a químicos."
                },
                {
                  "id": "b",
                  "text": "Guantes químicos y pantalla facial",
                  "explanation": "Correcto. Una batería dañada puede soltar electrolito o arder: hay que proteger manos y cara."
                },
                {
                  "id": "c",
                  "text": "Tapones para los oídos",
                  "explanation": "Protegen del ruido, que no es el riesgo aquí."
                },
                {
                  "id": "d",
                  "text": "Mascarilla FFP2 únicamente",
                  "explanation": "No basta: el mayor riesgo son las salpicaduras químicas y el fuego."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q6",
              "question": "¿Qué documento sirve para cuantificar riesgos con probabilidad y severidad?",
              "options": [
                {
                  "id": "a",
                  "text": "Registro de entrega de EPI",
                  "explanation": "Solo recoge qué EPI se entregó, a quién y cuándo."
                },
                {
                  "id": "b",
                  "text": "Certificado RAEE",
                  "explanation": "Acredita que un residuo electrónico se ha reciclado o destruido."
                },
                {
                  "id": "c",
                  "text": "Matriz de riesgos",
                  "explanation": "Correcto. Cruza la probabilidad con la severidad para saber qué riesgos son más graves."
                },
                {
                  "id": "d",
                  "text": "Runbook",
                  "explanation": "Es una guía de pasos para resolver incidencias."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q7",
              "question": "¿Qué procedimiento garantiza la ausencia de tensión antes de intervenir?",
              "options": [
                {
                  "id": "a",
                  "text": "Control de acceso",
                  "explanation": "Limita quién entra, no corta la corriente."
                },
                {
                  "id": "b",
                  "text": "Checklist de limpieza",
                  "explanation": "Solo organiza la limpieza."
                },
                {
                  "id": "c",
                  "text": "LOTO",
                  "explanation": "Correcto. Se corta, se bloquea y se etiqueta la energía, y se verifica antes de tocar."
                },
                {
                  "id": "d",
                  "text": "Procedimiento RAEE",
                  "explanation": "Trata de los residuos electrónicos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q8",
              "question": "¿Qué norma regula la protección contra descargas electrostáticas?",
              "options": [
                {
                  "id": "a",
                  "text": "EN 149",
                  "explanation": "Es la norma de las mascarillas FFP2/FFP3."
                },
                {
                  "id": "b",
                  "text": "EN 60903",
                  "explanation": "Es la norma de los guantes dieléctricos."
                },
                {
                  "id": "c",
                  "text": "ISO 45001",
                  "explanation": "Es la norma de gestión de seguridad y salud laboral."
                },
                {
                  "id": "d",
                  "text": "IEC 61340",
                  "explanation": "Correcto. Es la norma internacional de protección frente a ESD."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q9",
              "question": "¿Qué mascarilla se recomienda en limpieza con aspiradora HEPA en CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "Mascarilla quirúrgica",
                  "explanation": "No ajusta bien ni protege del polvo fino."
                },
                {
                  "id": "b",
                  "text": "Semimáscara de gases",
                  "explanation": "Es para gases y vapores, no para polvo."
                },
                {
                  "id": "c",
                  "text": "FFP2 o FFP3",
                  "explanation": "Correcto. Filtran las partículas finas de polvo y siguen la norma europea."
                },
                {
                  "id": "d",
                  "text": "N95",
                  "explanation": "Es parecida a la FFP2, pero es la clasificación de Estados Unidos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q10",
              "question": "¿Qué tipo de residuo es un EPI contaminado?",
              "options": [
                {
                  "id": "a",
                  "text": "Residuos urbanos",
                  "explanation": "No puede ir a la basura normal."
                },
                {
                  "id": "b",
                  "text": "Residuo especial",
                  "explanation": "Correcto. Necesita una gestión separada por el riesgo de contaminación."
                },
                {
                  "id": "c",
                  "text": "Chatarra metálica",
                  "explanation": "Un EPI contaminado no se recicla como metal."
                },
                {
                  "id": "d",
                  "text": "Material reutilizable",
                  "explanation": "Al estar contaminado no debe volver a usarse."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q11",
              "question": "¿Qué significa RAEE?",
              "options": [
                {
                  "id": "a",
                  "text": "Registro Ambiental Europeo de Energía",
                  "explanation": "No es el significado de las siglas."
                },
                {
                  "id": "b",
                  "text": "Reglamento de Activos Eléctricos Especiales",
                  "explanation": "No es el significado de las siglas."
                },
                {
                  "id": "c",
                  "text": "Residuos de Aparatos Eléctricos y Electrónicos",
                  "explanation": "Correcto. Son los equipos eléctricos y electrónicos desechados."
                },
                {
                  "id": "d",
                  "text": "Requisitos de Almacenamiento Ecológico",
                  "explanation": "No es el significado de las siglas."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q12",
              "question": "¿Qué método de sanitización aplica borrado lógico en HDD?",
              "options": [
                {
                  "id": "a",
                  "text": "Purge",
                  "explanation": "Es un borrado más profundo, que resiste técnicas de laboratorio."
                },
                {
                  "id": "b",
                  "text": "Destroy",
                  "explanation": "Es la destrucción física del soporte."
                },
                {
                  "id": "c",
                  "text": "Format rápido",
                  "explanation": "Solo borra el índice, los datos siguen ahí."
                },
                {
                  "id": "d",
                  "text": "Clear",
                  "explanation": "Correcto. Sobrescribe los datos con comandos normales; el disco se puede reutilizar."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q13",
              "question": "¿Qué método de sanitización se prefiere en SSD/NVMe con soporte del fabricante?",
              "options": [
                {
                  "id": "a",
                  "text": "Purge",
                  "explanation": "Correcto. Usa funciones del propio disco, como el borrado seguro o criptográfico."
                },
                {
                  "id": "b",
                  "text": "Clear",
                  "explanation": "Sobrescribir no llega a todas las celdas de un SSD."
                },
                {
                  "id": "c",
                  "text": "Destroy",
                  "explanation": "Destruye el disco; no hace falta si admite un borrado seguro."
                },
                {
                  "id": "d",
                  "text": "Compresión",
                  "explanation": "Reduce el tamaño de los datos, no los borra."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q14",
              "question": "¿Qué norma regula las mascarillas FFP2/FFP3?",
              "options": [
                {
                  "id": "a",
                  "text": "EN 60903",
                  "explanation": "Es la de guantes dieléctricos."
                },
                {
                  "id": "b",
                  "text": "EN 374",
                  "explanation": "Es la de guantes contra productos químicos."
                },
                {
                  "id": "c",
                  "text": "EN 149",
                  "explanation": "Correcto. Es la norma europea de mascarillas filtrantes contra partículas."
                },
                {
                  "id": "d",
                  "text": "ISO 45001",
                  "explanation": "Trata de la gestión de seguridad y salud laboral."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q15",
              "question": "¿Qué técnica de mejora continua se aplica al orden y limpieza?",
              "options": [
                {
                  "id": "a",
                  "text": "5S",
                  "explanation": "Correcto. Clasificar, ordenar, limpiar, estandarizar y mantener la disciplina."
                },
                {
                  "id": "b",
                  "text": "LOTO",
                  "explanation": "Es el bloqueo y etiquetado de la energía antes de intervenir."
                },
                {
                  "id": "c",
                  "text": "PUE",
                  "explanation": "Es una métrica de eficiencia energética del CPD."
                },
                {
                  "id": "d",
                  "text": "RAEE",
                  "explanation": "Son los residuos de aparatos eléctricos y electrónicos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q16",
              "question": "¿Qué indicador mide la eficiencia energética en un CPD?",
              "options": [
                {
                  "id": "a",
                  "text": "MTTR",
                  "explanation": "Es el tiempo medio de reparación."
                },
                {
                  "id": "b",
                  "text": "KPI general",
                  "explanation": "Es cualquier indicador de rendimiento, no uno de energía."
                },
                {
                  "id": "c",
                  "text": "SLA contractual",
                  "explanation": "Es el nivel de servicio pactado."
                },
                {
                  "id": "d",
                  "text": "PUE (Power Usage Effectiveness)",
                  "explanation": "Correcto. Cuanto más cerca de 1, menos energía se pierde fuera de los equipos TI."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q17",
              "question": "¿Qué procedimiento documenta la retirada segura de equipos electrónicos?",
              "options": [
                {
                  "id": "a",
                  "text": "Checklist EPI",
                  "explanation": "Comprueba los equipos de protección."
                },
                {
                  "id": "b",
                  "text": "Gestión RAEE",
                  "explanation": "Correcto. Registra la retirada, el transporte y el tratamiento de los equipos."
                },
                {
                  "id": "c",
                  "text": "Procedimiento de backup",
                  "explanation": "Trata de las copias de seguridad."
                },
                {
                  "id": "d",
                  "text": "Protocolo LOTO",
                  "explanation": "Sirve para cortar y bloquear la energía."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q18",
              "question": "¿Qué normativa establece sistemas de gestión de seguridad y salud laboral?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO 14001",
                  "explanation": "Trata de la gestión ambiental."
                },
                {
                  "id": "b",
                  "text": "NIST SP 800-88",
                  "explanation": "Es la guía de borrado seguro de soportes."
                },
                {
                  "id": "c",
                  "text": "ISO 45001",
                  "explanation": "Correcto. Es la norma internacional de seguridad y salud en el trabajo."
                },
                {
                  "id": "d",
                  "text": "IEC 60364",
                  "explanation": "Trata de instalaciones eléctricas de baja tensión."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q19",
              "question": "¿Qué acción corresponde a la “S” de Clasificar en las 5S?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituir hardware",
                  "explanation": "Es una tarea de mantenimiento."
                },
                {
                  "id": "b",
                  "text": "Separar lo necesario de lo innecesario",
                  "explanation": "Correcto. Es Seiri, la primera S: quedarse solo con lo que se usa."
                },
                {
                  "id": "c",
                  "text": "Señalizar pasillos de evacuación",
                  "explanation": "Es una medida de emergencia, no la S de Clasificar."
                },
                {
                  "id": "d",
                  "text": "Simular incidencias",
                  "explanation": "No forma parte de las 5S."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación FDH UT6"
            },
            {
              "id": "fdh-ut6-q20",
              "question": "¿Qué debe incluir un contrato con un gestor RAEE?",
              "options": [
                {
                  "id": "a",
                  "text": "Certificado de destrucción o reciclado",
                  "explanation": "Correcto. Demuestra que los equipos se han tratado correctamente."
                },
                {
                  "id": "b",
                  "text": "Nombre comercial del gestor",
                  "explanation": "Por sí solo no demuestra el tratamiento."
                },
                {
                  "id": "c",
                  "text": "Número de empleados",
                  "explanation": "No aporta garantía sobre los residuos."
                },
                {
                  "id": "d",
                  "text": "Planos de las instalaciones",
                  "explanation": "No hacen falta para gestionar residuos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación FDH UT6"
            }
          ]
        }
      ]
    },
    {
      "id": "sad",
      "name": "Seguridad y Alta Disponibilidad",
      "finalExamSize": 30,
      "units": [
        {
          "id": "ut1",
          "title": "Unidad 1",
          "questions": [
            {
              "id": "sad-ut1-q1",
              "question": "¿Cuál es el objetivo principal de la seguridad informática?",
              "options": [
                {
                  "id": "a",
                  "text": "Evitar que los usuarios cometan errores",
                  "explanation": "Reducir errores ayuda, pero no es el objetivo global de la seguridad."
                },
                {
                  "id": "b",
                  "text": "Proteger confidencialidad, integridad y disponibilidad",
                  "explanation": "Correcto. Protege la tríada CID: confidencialidad, integridad y disponibilidad de la información."
                },
                {
                  "id": "c",
                  "text": "Instalar un antivirus en cada equipo",
                  "explanation": "El antivirus es solo una medida concreta, no el objetivo."
                },
                {
                  "id": "d",
                  "text": "Asegurar cero incidentes en los sistemas",
                  "explanation": "El riesgo cero no existe: se busca reducirlo a un nivel aceptable."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q2",
              "question": "¿Cuál es la fase inicial de un análisis forense digital?",
              "options": [
                {
                  "id": "a",
                  "text": "Adquisición",
                  "explanation": "Va después: antes hay que preparar herramientas, permisos y procedimientos."
                },
                {
                  "id": "b",
                  "text": "Análisis",
                  "explanation": "Se analiza después de adquirir y preservar las evidencias."
                },
                {
                  "id": "c",
                  "text": "Documentación",
                  "explanation": "Se documenta durante todo el proceso, no es la fase inicial."
                },
                {
                  "id": "d",
                  "text": "Preparación",
                  "explanation": "Correcto. La preparación (equipo, herramientas, procedimientos) es la primera fase."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q3",
              "question": "¿Qué es el principio de mínimo privilegio?",
              "options": [
                {
                  "id": "a",
                  "text": "Conceder solo los permisos estrictamente necesarios",
                  "explanation": "Correcto. Cada usuario o proceso tiene solo los permisos que necesita para su tarea."
                },
                {
                  "id": "b",
                  "text": "Dar a todos los usuarios privilegios de administrador",
                  "explanation": "Es justo lo contrario: dar administrador a todos multiplica el riesgo."
                },
                {
                  "id": "c",
                  "text": "Evitar el uso de contraseñas",
                  "explanation": "No trata de contraseñas, sino de permisos."
                },
                {
                  "id": "d",
                  "text": "Permitir acceso completo por comodidad",
                  "explanation": "La comodidad no justifica dar más acceso del necesario."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q4",
              "question": "¿Qué normativa regula en España la protección de datos junto al RGPD?",
              "options": [
                {
                  "id": "a",
                  "text": "NIS2",
                  "explanation": "NIS2 es la directiva europea de ciberseguridad para servicios esenciales, no de datos personales."
                },
                {
                  "id": "b",
                  "text": "ENS",
                  "explanation": "El ENS regula la seguridad en el sector público."
                },
                {
                  "id": "c",
                  "text": "LOPDGDD",
                  "explanation": "Correcto. La Ley Orgánica 3/2018 (LOPDGDD) adapta el RGPD en España."
                },
                {
                  "id": "d",
                  "text": "ISO 27001",
                  "explanation": "ISO 27001 es una norma de gestión de la seguridad, no una ley."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q5",
              "question": "¿Cuál es el riesgo principal asociado a la ingeniería social?",
              "options": [
                {
                  "id": "a",
                  "text": "Fallos en protocolos de cifrado",
                  "explanation": "Eso es una vulnerabilidad técnica, no ingeniería social."
                },
                {
                  "id": "b",
                  "text": "Defectos en el hardware",
                  "explanation": "Son defectos físicos, no manipulación de personas."
                },
                {
                  "id": "c",
                  "text": "Saturación de ancho de banda",
                  "explanation": "Es un problema de red (DoS), no de ingeniería social."
                },
                {
                  "id": "d",
                  "text": "Manipulación de usuarios para obtener acceso",
                  "explanation": "Correcto. Engaña a las personas (phishing, pretexting…) para conseguir acceso o datos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q6",
              "question": "¿Cuál de estas medidas pertenece a la seguridad lógica?",
              "options": [
                {
                  "id": "a",
                  "text": "Uso de candados en portátiles",
                  "explanation": "Un candado es seguridad física."
                },
                {
                  "id": "b",
                  "text": "Configuración de firewall y políticas de red",
                  "explanation": "Correcto. Firewall y políticas de red protegen software y datos: seguridad lógica."
                },
                {
                  "id": "c",
                  "text": "Control de acceso físico con tarjeta",
                  "explanation": "El control de acceso con tarjeta es seguridad física."
                },
                {
                  "id": "d",
                  "text": "Cámaras de vigilancia",
                  "explanation": "Las cámaras son seguridad física."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q7",
              "question": "En el análisis forense, ¿qué significa cadena de custodia?",
              "options": [
                {
                  "id": "a",
                  "text": "Almacenamiento de logs en la nube",
                  "explanation": "Guardar logs en la nube no garantiza la trazabilidad de una evidencia."
                },
                {
                  "id": "b",
                  "text": "Uso de cifrado en copias de seguridad",
                  "explanation": "Cifrar copias protege la confidencialidad, no documenta la custodia."
                },
                {
                  "id": "c",
                  "text": "Registro que garantiza trazabilidad e integridad de evidencias",
                  "explanation": "Correcto. Registra quién, cuándo y cómo maneja cada evidencia para que sea válida."
                },
                {
                  "id": "d",
                  "text": "Procedimiento de autenticación multifactor",
                  "explanation": "La MFA es autenticación, no tiene que ver con evidencias."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q8",
              "question": "¿Qué significa RTO en continuidad de negocio?",
              "options": [
                {
                  "id": "a",
                  "text": "Tiempo máximo aceptable de recuperación tras incidente",
                  "explanation": "Correcto. RTO (Recovery Time Objective): tiempo máximo para recuperar el servicio."
                },
                {
                  "id": "b",
                  "text": "Nivel máximo de confidencialidad alcanzable",
                  "explanation": "No existe ese indicador: la confidencialidad no se mide así."
                },
                {
                  "id": "c",
                  "text": "Método de cifrado recomendado",
                  "explanation": "RTO no es un método de cifrado."
                },
                {
                  "id": "d",
                  "text": "Número de intentos de autenticación permitidos",
                  "explanation": "Eso es el umbral de bloqueo de cuentas."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q9",
              "question": "¿Cuál de las siguientes es una vulnerabilidad de origen físico?",
              "options": [
                {
                  "id": "a",
                  "text": "Falta de SAI en el CPD",
                  "explanation": "Correcto. Sin SAI, un corte eléctrico tumba el CPD: vulnerabilidad física."
                },
                {
                  "id": "b",
                  "text": "Servicio SSH expuesto sin contraseña",
                  "explanation": "Es lógica: la configuración de un servicio."
                },
                {
                  "id": "c",
                  "text": "Contraseñas débiles",
                  "explanation": "Es lógica: una mala política de contraseñas."
                },
                {
                  "id": "d",
                  "text": "Inyección SQL",
                  "explanation": "Es lógica: un fallo de la aplicación web."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q10",
              "question": "¿Qué ventaja tiene la biometría frente a las contraseñas?",
              "options": [
                {
                  "id": "a",
                  "text": "Es inherente al usuario y reduce olvidos",
                  "explanation": "Correcto. Es algo que el usuario «es»: no se olvida ni se apunta en un papel."
                },
                {
                  "id": "b",
                  "text": "Puede compartirse fácilmente",
                  "explanation": "Al contrario: no se comparte fácilmente, y eso es una ventaja."
                },
                {
                  "id": "c",
                  "text": "Es imposible de falsificar",
                  "explanation": "Se puede falsificar (huellas de silicona, fotos); por eso se combina con otros factores."
                },
                {
                  "id": "d",
                  "text": "No requiere hardware adicional",
                  "explanation": "Necesita hardware: lector de huella, cámara, etc."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q11",
              "question": "¿Cuál de estas opciones representa una política de contraseñas adecuada?",
              "options": [
                {
                  "id": "a",
                  "text": "Contraseña corta pero memorizable",
                  "explanation": "Una contraseña corta se rompe rápido por fuerza bruta."
                },
                {
                  "id": "b",
                  "text": "Contraseña de 6 caracteres con renovación mensual",
                  "explanation": "6 caracteres es muy poco, y forzar cambios frecuentes lleva a contraseñas peores."
                },
                {
                  "id": "c",
                  "text": "Uso de la misma contraseña en varios servicios",
                  "explanation": "Reutilizarla es peligroso: si se filtra una vez, caen todas las cuentas."
                },
                {
                  "id": "d",
                  "text": "Longitud mínima 12 caracteres y prohibición de contraseñas filtradas",
                  "explanation": "Correcto. Es lo que recomiendan hoy NIST e INCIBE: longitud y bloquear contraseñas filtradas."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q12",
              "question": "¿Cuál es una buena práctica de copias de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Guardar una sola copia en el mismo equipo",
                  "explanation": "Si falla el equipo, pierdes los datos y la copia a la vez."
                },
                {
                  "id": "b",
                  "text": "No cifrar las copias para ahorrar tiempo",
                  "explanation": "Las copias tienen datos sensibles: deben cifrarse."
                },
                {
                  "id": "c",
                  "text": "Hacer copia anual sin verificar",
                  "explanation": "Una copia sin verificar puede no servir el día que la necesitas."
                },
                {
                  "id": "d",
                  "text": "Seguir la regla 3-2-1",
                  "explanation": "Correcto. 3 copias, en 2 soportes distintos y 1 fuera de la sede."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q13",
              "question": "¿Cuál es la principal característica de la autenticación multifactor (MFA)?",
              "options": [
                {
                  "id": "a",
                  "text": "Es obligatoria solo para administradores",
                  "explanation": "Se recomienda para todos los usuarios, no solo para administradores."
                },
                {
                  "id": "b",
                  "text": "Utiliza varios factores diferentes para verificar identidad",
                  "explanation": "Correcto. Combina factores distintos: algo que sabes, que tienes y que eres."
                },
                {
                  "id": "c",
                  "text": "Se limita al uso de SMS",
                  "explanation": "El SMS es solo una opción: también hay apps, llaves FIDO, biometría…"
                },
                {
                  "id": "d",
                  "text": "Siempre sustituye a la contraseña",
                  "explanation": "Normalmente complementa la contraseña, no siempre la sustituye."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q14",
              "question": "¿Qué control es adecuado para mitigar fugas de datos personales?",
              "options": [
                {
                  "id": "a",
                  "text": "Configuración por defecto de servicios",
                  "explanation": "La configuración por defecto suele ser insegura."
                },
                {
                  "id": "b",
                  "text": "Cifrado de discos y auditoría de accesos",
                  "explanation": "Correcto. El cifrado impide leer los datos robados y la auditoría detecta accesos indebidos."
                },
                {
                  "id": "c",
                  "text": "No aplicar parches de seguridad",
                  "explanation": "Sin parches quedan vulnerabilidades abiertas."
                },
                {
                  "id": "d",
                  "text": "Usar cuentas compartidas",
                  "explanation": "Con cuentas compartidas no se sabe quién hizo qué."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q15",
              "question": "¿Qué técnica criptográfica utiliza la misma clave para cifrar y descifrar?",
              "options": [
                {
                  "id": "a",
                  "text": "Función hash",
                  "explanation": "Un hash es de un solo sentido: no se descifra."
                },
                {
                  "id": "b",
                  "text": "Criptografía asimétrica",
                  "explanation": "La asimétrica usa dos claves: pública y privada."
                },
                {
                  "id": "c",
                  "text": "Criptografía simétrica",
                  "explanation": "Correcto. Una sola clave compartida para cifrar y descifrar (por ejemplo, AES)."
                },
                {
                  "id": "d",
                  "text": "Firma digital",
                  "explanation": "La firma digital usa criptografía asimétrica y hash."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q16",
              "question": "¿Qué principio del triángulo CID asegura que los datos no se alteran sin autorización?",
              "options": [
                {
                  "id": "a",
                  "text": "Disponibilidad",
                  "explanation": "Disponibilidad: que el servicio esté accesible cuando se necesita."
                },
                {
                  "id": "b",
                  "text": "Integridad",
                  "explanation": "Correcto. Integridad: los datos no se modifican sin autorización."
                },
                {
                  "id": "c",
                  "text": "Privacidad",
                  "explanation": "La privacidad no es uno de los tres pilares CID."
                },
                {
                  "id": "d",
                  "text": "Confidencialidad",
                  "explanation": "Confidencialidad: que solo accedan los autorizados."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q17",
              "question": "¿Qué es un ransomware?",
              "options": [
                {
                  "id": "a",
                  "text": "Un malware que cifra datos y pide rescate",
                  "explanation": "Correcto. Cifra los archivos de la víctima y pide un rescate a cambio de la clave."
                },
                {
                  "id": "b",
                  "text": "Un programa de cifrado legítimo",
                  "explanation": "No es legítimo: es malware."
                },
                {
                  "id": "c",
                  "text": "Una herramienta de auditoría",
                  "explanation": "No es una herramienta de auditoría, es un ataque."
                },
                {
                  "id": "d",
                  "text": "Una técnica de autenticación multifactor",
                  "explanation": "No tiene nada que ver con la MFA."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q18",
              "question": "¿Qué diferencia clave hay entre criptografía simétrica y asimétrica?",
              "options": [
                {
                  "id": "a",
                  "text": "La asimétrica usa un par de claves pública/privada, la simétrica una sola",
                  "explanation": "Correcto. Asimétrica: par de claves pública/privada; simétrica: una sola clave compartida."
                },
                {
                  "id": "b",
                  "text": "La simétrica no cifra datos en reposo",
                  "explanation": "La simétrica sí cifra datos en reposo (BitLocker usa AES)."
                },
                {
                  "id": "c",
                  "text": "La simétrica usa dos claves distintas y la asimétrica solo una",
                  "explanation": "Es al revés."
                },
                {
                  "id": "d",
                  "text": "La asimétrica no se usa en Internet",
                  "explanation": "Se usa constantemente en Internet: TLS, certificados, firmas."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q19",
              "question": "¿Qué algoritmo es hoy recomendado para almacenar contraseñas?",
              "options": [
                {
                  "id": "a",
                  "text": "MD5",
                  "explanation": "MD5 está obsoleto y se rompe rapidísimo."
                },
                {
                  "id": "b",
                  "text": "SHA-1",
                  "explanation": "SHA-1 también está obsoleto y es demasiado rápido para contraseñas."
                },
                {
                  "id": "c",
                  "text": "Argon2id",
                  "explanation": "Correcto. Argon2id es lento y usa mucha memoria a propósito: frena la fuerza bruta."
                },
                {
                  "id": "d",
                  "text": "DES",
                  "explanation": "DES es un cifrado antiguo y roto, no un hash de contraseñas."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q20",
              "question": "¿Cuál es la función principal de la criptografía en tránsito (TLS)?",
              "options": [
                {
                  "id": "a",
                  "text": "Limitar el acceso físico a los equipos",
                  "explanation": "Eso es seguridad física."
                },
                {
                  "id": "b",
                  "text": "Impedir instalación de malware",
                  "explanation": "TLS no impide instalar malware."
                },
                {
                  "id": "c",
                  "text": "Proteger comunicaciones entre cliente y servidor",
                  "explanation": "Correcto. TLS cifra y autentica la conexión entre cliente y servidor (HTTPS, etc.)."
                },
                {
                  "id": "d",
                  "text": "Evitar que los discos se dañen",
                  "explanation": "No protege el hardware."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT1"
            },
            {
              "id": "sad-ut1-q21",
              "question": "¿Qué principio garantiza que una evidencia sea válida en un juicio?",
              "options": [
                {
                  "id": "a",
                  "text": "Cadena de custodia",
                  "explanation": "Correcto. Documenta quién, cuándo y cómo manejó la evidencia, sin huecos."
                },
                {
                  "id": "b",
                  "text": "Mínimo privilegio",
                  "explanation": "Limita permisos de usuario; no tiene que ver con evidencias."
                },
                {
                  "id": "c",
                  "text": "Defensa en profundidad",
                  "explanation": "Es poner varias capas de seguridad."
                },
                {
                  "id": "d",
                  "text": "Disponibilidad",
                  "explanation": "Es un pilar de la tríada CID, no un principio pericial."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q22",
              "question": "¿Qué algoritmo hash se considera obsoleto por colisiones en análisis forense?",
              "options": [
                {
                  "id": "a",
                  "text": "SHA-256",
                  "explanation": "Es el recomendado actualmente."
                },
                {
                  "id": "b",
                  "text": "MD5",
                  "explanation": "Correcto. Se pueden fabricar dos archivos distintos con el mismo MD5; hoy se usa SHA-256."
                },
                {
                  "id": "c",
                  "text": "SHA-512",
                  "explanation": "Es todavía más robusto que SHA-256."
                },
                {
                  "id": "d",
                  "text": "SHA-3",
                  "explanation": "Es el estándar más moderno de la familia SHA."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q23",
              "question": "¿Qué orden de volatilidad es correcto según RFC 3227?",
              "options": [
                {
                  "id": "a",
                  "text": "Disco → RAM → Registros CPU → Backups",
                  "explanation": "Al revés: la RAM y los registros se pierden antes que el disco."
                },
                {
                  "id": "b",
                  "text": "Backups → Disco → RAM → Registros CPU",
                  "explanation": "Es el orden inverso; los backups son lo menos volátil."
                },
                {
                  "id": "c",
                  "text": "Registros CPU → RAM → Disco → Backups",
                  "explanation": "Correcto. Se captura primero lo que antes se pierde: lo más volátil primero."
                },
                {
                  "id": "d",
                  "text": "RAM → Backups → Disco → Registros CPU",
                  "explanation": "Los registros de la CPU son lo primero que se pierde."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q24",
              "question": "¿Qué archivo en Windows almacena evidencias de ejecución de programas?",
              "options": [
                {
                  "id": "a",
                  "text": "hosts",
                  "explanation": "Resuelve nombres localmente; no registra ejecuciones."
                },
                {
                  "id": "b",
                  "text": "pagefile.sys",
                  "explanation": "Es el archivo de paginación de la memoria virtual."
                },
                {
                  "id": "c",
                  "text": "boot.ini",
                  "explanation": "Era la configuración de arranque de Windows antiguos."
                },
                {
                  "id": "d",
                  "text": "Prefetch",
                  "explanation": "Correcto. La carpeta Prefetch guarda qué programas se ejecutaron y cuándo."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q25",
              "question": "¿Qué herramienta gráfica open source permite análisis forense completo de discos?",
              "options": [
                {
                  "id": "a",
                  "text": "Autopsy",
                  "explanation": "Correcto. Es la interfaz gráfica de The Sleuth Kit para analizar imágenes de disco."
                },
                {
                  "id": "b",
                  "text": "Wireshark",
                  "explanation": "Analiza tráfico de red, no discos."
                },
                {
                  "id": "c",
                  "text": "Nmap",
                  "explanation": "Escanea puertos."
                },
                {
                  "id": "d",
                  "text": "Volatility",
                  "explanation": "Analiza volcados de memoria RAM, no discos, y es de línea de comandos."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q26",
              "question": "¿Qué técnica ayuda a correlacionar eventos en una investigación forense?",
              "options": [
                {
                  "id": "a",
                  "text": "Escaneo de puertos",
                  "explanation": "Sirve para descubrir servicios, no para reconstruir hechos."
                },
                {
                  "id": "b",
                  "text": "Timeline análisis",
                  "explanation": "Correcto. Ordena los eventos en el tiempo para reconstruir qué pasó."
                },
                {
                  "id": "c",
                  "text": "Desfragmentación",
                  "explanation": "Puede destruir evidencias en el disco."
                },
                {
                  "id": "d",
                  "text": "Balanceo de carga",
                  "explanation": "Reparte tráfico entre servidores."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q27",
              "question": "¿Qué buenas prácticas deben aplicarse al trabajar sobre una imagen forense?",
              "options": [
                {
                  "id": "a",
                  "text": "Trabajar sobre el disco original para ir más rápido",
                  "explanation": "Se podría alterar la evidencia y dejaría de ser válida."
                },
                {
                  "id": "b",
                  "text": "Encender el equipo y navegar por los archivos",
                  "explanation": "Modifica fechas y datos del sistema."
                },
                {
                  "id": "c",
                  "text": "Trabajar siempre sobre copias verificadas por hash",
                  "explanation": "Correcto. El original no se toca y el hash demuestra que la copia es idéntica."
                },
                {
                  "id": "d",
                  "text": "Borrar los temporales antes de analizar",
                  "explanation": "Se destruirían posibles evidencias."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q28",
              "question": "¿Cuál es el objetivo principal del análisis forense digital?",
              "options": [
                {
                  "id": "a",
                  "text": "Recuperar el servicio lo antes posible",
                  "explanation": "Eso es el objetivo de la respuesta a incidentes; el forense busca pruebas."
                },
                {
                  "id": "b",
                  "text": "Instalar parches de seguridad",
                  "explanation": "Es una medida preventiva."
                },
                {
                  "id": "c",
                  "text": "Hacer copias de seguridad",
                  "explanation": "Es una medida de recuperación."
                },
                {
                  "id": "d",
                  "text": "Reconstruir hechos con rigor técnico y validez probatoria",
                  "explanation": "Correcto. Saber qué pasó, cómo y quién, con pruebas válidas."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut1-q29",
              "question": "¿Qué buena práctica protege las copias de seguridad frente a ransomware?",
              "options": [
                {
                  "id": "a",
                  "text": "Backups inmutables y aislados (offline)",
                  "explanation": "Correcto. El ransomware no puede cifrar ni borrar lo que no puede modificar o no ve."
                },
                {
                  "id": "b",
                  "text": "Guardar los backups en el mismo servidor",
                  "explanation": "Si cifran el servidor, cifran también los backups."
                },
                {
                  "id": "c",
                  "text": "Hacer backups solo una vez al año",
                  "explanation": "Se perderían casi todos los datos recientes."
                },
                {
                  "id": "d",
                  "text": "Compartir la carpeta de backups con todos los usuarios",
                  "explanation": "Facilita que el ransomware llegue a ellas."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut2",
          "title": "Unidad 2",
          "questions": [
            {
              "id": "sad-ut2-q1",
              "question": "¿Qué diferencia principal existe entre amenazas lógicas y físicas?",
              "options": [
                {
                  "id": "a",
                  "text": "Las lógicas siempre se producen por errores humanos",
                  "explanation": "Las lógicas también pueden ser ataques intencionados, no solo errores."
                },
                {
                  "id": "b",
                  "text": "Ambas afectan únicamente a software",
                  "explanation": "Las físicas afectan al hardware y a las instalaciones."
                },
                {
                  "id": "c",
                  "text": "Las lógicas afectan a la información digital, las físicas al hardware e instalaciones",
                  "explanation": "Correcto. Lógicas → información y software; físicas → hardware e instalaciones."
                },
                {
                  "id": "d",
                  "text": "Las físicas incluyen solo malware",
                  "explanation": "El malware es una amenaza lógica."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q2",
              "question": "¿Qué es un ataque fileless?",
              "options": [
                {
                  "id": "a",
                  "text": "Un ataque basado en ingeniería social",
                  "explanation": "La ingeniería social engaña a personas; fileless es una forma de ejecutar el ataque."
                },
                {
                  "id": "b",
                  "text": "Un gusano que se propaga por USB",
                  "explanation": "Un gusano por USB sí deja archivos."
                },
                {
                  "id": "c",
                  "text": "Un virus que infecta documentos de texto",
                  "explanation": "Un virus de documentos infecta archivos en disco."
                },
                {
                  "id": "d",
                  "text": "Un ataque que se ejecuta en memoria sin dejar archivos en disco",
                  "explanation": "Correcto. Vive en memoria (PowerShell, WMI…) y deja muy poco rastro en disco."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q3",
              "question": "¿Qué fases componen la anatomía clásica de un ataque?",
              "options": [
                {
                  "id": "a",
                  "text": "Explotación y recuperación de sistemas",
                  "explanation": "Faltan las primeras fases, y la recuperación es tarea del defensor."
                },
                {
                  "id": "b",
                  "text": "Escaneo, borrado y reinstalación",
                  "explanation": "No son fases de un ataque."
                },
                {
                  "id": "c",
                  "text": "Reconocimiento, cifrado y borrado de datos",
                  "explanation": "Incompleto: cifrar o borrar sería solo la acción final."
                },
                {
                  "id": "d",
                  "text": "Reconocimiento, entrega, explotación, persistencia, C2 y acciones finales",
                  "explanation": "Correcto. Es la cadena de ataque (kill chain) simplificada."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q4",
              "question": "¿Qué característica define a un gusano (worm)?",
              "options": [
                {
                  "id": "a",
                  "text": "Infecta únicamente documentos PDF",
                  "explanation": "Infecta mucho más que PDFs."
                },
                {
                  "id": "b",
                  "text": "Es un tipo de firewall",
                  "explanation": "Un firewall es una defensa, no malware."
                },
                {
                  "id": "c",
                  "text": "Su capacidad de autorreplicación y propagación en red",
                  "explanation": "Correcto. Se copia a sí mismo y se propaga por la red sin ayuda."
                },
                {
                  "id": "d",
                  "text": "Necesita siempre interacción del usuario",
                  "explanation": "Al contrario: no necesita que el usuario haga nada."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q5",
              "question": "¿Qué define a un troyano?",
              "options": [
                {
                  "id": "a",
                  "text": "Protocolo de comunicación seguro",
                  "explanation": "No es un protocolo."
                },
                {
                  "id": "b",
                  "text": "Malware que cifra datos automáticamente",
                  "explanation": "Eso es un ransomware."
                },
                {
                  "id": "c",
                  "text": "Ataque de denegación de servicio",
                  "explanation": "Eso es un ataque DoS."
                },
                {
                  "id": "d",
                  "text": "Programa malicioso que aparenta ser legítimo y abre puertas traseras",
                  "explanation": "Correcto. Se disfraza de programa legítimo y suele abrir una puerta trasera."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q6",
              "question": "¿Qué hace un ransomware?",
              "options": [
                {
                  "id": "a",
                  "text": "Bloquea únicamente hardware",
                  "explanation": "Cifra datos, no bloquea hardware."
                },
                {
                  "id": "b",
                  "text": "Cifra datos y exige rescate",
                  "explanation": "Correcto. Cifra los datos y pide un rescate para recuperarlos."
                },
                {
                  "id": "c",
                  "text": "Instala actualizaciones de seguridad",
                  "explanation": "Es justo lo contrario de un malware."
                },
                {
                  "id": "d",
                  "text": "Abre un túnel VPN",
                  "explanation": "No crea túneles VPN."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q7",
              "question": "¿Qué es un sandbox en ciberseguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Sistema redundante de alta disponibilidad",
                  "explanation": "Eso es redundancia / alta disponibilidad."
                },
                {
                  "id": "b",
                  "text": "Algoritmo de cifrado simétrico",
                  "explanation": "No es un algoritmo de cifrado."
                },
                {
                  "id": "c",
                  "text": "Entorno controlado para ejecutar y analizar malware",
                  "explanation": "Correcto. Entorno aislado para ejecutar malware y analizarlo sin riesgo."
                },
                {
                  "id": "d",
                  "text": "Copia de seguridad cifrada",
                  "explanation": "No es una copia de seguridad."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q8",
              "question": "¿Qué permite observar el análisis dinámico en sandbox?",
              "options": [
                {
                  "id": "a",
                  "text": "Solo el código fuente del malware",
                  "explanation": "El código fuente se mira en el análisis estático (y casi nunca se tiene)."
                },
                {
                  "id": "b",
                  "text": "Las patentes de software registradas",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "c",
                  "text": "Únicamente tráfico cifrado TLS",
                  "explanation": "Ve mucho más que el tráfico TLS."
                },
                {
                  "id": "d",
                  "text": "Procesos, conexiones de red y cambios en el sistema",
                  "explanation": "Correcto. Ejecuta la muestra y observa los procesos, las conexiones y los cambios en el sistema."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q9",
              "question": "¿Qué herramienta se usa para detectar persistencia en Windows?",
              "options": [
                {
                  "id": "a",
                  "text": "Microsoft Word",
                  "explanation": "Word es un procesador de textos."
                },
                {
                  "id": "b",
                  "text": "Sysinternals Autoruns",
                  "explanation": "Correcto. Autoruns muestra todo lo que arranca solo: servicios, claves Run, tareas…"
                },
                {
                  "id": "c",
                  "text": "WinRAR",
                  "explanation": "WinRAR comprime archivos."
                },
                {
                  "id": "d",
                  "text": "Paint",
                  "explanation": "Paint es un editor de imágenes."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q10",
              "question": "¿Qué función principal tiene un antivirus?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituir protocolos de comunicación",
                  "explanation": "No sustituye protocolos."
                },
                {
                  "id": "b",
                  "text": "Detectar y eliminar software malicioso",
                  "explanation": "Correcto. Detecta y elimina software malicioso."
                },
                {
                  "id": "c",
                  "text": "Crear reglas de firewall",
                  "explanation": "Las reglas las gestiona el firewall."
                },
                {
                  "id": "d",
                  "text": "Cifrar discos duros automáticamente",
                  "explanation": "Eso lo hace el cifrado de disco (BitLocker)."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q11",
              "question": "¿Qué comando en Linux permite listar procesos activos?",
              "options": [
                {
                  "id": "a",
                  "text": "mkdir",
                  "explanation": "mkdir crea directorios."
                },
                {
                  "id": "b",
                  "text": "ps aux",
                  "explanation": "Correcto. ps aux lista todos los procesos de todos los usuarios."
                },
                {
                  "id": "c",
                  "text": "cp -r",
                  "explanation": "cp -r copia de forma recursiva."
                },
                {
                  "id": "d",
                  "text": "chmod",
                  "explanation": "chmod cambia permisos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q12",
              "question": "¿Qué comando en PowerShell obtiene conexiones de red?",
              "options": [
                {
                  "id": "a",
                  "text": "Get-NetTCPConnection",
                  "explanation": "Correcto. Muestra las conexiones TCP del equipo (como netstat)."
                },
                {
                  "id": "b",
                  "text": "Get-Date",
                  "explanation": "Get-Date devuelve la fecha y la hora."
                },
                {
                  "id": "c",
                  "text": "Stop-Service",
                  "explanation": "Stop-Service detiene un servicio."
                },
                {
                  "id": "d",
                  "text": "Get-Item",
                  "explanation": "Get-Item obtiene un archivo o carpeta."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q13",
              "question": "¿Qué aporta el cifrado TLS en redes públicas?",
              "options": [
                {
                  "id": "a",
                  "text": "Solo disponibilidad del servicio",
                  "explanation": "No garantiza la disponibilidad."
                },
                {
                  "id": "b",
                  "text": "Instalación automática de drivers",
                  "explanation": "No instala drivers."
                },
                {
                  "id": "c",
                  "text": "Confidencialidad e integridad de la comunicación",
                  "explanation": "Correcto. Cifra (confidencialidad) y detecta alteraciones (integridad)."
                },
                {
                  "id": "d",
                  "text": "Aceleración del tráfico",
                  "explanation": "No acelera el tráfico: añade algo de carga."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q14",
              "question": "¿Qué son los certificados X.509?",
              "options": [
                {
                  "id": "a",
                  "text": "Contraseñas de un solo uso",
                  "explanation": "Eso son contraseñas OTP."
                },
                {
                  "id": "b",
                  "text": "Discos cifrados por hardware",
                  "explanation": "No son discos."
                },
                {
                  "id": "c",
                  "text": "Algoritmos de hashing",
                  "explanation": "No son algoritmos de hash."
                },
                {
                  "id": "d",
                  "text": "Certificados digitales usados en TLS y firmas",
                  "explanation": "Correcto. Estándar de certificado digital: identidad + clave pública, firmados por una CA."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q15",
              "question": "¿Qué mejora introduce WPA3 frente a WPA2?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituye HTTPS en navegadores",
                  "explanation": "No sustituye HTTPS: protege la red wifi."
                },
                {
                  "id": "b",
                  "text": "Autenticación SAE resistente a ataques de diccionario",
                  "explanation": "Correcto. SAE sustituye al PSK de WPA2 e impide los ataques de diccionario offline."
                },
                {
                  "id": "c",
                  "text": "Garantiza disponibilidad de energía",
                  "explanation": "No tiene que ver con la energía."
                },
                {
                  "id": "d",
                  "text": "Instala antivirus en los clientes",
                  "explanation": "No instala antivirus."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q16",
              "question": "¿Qué es un rogue AP?",
              "options": [
                {
                  "id": "a",
                  "text": "Punto de acceso inalámbrico malicioso no autorizado",
                  "explanation": "Correcto. Punto de acceso no autorizado, por ejemplo para robar tráfico o credenciales."
                },
                {
                  "id": "b",
                  "text": "Un protocolo de VPN",
                  "explanation": "No es un protocolo de VPN."
                },
                {
                  "id": "c",
                  "text": "Un certificado autofirmado",
                  "explanation": "No es un certificado."
                },
                {
                  "id": "d",
                  "text": "Un firewall de nueva generación",
                  "explanation": "No es un firewall."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q17",
              "question": "¿Qué herramienta se usa para descubrir servicios expuestos?",
              "options": [
                {
                  "id": "a",
                  "text": "Nmap",
                  "explanation": "Correcto. Nmap escanea puertos y detecta servicios y versiones."
                },
                {
                  "id": "b",
                  "text": "Photoshop",
                  "explanation": "Photoshop es un editor de imágenes."
                },
                {
                  "id": "c",
                  "text": "Excel",
                  "explanation": "Excel es una hoja de cálculo."
                },
                {
                  "id": "d",
                  "text": "Gmail",
                  "explanation": "Gmail es un correo."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q18",
              "question": "¿Qué comando en Linux detiene un servicio con systemd?",
              "options": [
                {
                  "id": "a",
                  "text": "systemctl stop <servicio>",
                  "explanation": "Correcto. systemctl stop detiene el servicio (start, enable y disable para lo demás)."
                },
                {
                  "id": "b",
                  "text": "pwd",
                  "explanation": "pwd muestra el directorio actual."
                },
                {
                  "id": "c",
                  "text": "echo \"hola\"",
                  "explanation": "echo imprime texto."
                },
                {
                  "id": "d",
                  "text": "ls -l",
                  "explanation": "ls -l lista archivos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q19",
              "question": "¿Qué diferencia existe entre HIDS y NIDS?",
              "options": [
                {
                  "id": "a",
                  "text": "HIDS analiza host y registros, NIDS monitoriza tráfico de red",
                  "explanation": "Correcto. HIDS vigila un equipo (logs, archivos); NIDS, el tráfico de red (Snort, Suricata)."
                },
                {
                  "id": "b",
                  "text": "HIDS y NIDS son protocolos de cifrado",
                  "explanation": "Son sistemas de detección de intrusos, no de cifrado."
                },
                {
                  "id": "c",
                  "text": "HIDS inspecciona la nube, NIDS solo discos duros",
                  "explanation": "Incorrecto: el HIDS va en un equipo y el NIDS en la red."
                },
                {
                  "id": "d",
                  "text": "Ambos analizan solo firewalls",
                  "explanation": "Analizan equipos y tráfico, no solo firewalls."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q20",
              "question": "¿Qué aporta la correlación de eventos en SIEM?",
              "options": [
                {
                  "id": "a",
                  "text": "Aumentar la capacidad de disco",
                  "explanation": "No aumenta el disco."
                },
                {
                  "id": "b",
                  "text": "Evitar cifrado de backups",
                  "explanation": "No tiene relación con los backups."
                },
                {
                  "id": "c",
                  "text": "Reducir falsos positivos y mejorar detección",
                  "explanation": "Correcto. Relaciona eventos de varias fuentes: detecta ataques reales y filtra ruido."
                },
                {
                  "id": "d",
                  "text": "Instalar drivers automáticamente",
                  "explanation": "No instala drivers."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT2"
            },
            {
              "id": "sad-ut2-q21",
              "question": "¿Qué herramienta se usa comúnmente para crear imágenes forenses en Linux?",
              "options": [
                {
                  "id": "a",
                  "text": "tar",
                  "explanation": "Empaqueta archivos, pero no copia el disco bit a bit."
                },
                {
                  "id": "b",
                  "text": "dd / dcfldd",
                  "explanation": "Correcto. Hacen una copia bit a bit del disco; dcfldd además calcula hashes."
                },
                {
                  "id": "c",
                  "text": "rsync",
                  "explanation": "Sincroniza archivos, sin espacio libre ni borrados."
                },
                {
                  "id": "d",
                  "text": "cp",
                  "explanation": "Copia archivos sueltos, no una imagen del disco."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut2-q22",
              "question": "¿Qué comando calcula el hash SHA256 de un archivo en Linux?",
              "options": [
                {
                  "id": "a",
                  "text": "md5",
                  "explanation": "Usaría MD5, que está obsoleto, y en Linux el comando es md5sum."
                },
                {
                  "id": "b",
                  "text": "hashcat",
                  "explanation": "Sirve para romper contraseñas a partir de hashes."
                },
                {
                  "id": "c",
                  "text": "sha256sum",
                  "explanation": "Correcto. Por ejemplo: sha256sum imagen.dd"
                },
                {
                  "id": "d",
                  "text": "chmod",
                  "explanation": "Cambia permisos."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut2-q23",
              "question": "¿Qué herramienta permite analizar volcados de memoria RAM?",
              "options": [
                {
                  "id": "a",
                  "text": "Autopsy",
                  "explanation": "Analiza imágenes de disco."
                },
                {
                  "id": "b",
                  "text": "Wireshark",
                  "explanation": "Analiza tráfico de red."
                },
                {
                  "id": "c",
                  "text": "fdisk",
                  "explanation": "Gestiona particiones."
                },
                {
                  "id": "d",
                  "text": "Volatility",
                  "explanation": "Correcto. Analiza volcados de RAM: procesos, conexiones, malware en memoria."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut2-q24",
              "question": "¿Qué artefacto de red permite analizar tráfico capturado?",
              "options": [
                {
                  "id": "a",
                  "text": "PCAP",
                  "explanation": "Correcto. Es el archivo de captura que se abre con Wireshark o tcpdump."
                },
                {
                  "id": "b",
                  "text": "Prefetch",
                  "explanation": "Es un artefacto de Windows sobre programas ejecutados."
                },
                {
                  "id": "c",
                  "text": "auth.log",
                  "explanation": "Registra autenticaciones en Linux."
                },
                {
                  "id": "d",
                  "text": "Registro de Windows",
                  "explanation": "Guarda configuración del sistema, no tráfico."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut2-q25",
              "question": "¿Qué acción corresponde a la fase de contención?",
              "options": [
                {
                  "id": "a",
                  "text": "Reinstalar todo el sistema",
                  "explanation": "Eso es erradicación/recuperación, más adelante."
                },
                {
                  "id": "b",
                  "text": "Aislar un equipo infectado de la red",
                  "explanation": "Correcto. Se frena la propagación antes de limpiar."
                },
                {
                  "id": "c",
                  "text": "Redactar el informe final",
                  "explanation": "Se hace al cierre, en lecciones aprendidas."
                },
                {
                  "id": "d",
                  "text": "Comprar un nuevo antivirus",
                  "explanation": "No es una acción inmediata de contención."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut2-q26",
              "question": "¿Qué es un IoC (Indicator of Compromise)?",
              "options": [
                {
                  "id": "a",
                  "text": "Un tipo de malware",
                  "explanation": "Es una pista que delata el ataque, no el malware en sí."
                },
                {
                  "id": "b",
                  "text": "Un certificado digital",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "c",
                  "text": "Evidencia técnica observable de posible intrusión",
                  "explanation": "Correcto. Por ejemplo un hash, una IP o un dominio malicioso."
                },
                {
                  "id": "d",
                  "text": "Una política de contraseñas",
                  "explanation": "Es una medida preventiva."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut2-q27",
              "question": "¿Cuál de los siguientes es un ejemplo de IoC?",
              "options": [
                {
                  "id": "a",
                  "text": "Una contraseña robusta",
                  "explanation": "Es una buena práctica, no un indicio de ataque."
                },
                {
                  "id": "b",
                  "text": "Un parche de seguridad",
                  "explanation": "Es una medida de corrección."
                },
                {
                  "id": "c",
                  "text": "Una política de backups",
                  "explanation": "Es una medida preventiva."
                },
                {
                  "id": "d",
                  "text": "Hash SHA256 de un binario malicioso",
                  "explanation": "Correcto. Permite buscar ese mismo malware en otros equipos."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut2-q28",
              "question": "¿Qué fase elimina la causa raíz del incidente antes de volver a producción?",
              "options": [
                {
                  "id": "a",
                  "text": "Erradicación",
                  "explanation": "Correcto. Se elimina el malware, la cuenta comprometida o la vulnerabilidad."
                },
                {
                  "id": "b",
                  "text": "Contención",
                  "explanation": "Solo frena la propagación; la causa sigue ahí."
                },
                {
                  "id": "c",
                  "text": "Preparación",
                  "explanation": "Es antes del incidente."
                },
                {
                  "id": "d",
                  "text": "Lecciones aprendidas",
                  "explanation": "Es al final, para mejorar."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut3",
          "title": "Unidad 3",
          "questions": [
            {
              "id": "sad-ut3-q1",
              "question": "¿Qué riesgo principal enfrentan las redes públicas?",
              "options": [
                {
                  "id": "a",
                  "text": "Balanceo de carga",
                  "explanation": "El balanceo de carga es una técnica de disponibilidad, no un riesgo."
                },
                {
                  "id": "b",
                  "text": "Alta disponibilidad",
                  "explanation": "La alta disponibilidad es algo deseable, no un riesgo."
                },
                {
                  "id": "c",
                  "text": "Redundancia de hardware",
                  "explanation": "La redundancia es una protección, no un riesgo."
                },
                {
                  "id": "d",
                  "text": "Ataques MITM y exposición de datos",
                  "explanation": "Correcto. Cualquiera en la misma red puede interceptar el tráfico (Man-in-the-Middle)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q2",
              "question": "¿Qué escenario requiere mayores controles de seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Administración remota de sistemas críticos",
                  "explanation": "Correcto. Un acceso con privilegios a sistemas críticos es el objetivo más valioso para un atacante."
                },
                {
                  "id": "b",
                  "text": "Acceso a correo personal",
                  "explanation": "Es un riesgo personal y menor."
                },
                {
                  "id": "c",
                  "text": "Teletrabajo básico",
                  "explanation": "Necesita controles, pero menos que administrar sistemas críticos."
                },
                {
                  "id": "d",
                  "text": "Acceso de usuario a SaaS",
                  "explanation": "El servicio SaaS ya aplica sus propios controles."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q3",
              "question": "¿Qué zona de red aloja servicios expuestos a Internet?",
              "options": [
                {
                  "id": "a",
                  "text": "Red interna",
                  "explanation": "La red interna nunca debe exponerse a Internet."
                },
                {
                  "id": "b",
                  "text": "Red de almacenamiento",
                  "explanation": "La red de almacenamiento es interna."
                },
                {
                  "id": "c",
                  "text": "VLAN de gestión",
                  "explanation": "La VLAN de gestión es solo para administrar y nunca se expone."
                },
                {
                  "id": "d",
                  "text": "DMZ",
                  "explanation": "Correcto. Zona desmilitarizada entre Internet y la LAN para los servidores públicos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q4",
              "question": "¿Qué protocolo se usa para acceso remoto seguro a sistemas?",
              "options": [
                {
                  "id": "a",
                  "text": "FTP",
                  "explanation": "FTP transfiere archivos en claro."
                },
                {
                  "id": "b",
                  "text": "SSH",
                  "explanation": "Correcto. SSH cifra toda la sesión."
                },
                {
                  "id": "c",
                  "text": "HTTP",
                  "explanation": "HTTP no cifra y no es acceso remoto a sistemas."
                },
                {
                  "id": "d",
                  "text": "Telnet",
                  "explanation": "Telnet envía todo en claro, incluida la contraseña."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q5",
              "question": "¿Qué protocolo de transferencia segura se basa en SSH?",
              "options": [
                {
                  "id": "a",
                  "text": "TFTP",
                  "explanation": "TFTP no tiene autenticación ni cifrado."
                },
                {
                  "id": "b",
                  "text": "SFTP",
                  "explanation": "Correcto. SFTP funciona dentro de SSH (puerto 22)."
                },
                {
                  "id": "c",
                  "text": "SMB",
                  "explanation": "SMB es la compartición de Windows; no se basa en SSH."
                },
                {
                  "id": "d",
                  "text": "FTP",
                  "explanation": "FTP va en claro y no usa SSH."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q6",
              "question": "¿Qué protocolo VPN destaca por su simplicidad y rendimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "L2F",
                  "explanation": "L2F es un protocolo antiguo de Cisco, en desuso."
                },
                {
                  "id": "b",
                  "text": "GRE",
                  "explanation": "GRE crea túneles, pero sin cifrado."
                },
                {
                  "id": "c",
                  "text": "PPTP",
                  "explanation": "PPTP es antiguo e inseguro."
                },
                {
                  "id": "d",
                  "text": "WireGuard",
                  "explanation": "Correcto. Poco código, criptografía moderna y muy rápido."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q7",
              "question": "¿Qué modo de VPN es más usado para redes site-to-site?",
              "options": [
                {
                  "id": "a",
                  "text": "IPsec",
                  "explanation": "Correcto. IPsec es el estándar para unir sedes (site-to-site)."
                },
                {
                  "id": "b",
                  "text": "PPTP",
                  "explanation": "PPTP es inseguro y se usaba para clientes remotos."
                },
                {
                  "id": "c",
                  "text": "WireGuard",
                  "explanation": "WireGuard puede hacerlo, pero en empresas lo más extendido es IPsec."
                },
                {
                  "id": "d",
                  "text": "SSL",
                  "explanation": "La VPN SSL se usa sobre todo para el acceso remoto de usuarios."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q8",
              "question": "¿Qué mecanismo de autenticación es más seguro?",
              "options": [
                {
                  "id": "a",
                  "text": "Usuario/clave única",
                  "explanation": "Es un único factor."
                },
                {
                  "id": "b",
                  "text": "Contraseña simple",
                  "explanation": "Es la opción más débil."
                },
                {
                  "id": "c",
                  "text": "IP estática",
                  "explanation": "Una IP no identifica a la persona y se puede suplantar."
                },
                {
                  "id": "d",
                  "text": "MFA",
                  "explanation": "Correcto. Varios factores distintos: aunque roben la contraseña, no basta."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q9",
              "question": "¿Qué técnica evita conexiones inseguras en navegadores?",
              "options": [
                {
                  "id": "a",
                  "text": "RIP",
                  "explanation": "RIP es un protocolo de enrutamiento."
                },
                {
                  "id": "b",
                  "text": "NAT",
                  "explanation": "NAT traduce direcciones; no obliga a usar HTTPS."
                },
                {
                  "id": "c",
                  "text": "SNMP",
                  "explanation": "SNMP sirve para monitorizar la red."
                },
                {
                  "id": "d",
                  "text": "HSTS",
                  "explanation": "Correcto. HSTS obliga al navegador a usar siempre HTTPS con ese sitio."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q10",
              "question": "¿Qué protocolo de autenticación y contabilidad se usa con VPN?",
              "options": [
                {
                  "id": "a",
                  "text": "SMTP",
                  "explanation": "SMTP es para enviar correo."
                },
                {
                  "id": "b",
                  "text": "SNMP",
                  "explanation": "SNMP es para gestionar y monitorizar la red."
                },
                {
                  "id": "c",
                  "text": "RADIUS",
                  "explanation": "Correcto. RADIUS centraliza autenticación, autorización y contabilidad (AAA)."
                },
                {
                  "id": "d",
                  "text": "ARP",
                  "explanation": "ARP resuelve IP a MAC."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q11",
              "question": "¿Qué segmento debe contener servidores críticos internos?",
              "options": [
                {
                  "id": "a",
                  "text": "Internet",
                  "explanation": "Internet no es un segmento tuyo."
                },
                {
                  "id": "b",
                  "text": "Red interna protegida",
                  "explanation": "Correcto. Los servidores internos críticos van en la red interna protegida, sin exposición."
                },
                {
                  "id": "c",
                  "text": "DMZ",
                  "explanation": "La DMZ es para los servicios públicos."
                },
                {
                  "id": "d",
                  "text": "Zona pública",
                  "explanation": "Nunca en una zona pública."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q12",
              "question": "¿Qué protocolo es preferible para transferir archivos en seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "FTP",
                  "explanation": "FTP va en claro."
                },
                {
                  "id": "b",
                  "text": "TFTP",
                  "explanation": "TFTP no tiene autenticación ni cifrado."
                },
                {
                  "id": "c",
                  "text": "SFTP",
                  "explanation": "Correcto. SFTP cifra todo usando SSH."
                },
                {
                  "id": "d",
                  "text": "SMB sin cifrar",
                  "explanation": "Sin cifrado, los datos viajan legibles."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q13",
              "question": "¿Qué mecanismo usa WireGuard para cifrado?",
              "options": [
                {
                  "id": "a",
                  "text": "ChaCha20-Poly1305",
                  "explanation": "Correcto. WireGuard usa ChaCha20 para cifrar y Poly1305 para autenticar."
                },
                {
                  "id": "b",
                  "text": "DES",
                  "explanation": "DES está roto desde hace años."
                },
                {
                  "id": "c",
                  "text": "RC4",
                  "explanation": "RC4 es inseguro."
                },
                {
                  "id": "d",
                  "text": "3DES",
                  "explanation": "3DES está obsoleto."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q14",
              "question": "¿Qué servicio centraliza identidades y políticas en Windows?",
              "options": [
                {
                  "id": "a",
                  "text": "Active Directory",
                  "explanation": "Correcto. Centraliza usuarios, equipos, grupos y directivas (GPO) en Windows."
                },
                {
                  "id": "b",
                  "text": "Apache",
                  "explanation": "Apache es un servidor web."
                },
                {
                  "id": "c",
                  "text": "MySQL",
                  "explanation": "MySQL es una base de datos."
                },
                {
                  "id": "d",
                  "text": "Squid",
                  "explanation": "Squid es un proxy."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q15",
              "question": "¿Qué ataque se basa en suplantar direcciones ARP?",
              "options": [
                {
                  "id": "a",
                  "text": "ARP spoofing",
                  "explanation": "Correcto. Envía respuestas ARP falsas para hacerse pasar por otro equipo (MITM)."
                },
                {
                  "id": "b",
                  "text": "Buffer overflow",
                  "explanation": "Desborda la memoria de un programa."
                },
                {
                  "id": "c",
                  "text": "SQL injection",
                  "explanation": "Inyecta SQL en una aplicación."
                },
                {
                  "id": "d",
                  "text": "Sniffing DNS",
                  "explanation": "Captura tráfico DNS; no falsifica ARP."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q16",
              "question": "¿Qué control impide movimientos laterales en redes segmentadas?",
              "options": [
                {
                  "id": "a",
                  "text": "Hub",
                  "explanation": "Un hub reenvía todo a todos: lo contrario de segmentar."
                },
                {
                  "id": "b",
                  "text": "Broadcast",
                  "explanation": "Broadcast es difusión, no un control."
                },
                {
                  "id": "c",
                  "text": "NAT sin reglas",
                  "explanation": "NAT sin reglas no filtra el tráfico entre segmentos."
                },
                {
                  "id": "d",
                  "text": "ACLs",
                  "explanation": "Correcto. Las ACL permiten o deniegan el tráfico entre segmentos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q17",
              "question": "¿Qué comando permite comprobar certificados en remoto?",
              "options": [
                {
                  "id": "a",
                  "text": "ping",
                  "explanation": "ping solo comprueba la conectividad."
                },
                {
                  "id": "b",
                  "text": "openssl s_client",
                  "explanation": "Correcto. Conecta por TLS y muestra el certificado y su cadena."
                },
                {
                  "id": "c",
                  "text": "traceroute",
                  "explanation": "traceroute muestra la ruta."
                },
                {
                  "id": "d",
                  "text": "netstat",
                  "explanation": "netstat muestra las conexiones locales."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q18",
              "question": "¿Qué función realiza un bastion host?",
              "options": [
                {
                  "id": "a",
                  "text": "Balancea carga web",
                  "explanation": "Eso es un balanceador."
                },
                {
                  "id": "b",
                  "text": "Filtra y controla acceso administrativo",
                  "explanation": "Correcto. Es el único punto de entrada, endurecido, para administrar (jump host)."
                },
                {
                  "id": "c",
                  "text": "Analiza logs",
                  "explanation": "Eso es un SIEM."
                },
                {
                  "id": "d",
                  "text": "Actúa como servidor DNS",
                  "explanation": "No es un servidor DNS."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q19",
              "question": "¿Qué práctica mejora seguridad en SSH?",
              "options": [
                {
                  "id": "a",
                  "text": "Abrir el puerto 23",
                  "explanation": "El puerto 23 es Telnet: inseguro."
                },
                {
                  "id": "b",
                  "text": "Deshabilitar autenticación por contraseña",
                  "explanation": "Correcto. Usar solo claves públicas evita los ataques de fuerza bruta a contraseñas."
                },
                {
                  "id": "c",
                  "text": "Usar Telnet en paralelo",
                  "explanation": "Telnet va en claro."
                },
                {
                  "id": "d",
                  "text": "Permitir root login directo",
                  "explanation": "Entrar como root directamente es un riesgo: mejor un usuario normal con sudo."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q20",
              "question": "¿Qué sistema facilita contraseñas temporales para accesos críticos?",
              "options": [
                {
                  "id": "a",
                  "text": "PAM",
                  "explanation": "Correcto. PAM (Privileged Access Management) da credenciales temporales y controladas para cuentas privilegiadas."
                },
                {
                  "id": "b",
                  "text": "DHCP",
                  "explanation": "DHCP asigna IPs."
                },
                {
                  "id": "c",
                  "text": "NTP",
                  "explanation": "NTP sincroniza la hora."
                },
                {
                  "id": "d",
                  "text": "FTP",
                  "explanation": "FTP transfiere archivos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT3"
            },
            {
              "id": "sad-ut3-q21",
              "question": "¿Qué diferencia hay entre Split Tunneling y Full Tunneling en una VPN?",
              "options": [
                {
                  "id": "a",
                  "text": "Split cifra y Full no",
                  "explanation": "Los dos cifran lo que pasa por el túnel."
                },
                {
                  "id": "b",
                  "text": "Full solo se usa en VPN site-to-site",
                  "explanation": "También se usa en acceso remoto."
                },
                {
                  "id": "c",
                  "text": "Split envía solo tráfico corporativo por la VPN y Full envía todo el tráfico",
                  "explanation": "Correcto. Full es más controlado; Split ahorra ancho de banda."
                },
                {
                  "id": "d",
                  "text": "Son dos nombres para lo mismo",
                  "explanation": "Se diferencian en qué tráfico pasa por la VPN."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut4",
          "title": "Unidad 4",
          "questions": [
            {
              "id": "sad-ut4-q1",
              "question": "¿Cuál es la función principal de un cortafuegos?",
              "options": [
                {
                  "id": "a",
                  "text": "Gestionar usuarios del sistema.",
                  "explanation": "Gestionar usuarios es cosa del directorio (AD, LDAP)."
                },
                {
                  "id": "b",
                  "text": "Aumentar la velocidad de la red.",
                  "explanation": "No acelera la red."
                },
                {
                  "id": "c",
                  "text": "Realizar copias de seguridad.",
                  "explanation": "No hace copias de seguridad."
                },
                {
                  "id": "d",
                  "text": "Controlar el tráfico entre zonas con distintos niveles de confianza.",
                  "explanation": "Correcto. Filtra el tráfico entre zonas de distinta confianza: Internet, DMZ, LAN."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q2",
              "question": "¿Qué principio de seguridad debe aplicarse en las políticas de firewall?",
              "options": [
                {
                  "id": "a",
                  "text": "Deny-by-default.",
                  "explanation": "Correcto. Se bloquea todo salvo lo permitido expresamente."
                },
                {
                  "id": "b",
                  "text": "Permitir todo el tráfico.",
                  "explanation": "Permitir todo anula el firewall."
                },
                {
                  "id": "c",
                  "text": "Acceso anónimo.",
                  "explanation": "El acceso anónimo es inseguro."
                },
                {
                  "id": "d",
                  "text": "Configuración abierta.",
                  "explanation": "Una configuración abierta es lo contrario de lo que se busca."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q3",
              "question": "¿Dónde se ubican habitualmente los servicios expuestos a Internet?",
              "options": [
                {
                  "id": "a",
                  "text": "VLAN de gestión.",
                  "explanation": "La VLAN de gestión es solo para administrar."
                },
                {
                  "id": "b",
                  "text": "Host local.",
                  "explanation": "Un host local no está expuesto."
                },
                {
                  "id": "c",
                  "text": "LAN interna.",
                  "explanation": "La LAN interna debe quedar protegida."
                },
                {
                  "id": "d",
                  "text": "DMZ.",
                  "explanation": "Correcto. Los servicios públicos van en la DMZ, separados de la LAN."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q4",
              "question": "¿Qué significa NGFW?",
              "options": [
                {
                  "id": "a",
                  "text": "Network Group Firewall.",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "b",
                  "text": "Network Global Firewall.",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "c",
                  "text": "New Gateway Firewall.",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "d",
                  "text": "Next Generation Firewall.",
                  "explanation": "Correcto. Next Generation Firewall: firewall de nueva generación."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q5",
              "question": "¿Qué característica añade un NGFW respecto a un firewall tradicional?",
              "options": [
                {
                  "id": "a",
                  "text": "Control de aplicaciones e identidad.",
                  "explanation": "Correcto. Identifica aplicaciones y usuarios, no solo IPs y puertos (y suele incluir IPS)."
                },
                {
                  "id": "b",
                  "text": "Solo filtrado por puerto.",
                  "explanation": "Filtrar solo por puerto es lo del firewall tradicional."
                },
                {
                  "id": "c",
                  "text": "Funciones de copia de seguridad.",
                  "explanation": "No hace copias de seguridad."
                },
                {
                  "id": "d",
                  "text": "Gestión de bases de datos.",
                  "explanation": "No gestiona bases de datos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q6",
              "question": "¿Qué tipo de firewall protege un equipo individual?",
              "options": [
                {
                  "id": "a",
                  "text": "Firewall de host.",
                  "explanation": "Correcto. Protege un solo equipo (Firewall de Windows, ufw)."
                },
                {
                  "id": "b",
                  "text": "WAF.",
                  "explanation": "El WAF protege aplicaciones web."
                },
                {
                  "id": "c",
                  "text": "Firewall de red.",
                  "explanation": "El firewall de red protege una red entera."
                },
                {
                  "id": "d",
                  "text": "Firewall perimetral.",
                  "explanation": "El perimetral protege el borde de la red."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q7",
              "question": "¿Cuál es la función principal de un WAF?",
              "options": [
                {
                  "id": "a",
                  "text": "Cifrar discos duros.",
                  "explanation": "No cifra discos."
                },
                {
                  "id": "b",
                  "text": "Proteger aplicaciones web frente a ataques HTTP.",
                  "explanation": "Correcto. Filtra las peticiones HTTP/HTTPS maliciosas antes de que lleguen a la web."
                },
                {
                  "id": "c",
                  "text": "Realizar balanceo de carga.",
                  "explanation": "El balanceo lo hace un balanceador."
                },
                {
                  "id": "d",
                  "text": "Gestionar usuarios locales.",
                  "explanation": "No gestiona usuarios."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q8",
              "question": "¿Qué ataque ayuda a mitigar un WAF?",
              "options": [
                {
                  "id": "a",
                  "text": "Fallos eléctricos.",
                  "explanation": "Contra fallos eléctricos sirve un SAI."
                },
                {
                  "id": "b",
                  "text": "Ataques físicos.",
                  "explanation": "Contra ataques físicos sirve la seguridad física."
                },
                {
                  "id": "c",
                  "text": "Problemas DNS locales.",
                  "explanation": "No resuelve problemas de DNS."
                },
                {
                  "id": "d",
                  "text": "SQL Injection.",
                  "explanation": "Correcto. Detecta patrones de inyección SQL, XSS, etc. en las peticiones."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q9",
              "question": "¿Qué analiza el filtrado por paquetes?",
              "options": [
                {
                  "id": "a",
                  "text": "Bases de datos.",
                  "explanation": "No mira bases de datos."
                },
                {
                  "id": "b",
                  "text": "Encabezados IP, puertos y protocolos.",
                  "explanation": "Correcto. Mira las cabeceras: IP de origen y destino, puertos y protocolo."
                },
                {
                  "id": "c",
                  "text": "Certificados digitales.",
                  "explanation": "No valida certificados."
                },
                {
                  "id": "d",
                  "text": "Usuarios autenticados.",
                  "explanation": "No sabe qué usuario hay detrás."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q10",
              "question": "¿Qué ventaja aporta el filtrado stateful?",
              "options": [
                {
                  "id": "a",
                  "text": "Elimina la necesidad de reglas.",
                  "explanation": "Sigue habiendo reglas."
                },
                {
                  "id": "b",
                  "text": "Reduce el uso de memoria.",
                  "explanation": "Usa más memoria: guarda una tabla de estados."
                },
                {
                  "id": "c",
                  "text": "Sustituye a los WAF.",
                  "explanation": "No sustituye a un WAF: no inspecciona la aplicación."
                },
                {
                  "id": "d",
                  "text": "Mantiene el estado de las conexiones.",
                  "explanation": "Correcto. Recuerda las conexiones y deja pasar las respuestas de las ya establecidas."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q11",
              "question": "¿Qué nivel de inspección reconoce aplicaciones independientemente del puerto utilizado?",
              "options": [
                {
                  "id": "a",
                  "text": "Stateful.",
                  "explanation": "Stateful sigue las conexiones, pero no reconoce aplicaciones."
                },
                {
                  "id": "b",
                  "text": "Filtrado por paquetes.",
                  "explanation": "Solo mira IP y puerto."
                },
                {
                  "id": "c",
                  "text": "Aplicación o DPI.",
                  "explanation": "Correcto. La inspección profunda (DPI) analiza el contenido y reconoce la aplicación."
                },
                {
                  "id": "d",
                  "text": "NAT.",
                  "explanation": "NAT traduce direcciones."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q12",
              "question": "¿Qué pretende evitar el control de tráfico saliente?",
              "options": [
                {
                  "id": "a",
                  "text": "La navegación web legítima.",
                  "explanation": "No pretende cortar la navegación legítima."
                },
                {
                  "id": "b",
                  "text": "La exfiltración de datos y la comunicación con servidores C2.",
                  "explanation": "Correcto. Impide que un malware saque datos o hable con su servidor de mando (C2)."
                },
                {
                  "id": "c",
                  "text": "El acceso de usuarios autorizados.",
                  "explanation": "No pretende bloquear a usuarios autorizados."
                },
                {
                  "id": "d",
                  "text": "La actualización de sistemas.",
                  "explanation": "Las actualizaciones deben seguir funcionando."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q13",
              "question": "¿Qué principio debe aplicarse al diseñar ACL?",
              "options": [
                {
                  "id": "a",
                  "text": "Configuración automática.",
                  "explanation": "La configuración automática no es un principio de diseño."
                },
                {
                  "id": "b",
                  "text": "Mínimo privilegio.",
                  "explanation": "Correcto. Se permite solo el tráfico estrictamente necesario."
                },
                {
                  "id": "c",
                  "text": "Acceso universal.",
                  "explanation": "Acceso universal es lo contrario."
                },
                {
                  "id": "d",
                  "text": "Máximo privilegio.",
                  "explanation": "Máximo privilegio es lo contrario."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q14",
              "question": "¿Qué problema se produce cuando una regla queda oculta por otra de mayor prioridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Logging.",
                  "explanation": "Logging es registrar eventos."
                },
                {
                  "id": "b",
                  "text": "NAT.",
                  "explanation": "NAT es traducir direcciones."
                },
                {
                  "id": "c",
                  "text": "Shadowing.",
                  "explanation": "Correcto. Una regla anterior y más general hace que la posterior nunca se aplique."
                },
                {
                  "id": "d",
                  "text": "Routing.",
                  "explanation": "Routing es encaminar."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q15",
              "question": "¿Qué elemento mejora la seguridad del acceso administrativo al perímetro?",
              "options": [
                {
                  "id": "a",
                  "text": "Proxy transparente.",
                  "explanation": "Un proxy transparente intercepta tráfico web de usuarios."
                },
                {
                  "id": "b",
                  "text": "DNS público.",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "c",
                  "text": "Bastion Host con MFA.",
                  "explanation": "Correcto. Un único punto de acceso administrativo, endurecido y con MFA."
                },
                {
                  "id": "d",
                  "text": "RAID.",
                  "explanation": "RAID es redundancia de discos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q16",
              "question": "¿Qué herramienta Linux ofrece una interfaz sencilla para gestionar reglas de firewall?",
              "options": [
                {
                  "id": "a",
                  "text": "Elastic.",
                  "explanation": "Elastic busca y analiza logs."
                },
                {
                  "id": "b",
                  "text": "Wireshark.",
                  "explanation": "Wireshark captura y analiza tráfico."
                },
                {
                  "id": "c",
                  "text": "Graylog.",
                  "explanation": "Graylog gestiona logs."
                },
                {
                  "id": "d",
                  "text": "UFW.",
                  "explanation": "Correcto. UFW (Uncomplicated Firewall) simplifica iptables/nftables."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q17",
              "question": "¿Qué herramienta de código abierto permite simular perímetros, DMZ y VPN mediante interfaz web?",
              "options": [
                {
                  "id": "a",
                  "text": "Tcpdump.",
                  "explanation": "tcpdump captura tráfico por consola."
                },
                {
                  "id": "b",
                  "text": "pfSense.",
                  "explanation": "Correcto. Firewall/router de código abierto con web: reglas, DMZ y VPN."
                },
                {
                  "id": "c",
                  "text": "Conntrack.",
                  "explanation": "conntrack muestra la tabla de conexiones del kernel."
                },
                {
                  "id": "d",
                  "text": "Nmap.",
                  "explanation": "Nmap escanea puertos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q18",
              "question": "¿Qué herramienta se utiliza habitualmente para escanear puertos durante las pruebas?",
              "options": [
                {
                  "id": "a",
                  "text": "Outlook.",
                  "explanation": "Outlook es un cliente de correo."
                },
                {
                  "id": "b",
                  "text": "Word.",
                  "explanation": "Word es un procesador de textos."
                },
                {
                  "id": "c",
                  "text": "Nmap.",
                  "explanation": "Correcto. Nmap escanea puertos y servicios."
                },
                {
                  "id": "d",
                  "text": "Notepad.",
                  "explanation": "Notepad es un editor de texto."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q19",
              "question": "¿Por qué es importante centralizar los logs en un SIEM?",
              "options": [
                {
                  "id": "a",
                  "text": "Para reducir el tráfico de red.",
                  "explanation": "No reduce el tráfico."
                },
                {
                  "id": "b",
                  "text": "Para eliminar alertas.",
                  "explanation": "No elimina alertas, las genera mejor."
                },
                {
                  "id": "c",
                  "text": "Para sustituir el firewall.",
                  "explanation": "No sustituye al firewall."
                },
                {
                  "id": "d",
                  "text": "Para correlacionar eventos y detectar incidentes.",
                  "explanation": "Correcto. Juntar los logs permite relacionar eventos y detectar incidentes."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q20",
              "question": "¿Qué tarea de mantenimiento ayuda a evitar la degradación de la seguridad?",
              "options": [
                {
                  "id": "a",
                  "text": "Desactivar logs.",
                  "explanation": "Sin logs no se detecta nada."
                },
                {
                  "id": "b",
                  "text": "Revisar reglas, aplicar parches y probar backups periódicamente.",
                  "explanation": "Correcto. Revisar reglas, parchear y probar backups mantiene la seguridad al día."
                },
                {
                  "id": "c",
                  "text": "Mantener reglas obsoletas.",
                  "explanation": "Las reglas obsoletas abren huecos."
                },
                {
                  "id": "d",
                  "text": "Eliminar la documentación.",
                  "explanation": "Sin documentación no se puede mantener ni auditar."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT4"
            },
            {
              "id": "sad-ut4-q21",
              "question": "¿Qué herramienta permite centralizar y correlacionar logs de firewalls, proxies y VPN?",
              "options": [
                {
                  "id": "a",
                  "text": "IDS",
                  "explanation": "Detecta intrusiones en el tráfico, pero no centraliza los logs de todo."
                },
                {
                  "id": "b",
                  "text": "VPN",
                  "explanation": "Crea túneles cifrados."
                },
                {
                  "id": "c",
                  "text": "NAT",
                  "explanation": "Traduce direcciones IP."
                },
                {
                  "id": "d",
                  "text": "SIEM",
                  "explanation": "Correcto. Recoge los registros de todos los equipos y genera alertas al relacionarlos."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut5",
          "title": "Unidad 5",
          "questions": [
            {
              "id": "sad-ut5-q1",
              "question": "¿Cuál es la función principal de un servidor proxy?",
              "options": [
                {
                  "id": "a",
                  "text": "Administrar usuarios locales.",
                  "explanation": "Administrar usuarios no es su función."
                },
                {
                  "id": "b",
                  "text": "Crear copias de seguridad.",
                  "explanation": "No hace copias de seguridad."
                },
                {
                  "id": "c",
                  "text": "Gestionar bases de datos.",
                  "explanation": "No gestiona bases de datos."
                },
                {
                  "id": "d",
                  "text": "Actuar como intermediario entre clientes y servidores.",
                  "explanation": "Correcto. Recibe las peticiones del cliente y las reenvía al servidor."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q2",
              "question": "¿Qué ventaja aporta la caché en un servidor proxy?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituye al firewall.",
                  "explanation": "Complementa al firewall, no lo sustituye."
                },
                {
                  "id": "b",
                  "text": "Elimina la necesidad de autenticación.",
                  "explanation": "La caché no tiene que ver con la autenticación."
                },
                {
                  "id": "c",
                  "text": "Aumenta el tráfico de red.",
                  "explanation": "Al contrario: lo reduce."
                },
                {
                  "id": "d",
                  "text": "Reduce el ancho de banda y la latencia.",
                  "explanation": "Correcto. Sirve desde la caché lo ya descargado: ahorra ancho de banda y responde antes."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q3",
              "question": "¿Qué cabecera HTTP permite conservar la IP original del cliente en un proxy?",
              "options": [
                {
                  "id": "a",
                  "text": "Cache-Control",
                  "explanation": "Cache-Control indica cómo se cachea."
                },
                {
                  "id": "b",
                  "text": "Content-Type",
                  "explanation": "Content-Type indica el tipo de contenido."
                },
                {
                  "id": "c",
                  "text": "User-Agent",
                  "explanation": "User-Agent identifica el navegador."
                },
                {
                  "id": "d",
                  "text": "X-Forwarded-For",
                  "explanation": "Correcto. Añade la IP original del cliente que pasa por el proxy."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q4",
              "question": "¿Qué tipo de proxy requiere configuración explícita en el cliente?",
              "options": [
                {
                  "id": "a",
                  "text": "Directo",
                  "explanation": "Correcto. El proxy directo (explícito o forward) se configura en el navegador o en el sistema."
                },
                {
                  "id": "b",
                  "text": "Interceptado",
                  "explanation": "Interceptado es otro nombre del transparente: no se configura en el cliente."
                },
                {
                  "id": "c",
                  "text": "Inverso",
                  "explanation": "El inverso está delante de los servidores; el cliente no lo configura."
                },
                {
                  "id": "d",
                  "text": "Transparente",
                  "explanation": "El transparente funciona sin que el cliente lo sepa."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q5",
              "question": "¿Cuál es una ventaja principal del proxy transparente?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituye los sistemas LDAP.",
                  "explanation": "No sustituye a LDAP."
                },
                {
                  "id": "b",
                  "text": "No requiere configuración en los clientes.",
                  "explanation": "Correcto. El cliente no tiene que configurar nada."
                },
                {
                  "id": "c",
                  "text": "Elimina la necesidad de NAT.",
                  "explanation": "Al contrario: suele necesitar NAT para redirigir el tráfico."
                },
                {
                  "id": "d",
                  "text": "Autenticación avanzada por usuario.",
                  "explanation": "En modo transparente es más difícil autenticar por usuario."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q6",
              "question": "¿Cuál es el uso principal de un proxy inverso?",
              "options": [
                {
                  "id": "a",
                  "text": "Proteger y publicar servicios internos.",
                  "explanation": "Correcto. Se pone delante de los servidores: los publica, protege y puede balancear."
                },
                {
                  "id": "b",
                  "text": "Configurar redes WiFi.",
                  "explanation": "No configura wifi."
                },
                {
                  "id": "c",
                  "text": "Monitorizar discos.",
                  "explanation": "No monitoriza discos."
                },
                {
                  "id": "d",
                  "text": "Gestionar DNS.",
                  "explanation": "No gestiona DNS."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q7",
              "question": "¿Qué software está especialmente orientado a funciones de proxy-cache?",
              "options": [
                {
                  "id": "a",
                  "text": "Squid",
                  "explanation": "Correcto. Squid es el proxy-caché clásico."
                },
                {
                  "id": "b",
                  "text": "Apache",
                  "explanation": "Apache es sobre todo servidor web."
                },
                {
                  "id": "c",
                  "text": "Grafana",
                  "explanation": "Grafana muestra paneles de monitorización."
                },
                {
                  "id": "d",
                  "text": "Nginx",
                  "explanation": "Nginx destaca como servidor web y proxy inverso, no como proxy-caché."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q8",
              "question": "¿Qué característica destaca principalmente en Nginx?",
              "options": [
                {
                  "id": "a",
                  "text": "Alto rendimiento como proxy inverso.",
                  "explanation": "Correcto. Nginx es muy rápido y ligero como proxy inverso."
                },
                {
                  "id": "b",
                  "text": "Administración de bases de datos.",
                  "explanation": "No administra bases de datos."
                },
                {
                  "id": "c",
                  "text": "Gestión de identidades.",
                  "explanation": "No gestiona identidades."
                },
                {
                  "id": "d",
                  "text": "Control de acceso físico.",
                  "explanation": "No controla el acceso físico."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q9",
              "question": "¿Qué parámetro define el puerto de escucha en Squid?",
              "options": [
                {
                  "id": "a",
                  "text": "cache_mem",
                  "explanation": "cache_mem es la memoria para la caché."
                },
                {
                  "id": "b",
                  "text": "refresh_pattern",
                  "explanation": "refresh_pattern dice cuánto tiempo son válidos los objetos."
                },
                {
                  "id": "c",
                  "text": "access_log",
                  "explanation": "access_log es la ruta del log de accesos."
                },
                {
                  "id": "d",
                  "text": "http_port",
                  "explanation": "Correcto. http_port define el puerto de escucha (3128 por defecto)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q10",
              "question": "¿Qué método de autenticación ofrece mayor granularidad de control?",
              "options": [
                {
                  "id": "a",
                  "text": "Autenticación por MAC.",
                  "explanation": "La MAC se falsifica fácilmente y no identifica a la persona."
                },
                {
                  "id": "b",
                  "text": "Autenticación por usuario y grupos.",
                  "explanation": "Correcto. Permite reglas distintas para cada usuario o grupo."
                },
                {
                  "id": "c",
                  "text": "Autenticación por puerto.",
                  "explanation": "El puerto no identifica usuarios."
                },
                {
                  "id": "d",
                  "text": "Autenticación por IP.",
                  "explanation": "Varias personas pueden compartir una misma IP."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q11",
              "question": "¿Qué sistema permite centralizar usuarios y grupos para autenticación?",
              "options": [
                {
                  "id": "a",
                  "text": "DHCP",
                  "explanation": "DHCP asigna IPs."
                },
                {
                  "id": "b",
                  "text": "SMTP",
                  "explanation": "SMTP envía correo."
                },
                {
                  "id": "c",
                  "text": "LDAP",
                  "explanation": "Correcto. Directorio centralizado de usuarios y grupos (Active Directory usa LDAP)."
                },
                {
                  "id": "d",
                  "text": "RAID",
                  "explanation": "RAID es redundancia de discos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q12",
              "question": "¿Qué significa SSO?",
              "options": [
                {
                  "id": "a",
                  "text": "Single Security Operation.",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "b",
                  "text": "Secure System Output.",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "c",
                  "text": "Secure Server Operation.",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "d",
                  "text": "Single Sign-On.",
                  "explanation": "Correcto. Single Sign-On: un solo inicio de sesión para varios servicios."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q13",
              "question": "¿Qué tecnología suele utilizarse para redirigir tráfico a un proxy transparente?",
              "options": [
                {
                  "id": "a",
                  "text": "VPN",
                  "explanation": "Una VPN no redirige al proxy."
                },
                {
                  "id": "b",
                  "text": "DNSSEC",
                  "explanation": "DNSSEC firma las respuestas DNS."
                },
                {
                  "id": "c",
                  "text": "RAID",
                  "explanation": "RAID es redundancia de discos."
                },
                {
                  "id": "d",
                  "text": "NAT",
                  "explanation": "Correcto. Reglas NAT (iptables REDIRECT/DNAT) desvían el puerto 80 al proxy."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q14",
              "question": "¿Cuál es una limitación habitual de los proxies transparentes?",
              "options": [
                {
                  "id": "a",
                  "text": "Presentan dificultades con tráfico HTTPS cifrado.",
                  "explanation": "Correcto. HTTPS va cifrado: para inspeccionarlo hay que interceptar TLS con certificados propios."
                },
                {
                  "id": "b",
                  "text": "No registran eventos.",
                  "explanation": "Sí registran eventos."
                },
                {
                  "id": "c",
                  "text": "No permiten caché.",
                  "explanation": "Sí permiten caché."
                },
                {
                  "id": "d",
                  "text": "No funcionan con HTTP.",
                  "explanation": "Con HTTP es justo donde mejor funcionan."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q15",
              "question": "¿Qué permiten los filtros de contenido?",
              "options": [
                {
                  "id": "a",
                  "text": "Incrementar la velocidad del procesador.",
                  "explanation": "No tiene que ver con el procesador."
                },
                {
                  "id": "b",
                  "text": "Gestionar discos duros.",
                  "explanation": "No gestiona discos."
                },
                {
                  "id": "c",
                  "text": "Bloquear categorías específicas de sitios web.",
                  "explanation": "Correcto. Bloquea categorías de sitios: redes sociales, juegos, malware…"
                },
                {
                  "id": "d",
                  "text": "Desactivar la autenticación.",
                  "explanation": "No desactiva la autenticación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q16",
              "question": "¿Cuál es la finalidad de una lista blanca?",
              "options": [
                {
                  "id": "a",
                  "text": "Ocultar eventos al SIEM.",
                  "explanation": "Ocultar eventos no es su finalidad."
                },
                {
                  "id": "b",
                  "text": "Garantizar acceso a servicios autorizados.",
                  "explanation": "Correcto. Solo se permite lo que está en la lista."
                },
                {
                  "id": "c",
                  "text": "Bloquear dominios peligrosos.",
                  "explanation": "Bloquear dominios peligrosos es una lista negra."
                },
                {
                  "id": "d",
                  "text": "Eliminar registros de acceso.",
                  "explanation": "No elimina registros."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q17",
              "question": "¿Qué archivo suele revisarse primero para diagnosticar problemas en Squid?",
              "options": [
                {
                  "id": "a",
                  "text": "shadow",
                  "explanation": "/etc/shadow guarda los hashes de contraseñas de Linux."
                },
                {
                  "id": "b",
                  "text": "hosts",
                  "explanation": "hosts resuelve nombres localmente."
                },
                {
                  "id": "c",
                  "text": "passwd",
                  "explanation": "/etc/passwd lista los usuarios del sistema."
                },
                {
                  "id": "d",
                  "text": "access.log",
                  "explanation": "Correcto. access.log registra cada petición: cliente, URL y resultado (TCP_HIT, TCP_DENIED…)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q18",
              "question": "¿Qué herramienta permite probar el acceso a una URL a través de un proxy?",
              "options": [
                {
                  "id": "a",
                  "text": "mkdir",
                  "explanation": "mkdir crea directorios."
                },
                {
                  "id": "b",
                  "text": "curl",
                  "explanation": "Correcto. curl -x http://proxy:3128 URL prueba el acceso a través del proxy."
                },
                {
                  "id": "c",
                  "text": "chmod",
                  "explanation": "chmod cambia permisos."
                },
                {
                  "id": "d",
                  "text": "nano",
                  "explanation": "nano es un editor de texto."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q19",
              "question": "¿Qué métrica indica el porcentaje de peticiones servidas desde la caché?",
              "options": [
                {
                  "id": "a",
                  "text": "Throughput",
                  "explanation": "Throughput es el volumen de datos por segundo."
                },
                {
                  "id": "b",
                  "text": "Hit ratio",
                  "explanation": "Correcto. Hit ratio: porcentaje de aciertos en la caché."
                },
                {
                  "id": "c",
                  "text": "Uptime",
                  "explanation": "Uptime es el tiempo en funcionamiento."
                },
                {
                  "id": "d",
                  "text": "SLA",
                  "explanation": "SLA es un acuerdo de nivel de servicio."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q20",
              "question": "¿Cuál es una buena práctica de documentación de servidores proxy?",
              "options": [
                {
                  "id": "a",
                  "text": "Evitar documentar cambios.",
                  "explanation": "Sin documentar los cambios no se puede revertir ni auditar."
                },
                {
                  "id": "b",
                  "text": "Eliminar diagramas de red.",
                  "explanation": "Los diagramas son documentación útil."
                },
                {
                  "id": "c",
                  "text": "Guardar configuraciones sin control de versiones.",
                  "explanation": "Sin control de versiones no sabes qué cambió."
                },
                {
                  "id": "d",
                  "text": "Mantener registros de configuración y copias de seguridad.",
                  "explanation": "Correcto. Registros de configuración y copias permiten restaurar y auditar."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT5"
            },
            {
              "id": "sad-ut5-q21",
              "question": "¿Qué función cumple un proxy directo?",
              "options": [
                {
                  "id": "a",
                  "text": "Intermediar peticiones salientes de clientes hacia Internet",
                  "explanation": "Correcto. Los clientes salen a Internet a través de él (filtrado, caché, control)."
                },
                {
                  "id": "b",
                  "text": "Publicar servidores internos hacia Internet",
                  "explanation": "Eso es un proxy inverso."
                },
                {
                  "id": "c",
                  "text": "Asignar IP a los clientes",
                  "explanation": "Eso lo hace DHCP."
                },
                {
                  "id": "d",
                  "text": "Cifrar los discos de los clientes",
                  "explanation": "No es su función."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut6",
          "title": "Unidad 6",
          "questions": [
            {
              "id": "sad-ut6-q1",
              "question": "¿Cómo se mide habitualmente la disponibilidad de un servicio?",
              "options": [
                {
                  "id": "a",
                  "text": "Por el volumen de tráfico recibido.",
                  "explanation": "El tráfico no mide la disponibilidad."
                },
                {
                  "id": "b",
                  "text": "Por el número de usuarios conectados.",
                  "explanation": "Los usuarios conectados no miden la disponibilidad."
                },
                {
                  "id": "c",
                  "text": "Por la cantidad de servidores instalados.",
                  "explanation": "Tener más servidores no la garantiza."
                },
                {
                  "id": "d",
                  "text": "Por el porcentaje de tiempo operativo respecto al total.",
                  "explanation": "Correcto. Porcentaje de tiempo operativo (uptime), por ejemplo 99,9 %."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q2",
              "question": "¿Qué significa la tolerancia a fallos?",
              "options": [
                {
                  "id": "a",
                  "text": "Aumentar la velocidad de procesamiento.",
                  "explanation": "No es rendimiento."
                },
                {
                  "id": "b",
                  "text": "Eliminar completamente los errores.",
                  "explanation": "Los fallos no se eliminan del todo."
                },
                {
                  "id": "c",
                  "text": "Realizar copias de seguridad automáticas.",
                  "explanation": "Las copias son otra medida."
                },
                {
                  "id": "d",
                  "text": "Mantener el servicio operativo ante fallos parciales.",
                  "explanation": "Correcto. El servicio sigue funcionando aunque falle una parte."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q3",
              "question": "¿Qué concepto amplía la dimensión técnica incorporando planes y procesos organizativos?",
              "options": [
                {
                  "id": "a",
                  "text": "Replicación.",
                  "explanation": "La replicación es una técnica concreta."
                },
                {
                  "id": "b",
                  "text": "Continuidad de negocio.",
                  "explanation": "Correcto. Añade planes, roles y procesos de la organización a la parte técnica."
                },
                {
                  "id": "c",
                  "text": "Balanceo de carga.",
                  "explanation": "El balanceo de carga es una técnica concreta."
                },
                {
                  "id": "d",
                  "text": "Virtualización.",
                  "explanation": "La virtualización es una técnica concreta."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q4",
              "question": "¿Qué representan los SLA?",
              "options": [
                {
                  "id": "a",
                  "text": "Acuerdos de nivel de servicio entre proveedor y cliente.",
                  "explanation": "Correcto. Acuerdo de nivel de servicio: fija disponibilidad, tiempos de respuesta, etc."
                },
                {
                  "id": "b",
                  "text": "Sistemas de almacenamiento local.",
                  "explanation": "No es almacenamiento."
                },
                {
                  "id": "c",
                  "text": "Protocolos de red.",
                  "explanation": "No es un protocolo."
                },
                {
                  "id": "d",
                  "text": "Herramientas de virtualización.",
                  "explanation": "No es una herramienta de virtualización."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q5",
              "question": "¿Qué nivel de disponibilidad exige habitualmente una arquitectura multirregión con failover automático?",
              "options": [
                {
                  "id": "a",
                  "text": "90%.",
                  "explanation": "90 % = más de un mes caído al año."
                },
                {
                  "id": "b",
                  "text": "99,999%.",
                  "explanation": "Correcto. Cinco nueves: unos 5 minutos de caída al año."
                },
                {
                  "id": "c",
                  "text": "99%.",
                  "explanation": "99 % = unos 3,6 días caído al año."
                },
                {
                  "id": "d",
                  "text": "95%.",
                  "explanation": "95 % = unos 18 días caído al año."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q6",
              "question": "¿Qué tecnología RAID realiza un espejado completo de los datos?",
              "options": [
                {
                  "id": "a",
                  "text": "RAID 5.",
                  "explanation": "RAID 5 reparte paridad: aguanta la caída de un disco."
                },
                {
                  "id": "b",
                  "text": "RAID 6.",
                  "explanation": "RAID 6 tiene doble paridad: aguanta dos discos."
                },
                {
                  "id": "c",
                  "text": "RAID 0.",
                  "explanation": "RAID 0 reparte datos sin redundancia."
                },
                {
                  "id": "d",
                  "text": "RAID 1.",
                  "explanation": "Correcto. RAID 1 es espejo: los mismos datos en dos discos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q7",
              "question": "¿Qué elemento hardware evita que un fallo de alimentación deje fuera de servicio un servidor?",
              "options": [
                {
                  "id": "a",
                  "text": "Clúster.",
                  "explanation": "Un clúster une varios servidores, pero no evita que uno se apague por falta de corriente."
                },
                {
                  "id": "b",
                  "text": "Router redundante.",
                  "explanation": "Protege la red, no la alimentación."
                },
                {
                  "id": "c",
                  "text": "Hypervisor.",
                  "explanation": "El hipervisor es software de virtualización."
                },
                {
                  "id": "d",
                  "text": "Fuente de alimentación redundante.",
                  "explanation": "Correcto. Dos fuentes: si una falla, la otra mantiene el servidor encendido."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q8",
              "question": "¿Qué permiten los enlaces dobles o LACP?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituir las copias de seguridad.",
                  "explanation": "No sustituye las copias."
                },
                {
                  "id": "b",
                  "text": "Evitar fallos de conectividad por caída de un enlace.",
                  "explanation": "Correcto. Agrupa varios enlaces: si cae uno, siguen los otros."
                },
                {
                  "id": "c",
                  "text": "Crear máquinas virtuales.",
                  "explanation": "No crea máquinas virtuales."
                },
                {
                  "id": "d",
                  "text": "Incrementar la memoria RAM.",
                  "explanation": "No añade RAM."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q9",
              "question": "¿Qué ventaja principal aporta la virtualización a la alta disponibilidad?",
              "options": [
                {
                  "id": "a",
                  "text": "Eliminar la necesidad de monitorización.",
                  "explanation": "Hay que seguir monitorizando."
                },
                {
                  "id": "b",
                  "text": "Desacoplar servicios del hardware físico.",
                  "explanation": "Correcto. Las VM pueden moverse o reiniciarse en otro host físico."
                },
                {
                  "id": "c",
                  "text": "Reducir el uso de red.",
                  "explanation": "No reduce la red."
                },
                {
                  "id": "d",
                  "text": "Sustituir los sistemas RAID.",
                  "explanation": "No sustituye al RAID."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q10",
              "question": "¿Qué característica proporcionan los orquestadores como Kubernetes?",
              "options": [
                {
                  "id": "a",
                  "text": "Desactivación automática de servicios.",
                  "explanation": "No desactiva servicios."
                },
                {
                  "id": "b",
                  "text": "Auto-healing o autorecuperación.",
                  "explanation": "Correcto. Si un contenedor falla, lo recrea automáticamente."
                },
                {
                  "id": "c",
                  "text": "Eliminación de la redundancia.",
                  "explanation": "Al contrario: usa redundancia."
                },
                {
                  "id": "d",
                  "text": "Sustitución del almacenamiento.",
                  "explanation": "No sustituye el almacenamiento."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q11",
              "question": "¿Para qué sirve un snapshot?",
              "options": [
                {
                  "id": "a",
                  "text": "Incrementar la velocidad del procesador.",
                  "explanation": "No acelera la CPU."
                },
                {
                  "id": "b",
                  "text": "Reemplazar un clúster.",
                  "explanation": "No reemplaza un clúster."
                },
                {
                  "id": "c",
                  "text": "Configurar un firewall.",
                  "explanation": "No configura firewalls."
                },
                {
                  "id": "d",
                  "text": "Capturar el estado de una máquina virtual o volumen.",
                  "explanation": "Correcto. Guarda el estado de una VM o volumen para volver a él."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q12",
              "question": "¿Qué permite la migración en caliente (Live Migration)?",
              "options": [
                {
                  "id": "a",
                  "text": "Reiniciar automáticamente el hardware.",
                  "explanation": "No reinicia hardware."
                },
                {
                  "id": "b",
                  "text": "Realizar backups completos.",
                  "explanation": "No hace backups."
                },
                {
                  "id": "c",
                  "text": "Mover cargas entre hosts sin interrumpir el servicio.",
                  "explanation": "Correcto. Mueve una VM encendida a otro host sin cortar el servicio."
                },
                {
                  "id": "d",
                  "text": "Eliminar máquinas virtuales.",
                  "explanation": "No elimina VM."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q13",
              "question": "¿Qué caracteriza a un clúster activo/pasivo?",
              "options": [
                {
                  "id": "a",
                  "text": "Todos los nodos atienden tráfico simultáneamente.",
                  "explanation": "Eso es activo/activo."
                },
                {
                  "id": "b",
                  "text": "No requiere replicación.",
                  "explanation": "Sí requiere replicación para que el pasivo tenga los datos."
                },
                {
                  "id": "c",
                  "text": "Elimina la necesidad de failover.",
                  "explanation": "Al contrario: se basa en el failover."
                },
                {
                  "id": "d",
                  "text": "Un nodo principal trabaja y otro queda preparado para asumir el servicio.",
                  "explanation": "Correcto. Un nodo trabaja y el otro espera para tomar el relevo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q14",
              "question": "¿Qué mecanismo detecta la caída de un nodo en un clúster?",
              "options": [
                {
                  "id": "a",
                  "text": "Heartbeat.",
                  "explanation": "Correcto. Señal periódica entre nodos: si deja de llegar, el nodo se da por caído."
                },
                {
                  "id": "b",
                  "text": "RAID.",
                  "explanation": "RAID es para discos."
                },
                {
                  "id": "c",
                  "text": "Autoscaling.",
                  "explanation": "El autoscaling ajusta el número de instancias."
                },
                {
                  "id": "d",
                  "text": "Snapshot.",
                  "explanation": "Un snapshot es una copia del estado."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q15",
              "question": "¿Qué objetivo tiene el fencing o STONITH?",
              "options": [
                {
                  "id": "a",
                  "text": "Aumentar el rendimiento del almacenamiento.",
                  "explanation": "No es rendimiento."
                },
                {
                  "id": "b",
                  "text": "Gestionar usuarios.",
                  "explanation": "No gestiona usuarios."
                },
                {
                  "id": "c",
                  "text": "Aislar nodos defectuosos para evitar corrupción de datos.",
                  "explanation": "Correcto. STONITH («dispara al otro nodo») apaga el nodo dudoso para evitar el split-brain."
                },
                {
                  "id": "d",
                  "text": "Balancear conexiones TCP.",
                  "explanation": "No balancea conexiones."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q16",
              "question": "¿Qué algoritmo de balanceo distribuye peticiones de forma secuencial entre servidores?",
              "options": [
                {
                  "id": "a",
                  "text": "Sticky Session.",
                  "explanation": "Sticky session mantiene al cliente en el mismo servidor."
                },
                {
                  "id": "b",
                  "text": "IP Hash.",
                  "explanation": "IP Hash elige servidor según la IP del cliente."
                },
                {
                  "id": "c",
                  "text": "Round Robin.",
                  "explanation": "Correcto. Reparte por turnos: 1, 2, 3, 1, 2, 3…"
                },
                {
                  "id": "d",
                  "text": "Least Connections.",
                  "explanation": "Least Connections envía al servidor con menos conexiones."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q17",
              "question": "¿Cuál es una de las principales fortalezas de HAProxy?",
              "options": [
                {
                  "id": "a",
                  "text": "Cifrado de discos.",
                  "explanation": "No cifra discos."
                },
                {
                  "id": "b",
                  "text": "Gestión de bases de datos.",
                  "explanation": "No gestiona bases de datos."
                },
                {
                  "id": "c",
                  "text": "Balanceo avanzado L4/L7 y health checks.",
                  "explanation": "Correcto. Balancea en capa 4 y 7 y comprueba la salud de los servidores."
                },
                {
                  "id": "d",
                  "text": "Virtualización de sistemas.",
                  "explanation": "No virtualiza."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q18",
              "question": "¿Qué tipo de almacenamiento suele utilizarse para bases de datos críticas debido a su alto rendimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "SAN.",
                  "explanation": "Correcto. SAN: almacenamiento por bloques de alto rendimiento (Fibre Channel/iSCSI)."
                },
                {
                  "id": "b",
                  "text": "FTP.",
                  "explanation": "FTP es un protocolo de transferencia."
                },
                {
                  "id": "c",
                  "text": "NAS.",
                  "explanation": "NAS sirve archivos por red: más sencillo, menos rendimiento para BBDD."
                },
                {
                  "id": "d",
                  "text": "SMB.",
                  "explanation": "SMB es un protocolo para compartir archivos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q19",
              "question": "¿Qué estrategia de escalabilidad mejora la disponibilidad añadiendo nuevas instancias?",
              "options": [
                {
                  "id": "a",
                  "text": "Escalado horizontal.",
                  "explanation": "Correcto. Añadir instancias: si una cae, las demás siguen."
                },
                {
                  "id": "b",
                  "text": "Escalado vertical.",
                  "explanation": "Una máquina más potente sigue siendo un único punto de fallo."
                },
                {
                  "id": "c",
                  "text": "Replicación síncrona.",
                  "explanation": "Replica datos, no añade instancias."
                },
                {
                  "id": "d",
                  "text": "Snapshot incremental.",
                  "explanation": "Una copia del estado no escala."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q20",
              "question": "¿Cuál es uno de los objetivos principales de los simulacros de recuperación ante desastres (DR Drills)?",
              "options": [
                {
                  "id": "a",
                  "text": "Validar procedimientos, tiempos y roles de recuperación.",
                  "explanation": "Correcto. Ensayan la recuperación para comprobar procedimientos, tiempos y responsables."
                },
                {
                  "id": "b",
                  "text": "Reducir el almacenamiento.",
                  "explanation": "No reducen el almacenamiento."
                },
                {
                  "id": "c",
                  "text": "Sustituir la documentación técnica.",
                  "explanation": "No sustituyen la documentación: la ponen a prueba."
                },
                {
                  "id": "d",
                  "text": "Desactivar los sistemas redundantes.",
                  "explanation": "No desactivan la redundancia."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT6"
            },
            {
              "id": "sad-ut6-q21",
              "question": "¿Cuál es el objetivo principal de la alta disponibilidad (HA)?",
              "options": [
                {
                  "id": "a",
                  "text": "Cifrar todos los datos",
                  "explanation": "Eso protege la confidencialidad."
                },
                {
                  "id": "b",
                  "text": "Minimizar interrupciones y mantener continuidad operativa",
                  "explanation": "Correcto. Que el servicio siga funcionando aunque falle algún componente."
                },
                {
                  "id": "c",
                  "text": "Reducir el coste del hardware",
                  "explanation": "La HA suele costar más, porque duplica elementos."
                },
                {
                  "id": "d",
                  "text": "Aumentar la velocidad de Internet",
                  "explanation": "No es su objetivo."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q22",
              "question": "¿Qué significa SPOF en infraestructuras críticas?",
              "options": [
                {
                  "id": "a",
                  "text": "Secure Protocol Of Firewall",
                  "explanation": "No existe; es una invención."
                },
                {
                  "id": "b",
                  "text": "Single Packet Over Fiber",
                  "explanation": "No existe."
                },
                {
                  "id": "c",
                  "text": "Single Point of Failure",
                  "explanation": "Correcto. Un componente que, si falla, tira todo el servicio."
                },
                {
                  "id": "d",
                  "text": "System Power Off Failure",
                  "explanation": "No existe."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q23",
              "question": "¿Qué diferencia existe entre failover y failback?",
              "options": [
                {
                  "id": "a",
                  "text": "Son lo mismo",
                  "explanation": "Son movimientos opuestos."
                },
                {
                  "id": "b",
                  "text": "Failover es una copia de seguridad y failback la restauración",
                  "explanation": "Hablan de nodos o servicios, no de backups."
                },
                {
                  "id": "c",
                  "text": "Failback conmuta al respaldo y failover vuelve al principal",
                  "explanation": "Está al revés."
                },
                {
                  "id": "d",
                  "text": "Failover conmuta al respaldo y failback retorna al nodo principal",
                  "explanation": "Correcto. Primero se pasa al respaldo y, una vez reparado, se vuelve al principal."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q24",
              "question": "¿Qué nivel de disponibilidad equivale a \"cuatro nueves\" (99,99%)?",
              "options": [
                {
                  "id": "a",
                  "text": "Menos de 53 minutos de caída al año",
                  "explanation": "Correcto. 0,01 % de un año son unos 52,6 minutos."
                },
                {
                  "id": "b",
                  "text": "Menos de 9 horas al año",
                  "explanation": "Eso corresponde a tres nueves (99,9 %), unas 8,8 horas."
                },
                {
                  "id": "c",
                  "text": "Menos de 5 minutos al año",
                  "explanation": "Eso corresponde a cinco nueves (99,999 %)."
                },
                {
                  "id": "d",
                  "text": "Menos de 3 días al año",
                  "explanation": "Eso corresponde a un 99 %, unos 3,65 días."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q25",
              "question": "¿Qué tecnología permite distribuir carga entre varios servidores?",
              "options": [
                {
                  "id": "a",
                  "text": "Switch no gestionable",
                  "explanation": "Conecta equipos, pero no reparte carga entre servidores."
                },
                {
                  "id": "b",
                  "text": "Balanceador de carga",
                  "explanation": "Correcto. Reparte las peticiones entre varios servidores y deja de usar los que fallan."
                },
                {
                  "id": "c",
                  "text": "Proxy directo",
                  "explanation": "Intermedia las salidas de los clientes a Internet."
                },
                {
                  "id": "d",
                  "text": "SAI",
                  "explanation": "Da energía durante un corte."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q26",
              "question": "¿Qué nivel RAID ofrece tolerancia a fallo de un disco mediante paridad distribuida?",
              "options": [
                {
                  "id": "a",
                  "text": "RAID 0",
                  "explanation": "Reparte los datos sin redundancia: si falla un disco, se pierde todo."
                },
                {
                  "id": "b",
                  "text": "RAID 1",
                  "explanation": "Hace espejo; no usa paridad."
                },
                {
                  "id": "c",
                  "text": "RAID 5",
                  "explanation": "Correcto. Reparte la paridad entre todos los discos y aguanta la caída de uno."
                },
                {
                  "id": "d",
                  "text": "RAID 6",
                  "explanation": "Usa doble paridad y aguanta la caída de dos discos."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q27",
              "question": "¿Qué problema ocurre en un clúster cuando dos nodos creen ser el principal?",
              "options": [
                {
                  "id": "a",
                  "text": "Shadowing",
                  "explanation": "Es una regla de firewall oculta por otra."
                },
                {
                  "id": "b",
                  "text": "Deadlock",
                  "explanation": "Es un bloqueo entre procesos que se esperan mutuamente."
                },
                {
                  "id": "c",
                  "text": "Flapping",
                  "explanation": "Es un servicio que cambia de estado una y otra vez."
                },
                {
                  "id": "d",
                  "text": "Split-brain",
                  "explanation": "Correcto. Los dos escriben a la vez y pueden corromper los datos."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q28",
              "question": "¿Qué mecanismo evita corrupción de datos aislando un nodo defectuoso en un clúster?",
              "options": [
                {
                  "id": "a",
                  "text": "STONITH / Fencing",
                  "explanation": "Correcto. 'Shoot The Other Node In The Head': apaga o aísla el nodo dudoso."
                },
                {
                  "id": "b",
                  "text": "Heartbeat",
                  "explanation": "Detecta la caída de un nodo, pero no lo aísla."
                },
                {
                  "id": "c",
                  "text": "Round Robin",
                  "explanation": "Es un algoritmo de reparto de carga."
                },
                {
                  "id": "d",
                  "text": "Snapshot",
                  "explanation": "Es una instantánea del sistema."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q29",
              "question": "¿Qué protocolo permite compartir una IP virtual (VIP) entre routers o balanceadores?",
              "options": [
                {
                  "id": "a",
                  "text": "DHCP",
                  "explanation": "Asigna IP a los clientes."
                },
                {
                  "id": "b",
                  "text": "VRRP",
                  "explanation": "Correcto. Si el equipo principal cae, otro asume la IP virtual."
                },
                {
                  "id": "c",
                  "text": "ARP",
                  "explanation": "Traduce direcciones IP a MAC."
                },
                {
                  "id": "d",
                  "text": "STP",
                  "explanation": "Evita bucles en la red conmutada."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q30",
              "question": "¿Qué herramienta Linux se utiliza habitualmente para gestionar IP virtual en HA?",
              "options": [
                {
                  "id": "a",
                  "text": "iptables",
                  "explanation": "Filtra tráfico; no gestiona la IP virtual."
                },
                {
                  "id": "b",
                  "text": "Squid",
                  "explanation": "Es un proxy caché."
                },
                {
                  "id": "c",
                  "text": "Keepalived",
                  "explanation": "Correcto. Implementa VRRP y mueve la IP virtual al nodo que sigue vivo."
                },
                {
                  "id": "d",
                  "text": "rsync",
                  "explanation": "Sincroniza archivos."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q31",
              "question": "¿Qué ventaja tiene una arquitectura activo-activo frente a activo-pasivo?",
              "options": [
                {
                  "id": "a",
                  "text": "Es más barata porque usa un solo nodo",
                  "explanation": "Usa varios nodos, todos trabajando."
                },
                {
                  "id": "b",
                  "text": "No necesita sincronizar datos",
                  "explanation": "Al contrario: necesita sincronizar entre nodos activos."
                },
                {
                  "id": "c",
                  "text": "Elimina la necesidad de copias de seguridad",
                  "explanation": "La HA no sustituye a los backups."
                },
                {
                  "id": "d",
                  "text": "Aprovecha todos los nodos simultáneamente para atender carga",
                  "explanation": "Correcto. Todos trabajan a la vez; en activo-pasivo uno espera sin trabajar."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q32",
              "question": "¿Qué herramienta open source permite crear clústeres HA en Linux?",
              "options": [
                {
                  "id": "a",
                  "text": "Pacemaker + Corosync",
                  "explanation": "Correcto. Corosync comunica los nodos y Pacemaker gestiona los recursos."
                },
                {
                  "id": "b",
                  "text": "Apache",
                  "explanation": "Es un servidor web."
                },
                {
                  "id": "c",
                  "text": "Wireshark",
                  "explanation": "Analiza tráfico de red."
                },
                {
                  "id": "d",
                  "text": "Nmap",
                  "explanation": "Escanea puertos."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q33",
              "question": "¿Qué técnica permite migrar máquinas virtuales en ejecución sin cortar servicio?",
              "options": [
                {
                  "id": "a",
                  "text": "Snapshot",
                  "explanation": "Guarda el estado de la VM, pero no la mueve de host."
                },
                {
                  "id": "b",
                  "text": "Live Migration",
                  "explanation": "Correcto. Mueve la VM encendida de un host a otro (vMotion en VMware)."
                },
                {
                  "id": "c",
                  "text": "Clonación en frío",
                  "explanation": "Requiere apagar la máquina."
                },
                {
                  "id": "d",
                  "text": "P2V",
                  "explanation": "Convierte un equipo físico en virtual."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q34",
              "question": "¿Qué componente permite almacenar datos compartidos entre nodos de un clúster?",
              "options": [
                {
                  "id": "a",
                  "text": "Disco local de cada nodo",
                  "explanation": "Si cae ese nodo, los demás no pueden ver sus datos."
                },
                {
                  "id": "b",
                  "text": "Memoria RAM",
                  "explanation": "Es volátil y propia de cada equipo."
                },
                {
                  "id": "c",
                  "text": "SAN / NAS",
                  "explanation": "Correcto. Es almacenamiento en red al que acceden todos los nodos."
                },
                {
                  "id": "d",
                  "text": "Memoria USB",
                  "explanation": "No es una solución de almacenamiento compartido."
                }
              ],
              "correctOptionId": "c",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q35",
              "question": "¿Qué tipo de comprobación verifica que una aplicación responde correctamente?",
              "options": [
                {
                  "id": "a",
                  "text": "Ping",
                  "explanation": "Solo comprueba que el equipo responde, no la aplicación."
                },
                {
                  "id": "b",
                  "text": "Backup",
                  "explanation": "Es una copia de seguridad."
                },
                {
                  "id": "c",
                  "text": "Traceroute",
                  "explanation": "Muestra la ruta de los paquetes."
                },
                {
                  "id": "d",
                  "text": "Health check",
                  "explanation": "Correcto. Comprueba periódicamente el servicio y saca de la rotación los que fallan."
                }
              ],
              "correctOptionId": "d",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q36",
              "question": "¿Qué estrategia replica infraestructura en otra región geográfica para desastres mayores?",
              "options": [
                {
                  "id": "a",
                  "text": "Disaster Recovery multi-sitio",
                  "explanation": "Correcto. Si cae un sitio entero, el otro asume el servicio."
                },
                {
                  "id": "b",
                  "text": "RAID 1",
                  "explanation": "Protege frente al fallo de un disco, no de un edificio entero."
                },
                {
                  "id": "c",
                  "text": "Snapshot local",
                  "explanation": "Se queda en el mismo sitio y caería con él."
                },
                {
                  "id": "d",
                  "text": "Balanceo Round Robin",
                  "explanation": "Reparte carga, pero no protege de un desastre regional."
                }
              ],
              "correctOptionId": "a",
              "source": "Banco de una compañera (repaso extra)"
            },
            {
              "id": "sad-ut6-q37",
              "question": "¿Qué prueba es imprescindible para validar un sistema de alta disponibilidad?",
              "options": [
                {
                  "id": "a",
                  "text": "Revisar la documentación una vez",
                  "explanation": "No demuestra que el sistema funcione."
                },
                {
                  "id": "b",
                  "text": "Simulacros periódicos de fallo",
                  "explanation": "Correcto. Solo provocando fallos se comprueba que el failover funciona."
                },
                {
                  "id": "c",
                  "text": "Medir la velocidad de Internet",
                  "explanation": "No valida la alta disponibilidad."
                },
                {
                  "id": "d",
                  "text": "Actualizar el antivirus",
                  "explanation": "Es una medida de seguridad, no una prueba de HA."
                }
              ],
              "correctOptionId": "b",
              "source": "Banco de una compañera (repaso extra)"
            }
          ]
        },
        {
          "id": "ut7",
          "title": "Unidad 7",
          "questions": [
            {
              "id": "sad-ut7-q1",
              "question": "¿Qué norma establece el marco general de protección de datos en la Unión Europea?",
              "options": [
                {
                  "id": "a",
                  "text": "ISO 27001",
                  "explanation": "ISO 27001 es una norma de gestión de la seguridad."
                },
                {
                  "id": "b",
                  "text": "ENS",
                  "explanation": "El ENS es para el sector público."
                },
                {
                  "id": "c",
                  "text": "LSSI",
                  "explanation": "La LSSI regula los servicios de Internet."
                },
                {
                  "id": "d",
                  "text": "RGPD",
                  "explanation": "Correcto. Reglamento General de Protección de Datos de la UE."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q2",
              "question": "¿Qué ley adapta el RGPD al contexto español?",
              "options": [
                {
                  "id": "a",
                  "text": "LOPDGDD",
                  "explanation": "Correcto. La LOPDGDD (Ley Orgánica 3/2018) adapta el RGPD en España."
                },
                {
                  "id": "b",
                  "text": "ISO 9001",
                  "explanation": "ISO 9001 es de gestión de la calidad."
                },
                {
                  "id": "c",
                  "text": "ENS",
                  "explanation": "El ENS es para el sector público."
                },
                {
                  "id": "d",
                  "text": "LSSI",
                  "explanation": "La LSSI regula los servicios de Internet."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q3",
              "question": "¿Qué principio del RGPD exige demostrar el cumplimiento de las obligaciones en materia de protección de datos?",
              "options": [
                {
                  "id": "a",
                  "text": "Interoperabilidad",
                  "explanation": "No es un principio del RGPD."
                },
                {
                  "id": "b",
                  "text": "Minimización de costes",
                  "explanation": "No es un principio del RGPD."
                },
                {
                  "id": "c",
                  "text": "Portabilidad",
                  "explanation": "La portabilidad es un derecho del interesado."
                },
                {
                  "id": "d",
                  "text": "Accountability o responsabilidad proactiva",
                  "explanation": "Correcto. No basta con cumplir: hay que poder demostrarlo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q4",
              "question": "¿En qué plazo debe notificarse una brecha de seguridad a la autoridad competente cuando proceda?",
              "options": [
                {
                  "id": "a",
                  "text": "7 días",
                  "explanation": "Es demasiado tiempo."
                },
                {
                  "id": "b",
                  "text": "24 horas",
                  "explanation": "Es menos de lo que fija la norma."
                },
                {
                  "id": "c",
                  "text": "48 horas",
                  "explanation": "Es menos de lo que fija la norma."
                },
                {
                  "id": "d",
                  "text": "72 horas",
                  "explanation": "Correcto. 72 horas desde que se tiene constancia de la brecha (art. 33 RGPD)."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q5",
              "question": "¿Cuál de los siguientes es un derecho de los interesados?",
              "options": [
                {
                  "id": "a",
                  "text": "Escalabilidad",
                  "explanation": "Es un concepto técnico."
                },
                {
                  "id": "b",
                  "text": "Replicación",
                  "explanation": "Es un concepto técnico."
                },
                {
                  "id": "c",
                  "text": "Acceso",
                  "explanation": "Correcto. El derecho de acceso: saber qué datos tuyos se tratan."
                },
                {
                  "id": "d",
                  "text": "Balanceo de carga",
                  "explanation": "Es un concepto técnico."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q6",
              "question": "¿Qué formato se recomienda para ejercer el derecho de portabilidad?",
              "options": [
                {
                  "id": "a",
                  "text": "PDF protegido",
                  "explanation": "Un PDF protegido no se procesa con facilidad."
                },
                {
                  "id": "b",
                  "text": "TXT sin estructura",
                  "explanation": "Le falta estructura."
                },
                {
                  "id": "c",
                  "text": "JSON o CSV",
                  "explanation": "Correcto. Formato estructurado, de uso común y legible por máquina."
                },
                {
                  "id": "d",
                  "text": "JPG",
                  "explanation": "Una imagen no es reutilizable."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q7",
              "question": "¿Qué sistema permite asignar permisos según funciones o puestos de trabajo?",
              "options": [
                {
                  "id": "a",
                  "text": "RBAC",
                  "explanation": "Correcto. Role-Based Access Control: permisos según el rol o puesto."
                },
                {
                  "id": "b",
                  "text": "PAM",
                  "explanation": "PAM gestiona las cuentas privilegiadas."
                },
                {
                  "id": "c",
                  "text": "ABAC",
                  "explanation": "ABAC se basa en atributos."
                },
                {
                  "id": "d",
                  "text": "DLP",
                  "explanation": "DLP evita fugas de datos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q8",
              "question": "¿Qué modelo de control de acceso se basa en atributos contextuales?",
              "options": [
                {
                  "id": "a",
                  "text": "ABAC",
                  "explanation": "Correcto. Attribute-Based: decide con atributos como la hora, la ubicación o el dispositivo."
                },
                {
                  "id": "b",
                  "text": "RBAC",
                  "explanation": "RBAC se basa en roles."
                },
                {
                  "id": "c",
                  "text": "RAID",
                  "explanation": "RAID es para discos."
                },
                {
                  "id": "d",
                  "text": "VPN",
                  "explanation": "Una VPN es un túnel."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q9",
              "question": "¿Qué medida reduce significativamente el riesgo por robo de credenciales?",
              "options": [
                {
                  "id": "a",
                  "text": "RAID",
                  "explanation": "RAID es para discos."
                },
                {
                  "id": "b",
                  "text": "MFA",
                  "explanation": "Correcto. Con MFA, una contraseña robada no basta para entrar."
                },
                {
                  "id": "c",
                  "text": "NAT",
                  "explanation": "NAT traduce direcciones."
                },
                {
                  "id": "d",
                  "text": "DNS",
                  "explanation": "DNS resuelve nombres."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q10",
              "question": "¿Qué tecnología protege los datos durante su transmisión por la red?",
              "options": [
                {
                  "id": "a",
                  "text": "FTP",
                  "explanation": "FTP va en claro."
                },
                {
                  "id": "b",
                  "text": "SMTP",
                  "explanation": "SMTP sin TLS va en claro."
                },
                {
                  "id": "c",
                  "text": "TLS",
                  "explanation": "Correcto. TLS cifra los datos en tránsito."
                },
                {
                  "id": "d",
                  "text": "RAID",
                  "explanation": "RAID es para discos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q11",
              "question": "¿Qué herramienta se utiliza para gestionar cuentas privilegiadas?",
              "options": [
                {
                  "id": "a",
                  "text": "PAM",
                  "explanation": "Correcto. PAM (Privileged Access Management) controla y audita las cuentas privilegiadas."
                },
                {
                  "id": "b",
                  "text": "DHCP",
                  "explanation": "DHCP asigna IPs."
                },
                {
                  "id": "c",
                  "text": "Proxy",
                  "explanation": "Un proxy intermedia el tráfico."
                },
                {
                  "id": "d",
                  "text": "CRM",
                  "explanation": "Un CRM gestiona clientes."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q12",
              "question": "¿Quién determina los fines y medios del tratamiento de datos?",
              "options": [
                {
                  "id": "a",
                  "text": "Encargado del tratamiento",
                  "explanation": "El encargado trata los datos por cuenta del responsable."
                },
                {
                  "id": "b",
                  "text": "Delegado de Protección de Datos",
                  "explanation": "El DPD asesora y supervisa."
                },
                {
                  "id": "c",
                  "text": "Auditor externo",
                  "explanation": "El auditor revisa, no decide."
                },
                {
                  "id": "d",
                  "text": "Responsable del tratamiento",
                  "explanation": "Correcto. El responsable decide para qué y cómo se tratan los datos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q13",
              "question": "¿Cuál es la función principal del Delegado de Protección de Datos (DPO)?",
              "options": [
                {
                  "id": "a",
                  "text": "Gestionar copias de seguridad",
                  "explanation": "No gestiona copias."
                },
                {
                  "id": "b",
                  "text": "Administrar servidores",
                  "explanation": "No administra servidores."
                },
                {
                  "id": "c",
                  "text": "Supervisar y asesorar sobre el cumplimiento normativo",
                  "explanation": "Correcto. Asesora y supervisa el cumplimiento, y es el contacto con la AEPD."
                },
                {
                  "id": "d",
                  "text": "Configurar cortafuegos",
                  "explanation": "No configura cortafuegos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q14",
              "question": "¿Qué documento regula la relación entre responsable y encargado del tratamiento?",
              "options": [
                {
                  "id": "a",
                  "text": "Inventario de activos",
                  "explanation": "El inventario lista activos."
                },
                {
                  "id": "b",
                  "text": "Política de copias de seguridad",
                  "explanation": "Habla de copias, no de esta relación."
                },
                {
                  "id": "c",
                  "text": "Contrato de encargo del tratamiento",
                  "explanation": "Correcto. El contrato de encargo (art. 28 RGPD) fija qué puede hacer el encargado."
                },
                {
                  "id": "d",
                  "text": "SLA",
                  "explanation": "Un SLA fija niveles de servicio, no la protección de datos."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q15",
              "question": "¿Qué normativa regula los servicios prestados por internet en España?",
              "options": [
                {
                  "id": "a",
                  "text": "ENS",
                  "explanation": "El ENS es para el sector público."
                },
                {
                  "id": "b",
                  "text": "ISO 27001",
                  "explanation": "ISO 27001 es una norma de gestión."
                },
                {
                  "id": "c",
                  "text": "LSSI",
                  "explanation": "Correcto. LSSI: Ley 34/2002 de Servicios de la Sociedad de la Información."
                },
                {
                  "id": "d",
                  "text": "RGPD",
                  "explanation": "El RGPD regula los datos personales en general."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q16",
              "question": "¿Qué debe obtenerse para instalar cookies no estrictamente necesarias?",
              "options": [
                {
                  "id": "a",
                  "text": "Autorización judicial",
                  "explanation": "No hace falta un juez."
                },
                {
                  "id": "b",
                  "text": "Contrato de tratamiento",
                  "explanation": "Ese contrato es para los encargados del tratamiento."
                },
                {
                  "id": "c",
                  "text": "Certificado digital",
                  "explanation": "No hace falta certificado."
                },
                {
                  "id": "d",
                  "text": "Consentimiento informado",
                  "explanation": "Correcto. El usuario tiene que aceptarlas sabiendo para qué son."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q17",
              "question": "¿Qué significa SGSI?",
              "options": [
                {
                  "id": "a",
                  "text": "Servicio Global de Sistemas Integrados",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "b",
                  "text": "Sistema General de Seguridad Informática",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "c",
                  "text": "Sistema de Gestión de Seguridad de la Información",
                  "explanation": "Correcto. Sistema de Gestión de Seguridad de la Información (ISO 27001)."
                },
                {
                  "id": "d",
                  "text": "Sistema Garantizado de Supervisión Interna",
                  "explanation": "No es esa sigla."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q18",
              "question": "¿Qué metodología de mejora continua utiliza ISO 27001?",
              "options": [
                {
                  "id": "a",
                  "text": "Agile",
                  "explanation": "Agile es una forma de gestionar proyectos."
                },
                {
                  "id": "b",
                  "text": "SCRUM",
                  "explanation": "SCRUM es un marco ágil de proyectos."
                },
                {
                  "id": "c",
                  "text": "PDCA",
                  "explanation": "Correcto. Planificar, Hacer, Verificar, Actuar (Plan-Do-Check-Act)."
                },
                {
                  "id": "d",
                  "text": "SWOT",
                  "explanation": "SWOT es el análisis DAFO."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q19",
              "question": "¿Qué fase del ciclo PDCA consiste en verificar la eficacia de los controles implantados?",
              "options": [
                {
                  "id": "a",
                  "text": "Do",
                  "explanation": "Do = implantar."
                },
                {
                  "id": "b",
                  "text": "Act",
                  "explanation": "Act = corregir y mejorar."
                },
                {
                  "id": "c",
                  "text": "Plan",
                  "explanation": "Plan = planificar."
                },
                {
                  "id": "d",
                  "text": "Check",
                  "explanation": "Correcto. Check = medir y verificar que los controles funcionan."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación SAD UT7"
            },
            {
              "id": "sad-ut7-q20",
              "question": "¿Cuál es una buena práctica para demostrar cumplimiento normativo?",
              "options": [
                {
                  "id": "a",
                  "text": "Eliminar registros antiguos",
                  "explanation": "Borrar registros dificulta demostrar el cumplimiento."
                },
                {
                  "id": "b",
                  "text": "Desactivar el registro de eventos",
                  "explanation": "Sin registros no hay evidencias."
                },
                {
                  "id": "c",
                  "text": "Mantener evidencias, auditorías y documentación actualizada",
                  "explanation": "Correcto. Las evidencias, auditorías y documentación demuestran que se cumple."
                },
                {
                  "id": "d",
                  "text": "Reducir los controles de acceso",
                  "explanation": "Reducir controles empeora el cumplimiento."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación SAD UT7"
            }
          ]
        }
      ]
    },
    {
      "id": "ipe2",
      "name": "IPE II",
      "finalExamSize": 30,
      "units": [
        {
          "id": "ut1",
          "title": "Unidad 1",
          "questions": [
            {
              "id": "ipe2-ut1-q1",
              "question": "¿Qué tipo de currículum destaca más la evolución profesional cronológica desde el inicio?",
              "options": [
                {
                  "id": "a",
                  "text": "Infográfico",
                  "explanation": "El infográfico destaca por el diseño visual, no por la cronología."
                },
                {
                  "id": "b",
                  "text": "Mixto",
                  "explanation": "El mixto combina cronológico y funcional."
                },
                {
                  "id": "c",
                  "text": "Cronológico",
                  "explanation": "Correcto. Ordena la trayectoria por fechas y muestra la evolución profesional."
                },
                {
                  "id": "d",
                  "text": "Funcional",
                  "explanation": "El funcional agrupa competencias, no sigue el orden de fechas."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q2",
              "question": "¿Qué característica define a un currículum funcional?",
              "options": [
                {
                  "id": "a",
                  "text": "Se centra en logros académicos",
                  "explanation": "Los logros académicos no son su rasgo principal."
                },
                {
                  "id": "b",
                  "text": "Agrupa las competencias por bloques temáticos",
                  "explanation": "Correcto. Organiza el CV por áreas de competencia, no por fechas."
                },
                {
                  "id": "c",
                  "text": "Ordena la experiencia desde la más reciente",
                  "explanation": "Eso lo hace el cronológico inverso."
                },
                {
                  "id": "d",
                  "text": "Presenta gráficos interactivos",
                  "explanation": "Eso sería un CV visual o creativo."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q3",
              "question": "¿Cuál de los siguientes elementos NO es necesario incluir en una carta de presentación?",
              "options": [
                {
                  "id": "a",
                  "text": "Datos personales",
                  "explanation": "Sí son necesarios: es para que te contacten."
                },
                {
                  "id": "b",
                  "text": "Nombre del destinatario o empresa",
                  "explanation": "Sí: la carta se dirige a alguien concreto."
                },
                {
                  "id": "c",
                  "text": "Motivo de interés en el puesto",
                  "explanation": "Sí: es el núcleo de la carta."
                },
                {
                  "id": "d",
                  "text": "Extensión mínima de tres páginas",
                  "explanation": "Correcto. Debe ser breve, normalmente una página; tres páginas sobran."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q4",
              "question": "¿Qué es el método STAR, aplicado a entrevistas por competencias?",
              "options": [
                {
                  "id": "a",
                  "text": "Una técnica para redactar el CV",
                  "explanation": "No sirve para redactar el CV."
                },
                {
                  "id": "b",
                  "text": "Un esquema para responder preguntas situacionales",
                  "explanation": "Correcto. Situación, Tarea, Acción y Resultado: estructura para contar experiencias."
                },
                {
                  "id": "c",
                  "text": "Una guía para escribir cartas de motivación",
                  "explanation": "No es para cartas."
                },
                {
                  "id": "d",
                  "text": "Un software de videoconferencias",
                  "explanation": "No es un software."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q5",
              "question": "¿Qué canal es más apropiado para crear una red de contactos profesionales online?",
              "options": [
                {
                  "id": "a",
                  "text": "TikTok",
                  "explanation": "TikTok es una red de ocio, no profesional."
                },
                {
                  "id": "b",
                  "text": "LinkedIn",
                  "explanation": "Correcto. Es la red profesional por excelencia."
                },
                {
                  "id": "c",
                  "text": "Pinterest",
                  "explanation": "Pinterest es para imágenes e ideas."
                },
                {
                  "id": "d",
                  "text": "WhatsApp",
                  "explanation": "WhatsApp es mensajería personal."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q6",
              "question": "¿Cuál es el objetivo principal del videocurrículum?",
              "options": [
                {
                  "id": "a",
                  "text": "Registrar referencias laborales",
                  "explanation": "Las referencias se dan de otra forma."
                },
                {
                  "id": "b",
                  "text": "Mostrar habilidades comunicativas y actitud",
                  "explanation": "Correcto. Permite ver cómo te comunicas y tu actitud."
                },
                {
                  "id": "c",
                  "text": "Sustituir la carta de recomendación",
                  "explanation": "No sustituye la carta de recomendación."
                },
                {
                  "id": "d",
                  "text": "Exponer trabajos prácticos",
                  "explanation": "Para enseñar trabajos está el portfolio."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q7",
              "question": "Una característica clave de la carta de presentación es:",
              "options": [
                {
                  "id": "a",
                  "text": "Estar adaptada al puesto y la empresa",
                  "explanation": "Correcto. Se adapta a cada oferta y empresa."
                },
                {
                  "id": "b",
                  "text": "Incluir todas las asignaturas cursadas",
                  "explanation": "No se cuentan todas las asignaturas."
                },
                {
                  "id": "c",
                  "text": "Ser completamente genérica",
                  "explanation": "Una carta genérica no convence."
                },
                {
                  "id": "d",
                  "text": "Ser más extensa que el CV",
                  "explanation": "Debe ser breve, más corta que el CV."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q8",
              "question": "¿Qué es un yacimiento de empleo?",
              "options": [
                {
                  "id": "a",
                  "text": "Un puesto de trabajo público",
                  "explanation": "No es un puesto concreto."
                },
                {
                  "id": "b",
                  "text": "Una base de datos de exalumnos",
                  "explanation": "No es una base de datos."
                },
                {
                  "id": "c",
                  "text": "Un centro formativo de FP",
                  "explanation": "No es un centro formativo."
                },
                {
                  "id": "d",
                  "text": "Un área con gran demanda de empleo potencial",
                  "explanation": "Correcto. Sector o ámbito con mucha demanda de empleo en el futuro."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q9",
              "question": "¿Cuál es una fuente de empleo del sector público?",
              "options": [
                {
                  "id": "a",
                  "text": "Instagram",
                  "explanation": "Instagram es una red social."
                },
                {
                  "id": "b",
                  "text": "LinkedIn",
                  "explanation": "LinkedIn es una red privada."
                },
                {
                  "id": "c",
                  "text": "SEPE",
                  "explanation": "Correcto. El SEPE es el Servicio Público de Empleo Estatal."
                },
                {
                  "id": "d",
                  "text": "Indeed",
                  "explanation": "Indeed es un portal privado."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q10",
              "question": "En una dinámica grupal, el objetivo principal es:",
              "options": [
                {
                  "id": "a",
                  "text": "Mostrar el expediente académico",
                  "explanation": "No es lo que se valora en una dinámica."
                },
                {
                  "id": "b",
                  "text": "Realizar una entrevista individual",
                  "explanation": "Es grupal, no individual."
                },
                {
                  "id": "c",
                  "text": "Verificar conocimientos técnicos",
                  "explanation": "Los conocimientos técnicos se valoran con pruebas técnicas."
                },
                {
                  "id": "d",
                  "text": "Evaluar habilidades sociales y de trabajo en grupo",
                  "explanation": "Correcto. Observan cómo te relacionas, colaboras y comunicas en grupo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q11",
              "question": "¿Qué técnica se usa en entrevistas para evaluar cómo actuó una persona en el pasado?",
              "options": [
                {
                  "id": "a",
                  "text": "Role playing",
                  "explanation": "El role playing simula una situación en el momento."
                },
                {
                  "id": "b",
                  "text": "Entrevista por competencias",
                  "explanation": "Correcto. Pregunta por situaciones reales del pasado para predecir el comportamiento."
                },
                {
                  "id": "c",
                  "text": "Entrevista libre",
                  "explanation": "La entrevista libre no tiene estructura fija."
                },
                {
                  "id": "d",
                  "text": "Evaluación por desempeño",
                  "explanation": "La evaluación del desempeño es de empleados ya contratados."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q12",
              "question": "La reputación digital es:",
              "options": [
                {
                  "id": "a",
                  "text": "La imagen profesional que se proyecta en entornos online",
                  "explanation": "Correcto. Es la imagen profesional que proyectas en Internet."
                },
                {
                  "id": "b",
                  "text": "Un tipo de carta formal",
                  "explanation": "No es una carta."
                },
                {
                  "id": "c",
                  "text": "El número de seguidores en redes",
                  "explanation": "Los seguidores no definen la reputación."
                },
                {
                  "id": "d",
                  "text": "Un currículum descargado",
                  "explanation": "No es un CV."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q13",
              "question": "¿Qué opción contribuye a mejorar la marca personal?",
              "options": [
                {
                  "id": "a",
                  "text": "No tener perfil en redes sociales",
                  "explanation": "No tener presencia no mejora tu marca."
                },
                {
                  "id": "b",
                  "text": "Criticar a otras personas públicamente",
                  "explanation": "Criticar en público daña tu imagen."
                },
                {
                  "id": "c",
                  "text": "Usar perfiles anónimos",
                  "explanation": "Los perfiles anónimos no construyen marca personal."
                },
                {
                  "id": "d",
                  "text": "Compartir contenido profesional coherente",
                  "explanation": "Correcto. Compartir contenido profesional y coherente construye la marca."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q14",
              "question": "¿Cuál es un ejemplo de herramienta para la búsqueda de empleo?",
              "options": [
                {
                  "id": "a",
                  "text": "Portal de empleo",
                  "explanation": "Correcto. Infojobs, Indeed, Empléate… son portales de empleo."
                },
                {
                  "id": "b",
                  "text": "Registro civil",
                  "explanation": "El Registro Civil no sirve para buscar trabajo."
                },
                {
                  "id": "c",
                  "text": "Carta de recomendación",
                  "explanation": "La carta de recomendación es un documento de apoyo, no una herramienta de búsqueda."
                },
                {
                  "id": "d",
                  "text": "Calendario lunar",
                  "explanation": "No tiene relación."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q15",
              "question": "¿Qué apartado del CV debe reflejar la formación académica?",
              "options": [
                {
                  "id": "a",
                  "text": "Idiomas",
                  "explanation": "Idiomas es otro apartado."
                },
                {
                  "id": "b",
                  "text": "Experiencia laboral",
                  "explanation": "Experiencia es otro apartado."
                },
                {
                  "id": "c",
                  "text": "Formación reglada",
                  "explanation": "Correcto. Formación reglada: títulos oficiales (ESO, FP, grado…)."
                },
                {
                  "id": "d",
                  "text": "Perfil personal",
                  "explanation": "El perfil es un resumen personal."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q16",
              "question": "¿Qué indica que un CV ha sido personalizado para una oferta?",
              "options": [
                {
                  "id": "a",
                  "text": "Incluye experiencias irrelevantes",
                  "explanation": "Lo irrelevante resta."
                },
                {
                  "id": "b",
                  "text": "Tiene más de 3 páginas",
                  "explanation": "Un CV largo no está personalizado."
                },
                {
                  "id": "c",
                  "text": "Tiene diseño colorido",
                  "explanation": "El diseño no personaliza el contenido."
                },
                {
                  "id": "d",
                  "text": "Se adapta al lenguaje y requisitos del puesto",
                  "explanation": "Correcto. Usa las palabras y requisitos de la oferta."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q17",
              "question": "¿Qué no debe hacerse durante una entrevista laboral?",
              "options": [
                {
                  "id": "a",
                  "text": "Preguntar por las condiciones del puesto",
                  "explanation": "Preguntar por las condiciones es correcto."
                },
                {
                  "id": "b",
                  "text": "Preparar posibles respuestas",
                  "explanation": "Preparar respuestas es recomendable."
                },
                {
                  "id": "c",
                  "text": "Investigar sobre la empresa",
                  "explanation": "Investigar la empresa es recomendable."
                },
                {
                  "id": "d",
                  "text": "Mentir sobre la experiencia",
                  "explanation": "Correcto. Mentir se descubre y te descalifica."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q18",
              "question": "¿Cuál de los siguientes documentos permite evidenciar habilidades y trabajos propios?",
              "options": [
                {
                  "id": "a",
                  "text": "Padrón municipal",
                  "explanation": "El padrón no muestra habilidades."
                },
                {
                  "id": "b",
                  "text": "Certificado médico",
                  "explanation": "El certificado médico no muestra habilidades."
                },
                {
                  "id": "c",
                  "text": "Portfolio digital",
                  "explanation": "Correcto. Reúne tus trabajos y proyectos como prueba de lo que sabes hacer."
                },
                {
                  "id": "d",
                  "text": "Carta de queja",
                  "explanation": "No tiene relación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q19",
              "question": "¿Qué estrategia favorece el networking?",
              "options": [
                {
                  "id": "a",
                  "text": "Esperar a ser contactado sin actuar",
                  "explanation": "Esperar sin actuar no crea red."
                },
                {
                  "id": "b",
                  "text": "Usar solo redes personales",
                  "explanation": "Solo con redes personales la red es limitada."
                },
                {
                  "id": "c",
                  "text": "Evitar el contacto con otros profesionales",
                  "explanation": "Es lo contrario del networking."
                },
                {
                  "id": "d",
                  "text": "Asistir a eventos profesionales y mantener contacto",
                  "explanation": "Correcto. Acudir a eventos y mantener el contacto crea red profesional."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT1"
            },
            {
              "id": "ipe2-ut1-q20",
              "question": "¿Qué estructura básica debe tener una carta de presentación?",
              "options": [
                {
                  "id": "a",
                  "text": "Introducción, cuerpo y cierre",
                  "explanation": "Correcto. Introducción, cuerpo y cierre (con despedida y firma)."
                },
                {
                  "id": "b",
                  "text": "Imágenes y emojis",
                  "explanation": "Imágenes y emojis no son profesionales."
                },
                {
                  "id": "c",
                  "text": "Una tabla comparativa",
                  "explanation": "Una tabla no es la estructura de una carta."
                },
                {
                  "id": "d",
                  "text": "Solo nombre y apellidos",
                  "explanation": "Faltaría todo el contenido."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT1"
            }
          ]
        },
        {
          "id": "ut2",
          "title": "Unidad 2",
          "questions": [
            {
              "id": "ipe2-ut2-q1",
              "question": "¿Qué son las competencias personales?",
              "options": [
                {
                  "id": "a",
                  "text": "Capacidades relacionadas con el autoconocimiento y la autorregulación",
                  "explanation": "Correcto. Se refieren a conocerse y gestionarse uno mismo."
                },
                {
                  "id": "b",
                  "text": "Conocimientos técnicos adquiridos en un ciclo formativo",
                  "explanation": "Eso son competencias técnicas."
                },
                {
                  "id": "c",
                  "text": "Reglas externas que controlan el comportamiento",
                  "explanation": "Las normas externas no son competencias."
                },
                {
                  "id": "d",
                  "text": "Normas impuestas por el entorno social",
                  "explanation": "Las normas sociales no son competencias personales."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q2",
              "question": "¿Qué implica tener empatía en un entorno profesional?",
              "options": [
                {
                  "id": "a",
                  "text": "Comprender y respetar las emociones ajenas",
                  "explanation": "Correcto. Comprender y respetar cómo se sienten los demás."
                },
                {
                  "id": "b",
                  "text": "Aceptar cualquier comportamiento",
                  "explanation": "Empatía no es aceptar cualquier conducta."
                },
                {
                  "id": "c",
                  "text": "Controlar a los demás emocionalmente",
                  "explanation": "Controlar a otros es manipulación."
                },
                {
                  "id": "d",
                  "text": "No mostrar emociones en el trabajo",
                  "explanation": "La empatía no consiste en no mostrar emociones."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q3",
              "question": "¿Qué caracteriza al liderazgo distribuido?",
              "options": [
                {
                  "id": "a",
                  "text": "Las decisiones las toma el supervisor externo",
                  "explanation": "Eso es liderazgo externo o jerárquico."
                },
                {
                  "id": "b",
                  "text": "Se evitan los conflictos decidiendo por mayoría",
                  "explanation": "Votar no es liderazgo distribuido."
                },
                {
                  "id": "c",
                  "text": "Una sola persona dirige todo el proceso",
                  "explanation": "Eso es liderazgo centralizado."
                },
                {
                  "id": "d",
                  "text": "El liderazgo es compartido entre los miembros del grupo",
                  "explanation": "Correcto. El liderazgo se reparte entre los miembros según la tarea."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q4",
              "question": "¿Qué es una fase del trabajo grupal según el modelo de Tuckman?",
              "options": [
                {
                  "id": "a",
                  "text": "Gestión externa",
                  "explanation": "No es una fase de Tuckman."
                },
                {
                  "id": "b",
                  "text": "Asignación salarial",
                  "explanation": "No es una fase de Tuckman."
                },
                {
                  "id": "c",
                  "text": "Evaluación",
                  "explanation": "No forma parte del modelo clásico."
                },
                {
                  "id": "d",
                  "text": "Formación",
                  "explanation": "Correcto. Formación (forming), luego conflicto, normalización y desempeño."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q5",
              "question": "¿Cuál es un ejemplo de comunicación no verbal?",
              "options": [
                {
                  "id": "a",
                  "text": "Documentos administrativos",
                  "explanation": "Es comunicación escrita."
                },
                {
                  "id": "b",
                  "text": "Normas escritas del grupo",
                  "explanation": "Es comunicación escrita."
                },
                {
                  "id": "c",
                  "text": "Mensajes de correo electrónico",
                  "explanation": "Es comunicación escrita."
                },
                {
                  "id": "d",
                  "text": "Gestos y posturas corporales",
                  "explanation": "Correcto. Gestos, posturas y miradas comunican sin palabras."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q6",
              "question": "¿Qué herramienta facilita la planificación visual del trabajo en grupo?",
              "options": [
                {
                  "id": "a",
                  "text": "Mapa mental",
                  "explanation": "Correcto. Organiza ideas y tareas de forma visual."
                },
                {
                  "id": "b",
                  "text": "Reglamento interno",
                  "explanation": "El reglamento es un texto normativo."
                },
                {
                  "id": "c",
                  "text": "Contrato laboral",
                  "explanation": "El contrato es un documento legal."
                },
                {
                  "id": "d",
                  "text": "Registro de incidencias",
                  "explanation": "El registro de incidencias no planifica."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q7",
              "question": "¿Qué actitud favorece el trabajo cooperativo?",
              "options": [
                {
                  "id": "a",
                  "text": "Competencia constante entre miembros",
                  "explanation": "Competir siempre perjudica la cooperación."
                },
                {
                  "id": "b",
                  "text": "Escucha activa y compromiso",
                  "explanation": "Correcto. Escuchar y comprometerse favorece la cooperación."
                },
                {
                  "id": "c",
                  "text": "Delegación en el líder",
                  "explanation": "Delegarlo todo en el líder no es cooperar."
                },
                {
                  "id": "d",
                  "text": "Aislamiento funcional",
                  "explanation": "Aislarse impide cooperar."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q8",
              "question": "¿Qué significa autorregularse dentro de un equipo?",
              "options": [
                {
                  "id": "a",
                  "text": "Controlar las emociones ajenas",
                  "explanation": "Las emociones ajenas no se controlan."
                },
                {
                  "id": "b",
                  "text": "Revisar y adaptar el propio comportamiento",
                  "explanation": "Correcto. Revisar y ajustar tu propia conducta."
                },
                {
                  "id": "c",
                  "text": "Modificar la conducta de los demás",
                  "explanation": "Cambiar a otros no es autorregularse."
                },
                {
                  "id": "d",
                  "text": "Evitar tomar decisiones",
                  "explanation": "Evitar decisiones no es autorregularse."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q9",
              "question": "¿Cuál es una técnica para mejorar la comunicación en equipos?",
              "options": [
                {
                  "id": "a",
                  "text": "Usar mensajes impersonales",
                  "explanation": "Los mensajes impersonales empeoran la comunicación."
                },
                {
                  "id": "b",
                  "text": "Turno de palabra y acuerdos sobre el canal de comunicación",
                  "explanation": "Correcto. Turnos de palabra y acordar el canal ordenan la comunicación."
                },
                {
                  "id": "c",
                  "text": "Hablar siempre en primer lugar",
                  "explanation": "Hablar siempre primero no deja participar a los demás."
                },
                {
                  "id": "d",
                  "text": "Evitar expresar opiniones personales",
                  "explanation": "Callar opiniones empobrece la comunicación."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q10",
              "question": "¿Qué elemento contribuye a una toma de decisiones compartida?",
              "options": [
                {
                  "id": "a",
                  "text": "El consenso entre los miembros del grupo",
                  "explanation": "Correcto. El consenso busca un acuerdo de todos."
                },
                {
                  "id": "b",
                  "text": "El silencio como forma de acuerdo",
                  "explanation": "El silencio no es acuerdo."
                },
                {
                  "id": "c",
                  "text": "La imposición del criterio mayoritario",
                  "explanation": "Imponer no es compartir la decisión."
                },
                {
                  "id": "d",
                  "text": "La votación secreta sin diálogo",
                  "explanation": "Votar sin diálogo no es una decisión compartida."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q11",
              "question": "¿Cuál es un signo de compromiso con el grupo?",
              "options": [
                {
                  "id": "a",
                  "text": "Cumplir tareas y ofrecer apoyo a compañeros",
                  "explanation": "Correcto. Cumplir y apoyar a los compañeros muestra compromiso."
                },
                {
                  "id": "b",
                  "text": "Evitar los conflictos sin afrontarlos",
                  "explanation": "Evitar conflictos sin resolverlos no muestra compromiso."
                },
                {
                  "id": "c",
                  "text": "Delegar todas las responsabilidades",
                  "explanation": "Delegarlo todo es falta de compromiso."
                },
                {
                  "id": "d",
                  "text": "Trabajar siempre de forma independiente",
                  "explanation": "Ir siempre por libre no es compromiso con el grupo."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q12",
              "question": "¿Qué aspecto mejora la cohesión grupal?",
              "options": [
                {
                  "id": "a",
                  "text": "La participación activa de todos los miembros",
                  "explanation": "Correcto. Que todos participen une al grupo."
                },
                {
                  "id": "b",
                  "text": "La organización jerárquica cerrada",
                  "explanation": "La jerarquía cerrada aleja a los miembros."
                },
                {
                  "id": "c",
                  "text": "La separación por niveles de experiencia",
                  "explanation": "Separar por niveles divide al grupo."
                },
                {
                  "id": "d",
                  "text": "El trabajo individualizado",
                  "explanation": "Trabajar por separado no cohesiona."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q13",
              "question": "¿Qué permite la coevaluación en el trabajo en equipo?",
              "options": [
                {
                  "id": "a",
                  "text": "Eliminar tareas poco productivas",
                  "explanation": "No elimina tareas."
                },
                {
                  "id": "b",
                  "text": "Escoger líderes mediante votación",
                  "explanation": "No es para elegir líderes."
                },
                {
                  "id": "c",
                  "text": "Valorar de forma constructiva el desempeño del grupo",
                  "explanation": "Correcto. Los miembros se valoran entre sí de forma constructiva."
                },
                {
                  "id": "d",
                  "text": "Imponer sanciones entre iguales",
                  "explanation": "No es un sistema de sanciones."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q14",
              "question": "¿Qué es una competencia social clave en el empleo?",
              "options": [
                {
                  "id": "a",
                  "text": "Inteligencia técnica",
                  "explanation": "Es técnica, no social."
                },
                {
                  "id": "b",
                  "text": "Dominio del inglés",
                  "explanation": "Es una habilidad técnica o lingüística."
                },
                {
                  "id": "c",
                  "text": "Lectura de planos",
                  "explanation": "Es técnica."
                },
                {
                  "id": "d",
                  "text": "Asertividad",
                  "explanation": "Correcto. Expresar lo que piensas con respeto: habilidad social clave."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q15",
              "question": "¿Qué ventaja tiene el feedback en el trabajo cooperativo?",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituye la evaluación formal",
                  "explanation": "No sustituye la evaluación formal."
                },
                {
                  "id": "b",
                  "text": "Elimina la figura del coordinador",
                  "explanation": "No elimina al coordinador."
                },
                {
                  "id": "c",
                  "text": "Mejora la comunicación y el rendimiento",
                  "explanation": "Correcto. El feedback mejora la comunicación y el rendimiento."
                },
                {
                  "id": "d",
                  "text": "Reduce la necesidad de planificación",
                  "explanation": "No reduce la planificación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q16",
              "question": "¿Qué canal es adecuado para una comunicación profesional digital?",
              "options": [
                {
                  "id": "a",
                  "text": "Mensajes de voz informales",
                  "explanation": "Los audios informales no son adecuados."
                },
                {
                  "id": "b",
                  "text": "Correo electrónico estructurado y claro",
                  "explanation": "Correcto. Un correo claro y estructurado es el canal profesional."
                },
                {
                  "id": "c",
                  "text": "Redes sociales personales",
                  "explanation": "Las redes personales no son el canal adecuado."
                },
                {
                  "id": "d",
                  "text": "Comunicación anónima",
                  "explanation": "Lo anónimo no es profesional."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q17",
              "question": "¿Qué actitud favorece una adaptación comunicativa eficaz?",
              "options": [
                {
                  "id": "a",
                  "text": "Flexibilidad según el interlocutor y el contexto",
                  "explanation": "Correcto. Adaptarse a la persona y al contexto."
                },
                {
                  "id": "b",
                  "text": "Mantener siempre el mismo tono y registro",
                  "explanation": "El tono debe adaptarse."
                },
                {
                  "id": "c",
                  "text": "Hablar sin detenerse para aclarar",
                  "explanation": "No aclarar dificulta la comunicación."
                },
                {
                  "id": "d",
                  "text": "Evitar hacer preguntas",
                  "explanation": "Preguntar ayuda a comunicar."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q18",
              "question": "¿Qué permite identificar un rol espontáneo en el grupo?",
              "options": [
                {
                  "id": "a",
                  "text": "La observación de las conductas reales",
                  "explanation": "Correcto. Los roles espontáneos se ven en cómo actúa cada uno."
                },
                {
                  "id": "b",
                  "text": "El horario de entrada y salida",
                  "explanation": "El horario no muestra el rol."
                },
                {
                  "id": "c",
                  "text": "La descripción del puesto de trabajo",
                  "explanation": "El puesto es el rol formal, no el espontáneo."
                },
                {
                  "id": "d",
                  "text": "El currículum de cada persona",
                  "explanation": "El CV no muestra el rol en el grupo."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q19",
              "question": "¿Qué valor refuerza la empleabilidad?",
              "options": [
                {
                  "id": "a",
                  "text": "El aislamiento profesional",
                  "explanation": "Aislarse resta empleabilidad."
                },
                {
                  "id": "b",
                  "text": "La dependencia del equipo directivo",
                  "explanation": "Depender de la dirección resta autonomía."
                },
                {
                  "id": "c",
                  "text": "La responsabilidad individual y grupal",
                  "explanation": "Correcto. La responsabilidad individual y de grupo es muy valorada."
                },
                {
                  "id": "d",
                  "text": "La experiencia exclusiva en un sector",
                  "explanation": "Una experiencia muy limitada resta versatilidad."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT2"
            },
            {
              "id": "ipe2-ut2-q20",
              "question": "¿Qué permite una programación eficiente del trabajo?",
              "options": [
                {
                  "id": "a",
                  "text": "Reducir la comunicación entre miembros",
                  "explanation": "Reducir la comunicación empeora el trabajo."
                },
                {
                  "id": "b",
                  "text": "Prever dificultades y asignar recursos adecuados",
                  "explanation": "Correcto. Prever dificultades y asignar recursos."
                },
                {
                  "id": "c",
                  "text": "Delegar todo en el líder",
                  "explanation": "Delegarlo todo no es programar."
                },
                {
                  "id": "d",
                  "text": "Ejecutar tareas sin planificación",
                  "explanation": "Sin planificación no hay programación."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT2"
            }
          ]
        },
        {
          "id": "ut3",
          "title": "Unidad 3",
          "questions": [
            {
              "id": "ipe2-ut3-q1",
              "question": "La inteligencia emocional en el entorno laboral se define como:",
              "options": [
                {
                  "id": "a",
                  "text": "El control absoluto de los impulsos emocionales.",
                  "explanation": "No se trata de controlarlas del todo."
                },
                {
                  "id": "b",
                  "text": "La capacidad de reconocer, comprender y regular las emociones propias y ajenas.",
                  "explanation": "Correcto. Reconocer, comprender y regular las emociones propias y las de los demás."
                },
                {
                  "id": "c",
                  "text": "La eliminación de emociones negativas.",
                  "explanation": "No se eliminan, se gestionan."
                },
                {
                  "id": "d",
                  "text": "La habilidad de evitar emociones en el trabajo.",
                  "explanation": "Las emociones no se evitan."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q2",
              "question": "El autoconocimiento emocional consiste en:",
              "options": [
                {
                  "id": "a",
                  "text": "Suprimir las emociones en situaciones laborales.",
                  "explanation": "Suprimirlas no es conocerlas."
                },
                {
                  "id": "b",
                  "text": "Cambiar las emociones por pensamientos positivos.",
                  "explanation": "Cambiarlas no es el primer paso."
                },
                {
                  "id": "c",
                  "text": "Controlar las emociones sin reconocerlas.",
                  "explanation": "Para controlarlas primero hay que reconocerlas."
                },
                {
                  "id": "d",
                  "text": "Identificar las propias emociones y cómo influyen en nuestras decisiones.",
                  "explanation": "Correcto. Identificar tus emociones y cómo influyen en lo que decides."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q3",
              "question": "Una estrategia eficaz de autorregulación emocional es:",
              "options": [
                {
                  "id": "a",
                  "text": "Ignorar las emociones para no distraerse.",
                  "explanation": "Ignorarlas no las regula."
                },
                {
                  "id": "b",
                  "text": "Aplicar técnicas de respiración o pausa antes de reaccionar.",
                  "explanation": "Correcto. Una pausa o respirar antes de reaccionar."
                },
                {
                  "id": "c",
                  "text": "Buscar siempre la aprobación de los demás.",
                  "explanation": "Buscar aprobación no regula tus emociones."
                },
                {
                  "id": "d",
                  "text": "Evitar expresar emociones en público.",
                  "explanation": "Ocultarlas no es regularlas."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q4",
              "question": "Reconocer las emociones ajenas permite:",
              "options": [
                {
                  "id": "a",
                  "text": "Tomar decisiones sin considerar a los demás.",
                  "explanation": "Es lo contrario."
                },
                {
                  "id": "b",
                  "text": "Evitar relacionarse con personas emocionales.",
                  "explanation": "Es lo contrario."
                },
                {
                  "id": "c",
                  "text": "Anticipar conflictos y fortalecer la empatía.",
                  "explanation": "Correcto. Permite anticipar conflictos y ser más empático."
                },
                {
                  "id": "d",
                  "text": "Ocultar nuestras propias emociones.",
                  "explanation": "No tiene relación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q5",
              "question": "Validar las emociones de otra persona significa:",
              "options": [
                {
                  "id": "a",
                  "text": "Restarles importancia.",
                  "explanation": "Restarles importancia las invalida."
                },
                {
                  "id": "b",
                  "text": "Aceptarlas sin juzgarlas ni negarlas.",
                  "explanation": "Correcto. Aceptarlas sin juzgar ni negar."
                },
                {
                  "id": "c",
                  "text": "Cambiarlas para mejorar el rendimiento.",
                  "explanation": "Validar no es cambiarlas."
                },
                {
                  "id": "d",
                  "text": "Corregirlas para que sean más racionales.",
                  "explanation": "Validar no es corregirlas."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q6",
              "question": "Una consecuencia positiva de la inteligencia emocional en el trabajo es:",
              "options": [
                {
                  "id": "a",
                  "text": "Limitar la comunicación emocional.",
                  "explanation": "Limitar la comunicación no es una ventaja."
                },
                {
                  "id": "b",
                  "text": "Fomentar la distancia profesional.",
                  "explanation": "La distancia no es el objetivo."
                },
                {
                  "id": "c",
                  "text": "Aumentar la competencia entre compañeros.",
                  "explanation": "La competencia no es el objetivo."
                },
                {
                  "id": "d",
                  "text": "Reducir conflictos y mejorar la toma de decisiones.",
                  "explanation": "Correcto. Hay menos conflictos y se toman mejores decisiones."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q7",
              "question": "Gestionar bien el tiempo implica:",
              "options": [
                {
                  "id": "a",
                  "text": "Realizar todas las tareas sin descanso.",
                  "explanation": "Sin descanso cae el rendimiento."
                },
                {
                  "id": "b",
                  "text": "Trabajar sin planificación para ser flexible.",
                  "explanation": "Sin planificación se pierde tiempo."
                },
                {
                  "id": "c",
                  "text": "Hacer lo importante de forma eficiente y equilibrada.",
                  "explanation": "Correcto. Hacer lo importante, de forma eficiente y equilibrada."
                },
                {
                  "id": "d",
                  "text": "Priorizar la cantidad sobre la calidad.",
                  "explanation": "La calidad importa más que la cantidad."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q8",
              "question": "La planificación personal y profesional debe comenzar por:",
              "options": [
                {
                  "id": "a",
                  "text": "Dejar espacio a la improvisación total.",
                  "explanation": "La improvisación total impide planificar."
                },
                {
                  "id": "b",
                  "text": "Definir objetivos concretos y alcanzables.",
                  "explanation": "Correcto. Objetivos concretos y alcanzables."
                },
                {
                  "id": "c",
                  "text": "Elaborar listas interminables de tareas.",
                  "explanation": "Las listas infinitas agobian."
                },
                {
                  "id": "d",
                  "text": "Centrarse solo en tareas urgentes.",
                  "explanation": "Solo lo urgente deja lo importante de lado."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q9",
              "question": "La matriz de Eisenhower ayuda a:",
              "options": [
                {
                  "id": "a",
                  "text": "Sustituir la planificación por intuición.",
                  "explanation": "No sustituye la planificación."
                },
                {
                  "id": "b",
                  "text": "Delegar todas las tareas rutinarias.",
                  "explanation": "Solo se delega una parte de las tareas."
                },
                {
                  "id": "c",
                  "text": "Clasificar las tareas según su urgencia e importancia.",
                  "explanation": "Correcto. Clasifica las tareas en urgente/importante."
                },
                {
                  "id": "d",
                  "text": "Eliminar todas las tareas no urgentes.",
                  "explanation": "No elimina todo lo no urgente."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q10",
              "question": "Según el método Ivy Lee, una persona debe:",
              "options": [
                {
                  "id": "a",
                  "text": "Realizar solo las tareas más cortas primero.",
                  "explanation": "No ordena por duración."
                },
                {
                  "id": "b",
                  "text": "Anotar todas las tareas posibles sin jerarquía.",
                  "explanation": "Sí hay jerarquía."
                },
                {
                  "id": "c",
                  "text": "Cambiar de tarea cada cinco minutos.",
                  "explanation": "Cambiar cada cinco minutos rompe la concentración."
                },
                {
                  "id": "d",
                  "text": "Elaborar una lista de seis tareas diarias ordenadas por prioridad.",
                  "explanation": "Correcto. Seis tareas al día, por orden de prioridad."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q11",
              "question": "La actitud flexible ante el cambio se caracteriza por:",
              "options": [
                {
                  "id": "a",
                  "text": "Mantener siempre las rutinas establecidas.",
                  "explanation": "Mantener siempre la rutina es rigidez."
                },
                {
                  "id": "b",
                  "text": "Responder activamente y con creatividad a nuevas situaciones.",
                  "explanation": "Correcto. Responder de forma activa y creativa a lo nuevo."
                },
                {
                  "id": "c",
                  "text": "Resistirse a las transformaciones del entorno.",
                  "explanation": "Resistirse es lo contrario."
                },
                {
                  "id": "d",
                  "text": "Evitar toda forma de incertidumbre.",
                  "explanation": "La incertidumbre forma parte del cambio."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q12",
              "question": "El estrés profesional es:",
              "options": [
                {
                  "id": "a",
                  "text": "Una respuesta natural ante exigencias percibidas como amenazantes.",
                  "explanation": "Correcto. Es una respuesta natural ante exigencias que vivimos como amenaza."
                },
                {
                  "id": "b",
                  "text": "Un problema psicológico sin relación con el entorno laboral.",
                  "explanation": "Sí tiene relación con el trabajo."
                },
                {
                  "id": "c",
                  "text": "Una emoción exclusiva de personas poco organizadas.",
                  "explanation": "Le puede pasar a cualquiera."
                },
                {
                  "id": "d",
                  "text": "Una actitud voluntaria frente a las dificultades.",
                  "explanation": "No es una actitud voluntaria."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q13",
              "question": "Una técnica eficaz para reducir el estrés en el trabajo es:",
              "options": [
                {
                  "id": "a",
                  "text": "Evitar toda interacción con el equipo.",
                  "explanation": "Aislarse no reduce el estrés."
                },
                {
                  "id": "b",
                  "text": "Planificar el tiempo de forma realista y hacer pausas activas.",
                  "explanation": "Correcto. Planificar de forma realista y hacer pausas activas."
                },
                {
                  "id": "c",
                  "text": "Ignorar los síntomas de cansancio.",
                  "explanation": "Ignorar el cansancio lo agrava."
                },
                {
                  "id": "d",
                  "text": "Trabajar sin interrupciones durante horas.",
                  "explanation": "Trabajar horas sin parar aumenta el estrés."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q14",
              "question": "La resiliencia profesional implica:",
              "options": [
                {
                  "id": "a",
                  "text": "Ocultar las emociones ante los demás.",
                  "explanation": "Ocultar emociones no es resiliencia."
                },
                {
                  "id": "b",
                  "text": "Evitar enfrentarse a los problemas.",
                  "explanation": "Evitar los problemas no es resiliencia."
                },
                {
                  "id": "c",
                  "text": "Superar las dificultades y aprender de ellas.",
                  "explanation": "Correcto. Superar las dificultades y aprender de ellas."
                },
                {
                  "id": "d",
                  "text": "Mantener una actitud indiferente ante los errores.",
                  "explanation": "La indiferencia no es resiliencia."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q15",
              "question": "Una persona resiliente se caracteriza por:",
              "options": [
                {
                  "id": "a",
                  "text": "Negar sus emociones para no mostrar debilidad.",
                  "explanation": "Negar emociones no es resiliencia."
                },
                {
                  "id": "b",
                  "text": "Mantener una visión realista pero esperanzadora.",
                  "explanation": "Correcto. Una visión realista pero con esperanza."
                },
                {
                  "id": "c",
                  "text": "Rechazar la ayuda externa.",
                  "explanation": "Pedir ayuda es parte de ser resiliente."
                },
                {
                  "id": "d",
                  "text": "Culpar a otros de sus fracasos.",
                  "explanation": "Culpar a otros no es resiliencia."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q16",
              "question": "En el afrontamiento de conflictos laborales se recomienda:",
              "options": [
                {
                  "id": "a",
                  "text": "Escuchar activamente y buscar soluciones compartidas.",
                  "explanation": "Correcto. Escucha activa y soluciones compartidas."
                },
                {
                  "id": "b",
                  "text": "Imponer las propias opiniones.",
                  "explanation": "Imponer agrava el conflicto."
                },
                {
                  "id": "c",
                  "text": "Rehuir toda confrontación.",
                  "explanation": "Huir no lo resuelve."
                },
                {
                  "id": "d",
                  "text": "Evitar el diálogo para no empeorar la situación.",
                  "explanation": "Sin diálogo no se resuelve."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q17",
              "question": "El clima laboral se define como:",
              "options": [
                {
                  "id": "a",
                  "text": "El número de empleados en plantilla.",
                  "explanation": "Es un dato de plantilla."
                },
                {
                  "id": "b",
                  "text": "La política salarial vigente.",
                  "explanation": "Es un aspecto económico."
                },
                {
                  "id": "c",
                  "text": "La productividad media de la empresa.",
                  "explanation": "Es un indicador de rendimiento."
                },
                {
                  "id": "d",
                  "text": "La percepción compartida sobre el entorno de trabajo.",
                  "explanation": "Correcto. Cómo perciben los trabajadores su entorno de trabajo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q18",
              "question": "Las relaciones interpersonales positivas en el trabajo se basan en:",
              "options": [
                {
                  "id": "a",
                  "text": "Respeto, comunicación clara y colaboración.",
                  "explanation": "Correcto. Respeto, comunicación clara y colaboración."
                },
                {
                  "id": "b",
                  "text": "Individualismo profesional.",
                  "explanation": "El individualismo no crea buenas relaciones."
                },
                {
                  "id": "c",
                  "text": "Competencia y rivalidad entre compañeros.",
                  "explanation": "La rivalidad las deteriora."
                },
                {
                  "id": "d",
                  "text": "Silencio ante los desacuerdos.",
                  "explanation": "Callar los desacuerdos los acumula."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q19",
              "question": "La cohesión grupal se relaciona con:",
              "options": [
                {
                  "id": "a",
                  "text": "La ausencia de comunicación entre compañeros.",
                  "explanation": "Sin comunicación no hay cohesión."
                },
                {
                  "id": "b",
                  "text": "La jerarquía rígida dentro del grupo.",
                  "explanation": "La rigidez no cohesiona."
                },
                {
                  "id": "c",
                  "text": "La falta de normas compartidas.",
                  "explanation": "Sin normas compartidas no hay cohesión."
                },
                {
                  "id": "d",
                  "text": "El sentimiento de pertenencia y apoyo mutuo entre los miembros del equipo.",
                  "explanation": "Correcto. Sentirse parte del equipo y apoyarse mutuamente."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT3"
            },
            {
              "id": "ipe2-ut3-q20",
              "question": "Un ambiente de trabajo saludable se caracteriza por:",
              "options": [
                {
                  "id": "a",
                  "text": "Claridad de funciones, equidad y reconocimiento del esfuerzo.",
                  "explanation": "Correcto. Funciones claras, equidad y reconocimiento del esfuerzo."
                },
                {
                  "id": "b",
                  "text": "Falta de autonomía y participación.",
                  "explanation": "La falta de autonomía empeora el ambiente."
                },
                {
                  "id": "c",
                  "text": "Exigencias altas sin recursos suficientes.",
                  "explanation": "Mucha exigencia sin recursos genera estrés."
                },
                {
                  "id": "d",
                  "text": "Evitación de los conflictos y silenciamiento de opiniones.",
                  "explanation": "Silenciar opiniones daña el clima."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT3"
            }
          ]
        },
        {
          "id": "ut4",
          "title": "Unidad 4",
          "questions": [
            {
              "id": "ipe2-ut4-q1",
              "question": "¿Qué es el emprendimiento con propósito?",
              "options": [
                {
                  "id": "a",
                  "text": "Una forma de vender productos sin estrategia",
                  "explanation": "Sin estrategia no hay propósito."
                },
                {
                  "id": "b",
                  "text": "Un negocio enfocado solo en maximizar beneficios",
                  "explanation": "Solo buscar beneficio no es emprender con propósito."
                },
                {
                  "id": "c",
                  "text": "Una iniciativa que busca generar impacto social y/o ambiental positivo",
                  "explanation": "Correcto. Además de ser viable, busca un impacto social o ambiental positivo."
                },
                {
                  "id": "d",
                  "text": "Un modelo de inversión especulativa",
                  "explanation": "La especulación no tiene propósito social."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q2",
              "question": "¿Qué caracteriza al emprendimiento social?",
              "options": [
                {
                  "id": "a",
                  "text": "Se basa únicamente en intereses comerciales",
                  "explanation": "No se basa solo en intereses comerciales."
                },
                {
                  "id": "b",
                  "text": "Elimina la participación ciudadana",
                  "explanation": "Al contrario: suele implicar a la ciudadanía."
                },
                {
                  "id": "c",
                  "text": "Depende siempre de ayudas públicas",
                  "explanation": "No depende siempre de ayudas."
                },
                {
                  "id": "d",
                  "text": "Busca resolver un problema social desde la acción emprendedora",
                  "explanation": "Correcto. Resolver un problema social emprendiendo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q3",
              "question": "¿Qué implica el intraemprendimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "Ser autónomo sin depender de nadie",
                  "explanation": "Ser autónomo es emprender por tu cuenta."
                },
                {
                  "id": "b",
                  "text": "Crear una empresa desde cero",
                  "explanation": "Crear una empresa es emprendimiento externo."
                },
                {
                  "id": "c",
                  "text": "Rechazar toda forma de innovación",
                  "explanation": "Es lo contrario."
                },
                {
                  "id": "d",
                  "text": "Proponer mejoras desde dentro de una organización existente",
                  "explanation": "Correcto. Emprender e innovar dentro de una empresa que ya existe."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q4",
              "question": "¿Qué es una innovación de producto?",
              "options": [
                {
                  "id": "a",
                  "text": "Una campaña publicitaria sin cambios reales",
                  "explanation": "Sin cambios reales no hay innovación."
                },
                {
                  "id": "b",
                  "text": "Un cambio en la forma jurídica de una empresa",
                  "explanation": "Eso es un cambio legal."
                },
                {
                  "id": "c",
                  "text": "Una mejora en las características de un bien o servicio",
                  "explanation": "Correcto. Mejorar las características de un bien o servicio."
                },
                {
                  "id": "d",
                  "text": "La eliminación del departamento de ventas",
                  "explanation": "No es innovación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q5",
              "question": "¿Qué tipo de innovación afecta a la gestión interna de una organización?",
              "options": [
                {
                  "id": "a",
                  "text": "Innovación organizativa",
                  "explanation": "Correcto. Cambia la forma de organizarse y gestionarse."
                },
                {
                  "id": "b",
                  "text": "Innovación de marketing",
                  "explanation": "La de marketing cambia cómo se vende o se promociona."
                },
                {
                  "id": "c",
                  "text": "Innovación de producto",
                  "explanation": "La de producto cambia el bien o servicio."
                },
                {
                  "id": "d",
                  "text": "Innovación económica",
                  "explanation": "No es uno de los tipos clásicos."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q6",
              "question": "¿Qué se entiende por cultura emprendedora?",
              "options": [
                {
                  "id": "a",
                  "text": "Un sistema obligatorio de creación de empresas",
                  "explanation": "No es obligatoria."
                },
                {
                  "id": "b",
                  "text": "Una actitud pasiva frente al cambio",
                  "explanation": "Es lo contrario: actitud activa."
                },
                {
                  "id": "c",
                  "text": "El rechazo a los modelos colaborativos",
                  "explanation": "Es lo contrario."
                },
                {
                  "id": "d",
                  "text": "Conjunto de actitudes y valores que impulsan la iniciativa personal",
                  "explanation": "Correcto. Actitudes y valores que impulsan la iniciativa personal."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q7",
              "question": "¿Qué valor es clave en el emprendimiento ético?",
              "options": [
                {
                  "id": "a",
                  "text": "La responsabilidad",
                  "explanation": "Correcto. Asumir las consecuencias de lo que haces."
                },
                {
                  "id": "b",
                  "text": "El aislamiento",
                  "explanation": "El aislamiento no es un valor ético."
                },
                {
                  "id": "c",
                  "text": "La imposición",
                  "explanation": "La imposición no es ética."
                },
                {
                  "id": "d",
                  "text": "El oportunismo",
                  "explanation": "El oportunismo no es ético."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q8",
              "question": "¿Qué actitud fomenta la innovación?",
              "options": [
                {
                  "id": "a",
                  "text": "Conformismo",
                  "explanation": "El conformismo frena la innovación."
                },
                {
                  "id": "b",
                  "text": "Repetición constante",
                  "explanation": "Repetir no innova."
                },
                {
                  "id": "c",
                  "text": "Proactividad",
                  "explanation": "Correcto. Anticiparse y tomar la iniciativa."
                },
                {
                  "id": "d",
                  "text": "Desinterés",
                  "explanation": "El desinterés frena la innovación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q9",
              "question": "¿Qué elemento es esencial para el autoconocimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "Identificar fortalezas y debilidades",
                  "explanation": "Correcto. Identificar tus fortalezas y debilidades."
                },
                {
                  "id": "b",
                  "text": "Mantenerse ajeno a los cambios",
                  "explanation": "Ignorar los cambios no ayuda a conocerse."
                },
                {
                  "id": "c",
                  "text": "Evitar la reflexión personal",
                  "explanation": "Sin reflexión no hay autoconocimiento."
                },
                {
                  "id": "d",
                  "text": "Copiar ideas ajenas",
                  "explanation": "Copiar no es conocerse."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q10",
              "question": "¿Qué es el empoderamiento personal?",
              "options": [
                {
                  "id": "a",
                  "text": "Actuar sin asumir consecuencias",
                  "explanation": "Eso es irresponsabilidad."
                },
                {
                  "id": "b",
                  "text": "Rechazar la crítica constructiva",
                  "explanation": "Rechazar críticas no empodera."
                },
                {
                  "id": "c",
                  "text": "Capacidad para tomar decisiones con autonomía y confianza",
                  "explanation": "Correcto. Decidir con autonomía y confianza."
                },
                {
                  "id": "d",
                  "text": "Delegar siempre en otros",
                  "explanation": "Delegarlo todo es dependencia."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q11",
              "question": "¿Qué es un ODS?",
              "options": [
                {
                  "id": "a",
                  "text": "Orden de Desarrollo Simplificado",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "b",
                  "text": "Organismo de Dirección Social",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "c",
                  "text": "Oferta de Descuento Sostenible",
                  "explanation": "No es esa sigla."
                },
                {
                  "id": "d",
                  "text": "Objetivo de Desarrollo Sostenible",
                  "explanation": "Correcto. Objetivos de Desarrollo Sostenible: 17 metas de la ONU para 2030."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q12",
              "question": "¿Qué relación hay entre los ODS y el emprendimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "Solo aplican a grandes empresas",
                  "explanation": "Aplican a todo tipo de organizaciones."
                },
                {
                  "id": "b",
                  "text": "Son dos conceptos opuestos",
                  "explanation": "No son opuestos."
                },
                {
                  "id": "c",
                  "text": "El emprendimiento puede contribuir al cumplimiento de los ODS",
                  "explanation": "Correcto. Emprender puede ayudar a cumplir los ODS."
                },
                {
                  "id": "d",
                  "text": "Los ODS eliminan la innovación",
                  "explanation": "No eliminan la innovación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q13",
              "question": "¿Qué tipo de innovación busca soluciones simples y económicas?",
              "options": [
                {
                  "id": "a",
                  "text": "Innovación de lujo",
                  "explanation": "Lo de lujo es lo contrario."
                },
                {
                  "id": "b",
                  "text": "Innovación especulativa",
                  "explanation": "No busca soluciones simples."
                },
                {
                  "id": "c",
                  "text": "Innovación frugal",
                  "explanation": "Correcto. Soluciones sencillas y baratas con pocos recursos."
                },
                {
                  "id": "d",
                  "text": "Innovación decorativa",
                  "explanation": "No es un tipo de innovación."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q14",
              "question": "¿Qué es el Canvas de modelo de negocio?",
              "options": [
                {
                  "id": "a",
                  "text": "Un contrato de compraventa",
                  "explanation": "No es un contrato."
                },
                {
                  "id": "b",
                  "text": "Una forma de solicitar ayudas públicas",
                  "explanation": "No sirve para pedir ayudas."
                },
                {
                  "id": "c",
                  "text": "Un diseño gráfico publicitario",
                  "explanation": "No es diseño publicitario."
                },
                {
                  "id": "d",
                  "text": "Herramienta visual para organizar una idea emprendedora",
                  "explanation": "Correcto. Lienzo visual de 9 bloques para organizar una idea de negocio."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q15",
              "question": "¿Qué son las políticas públicas de emprendimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "Programas y apoyos ofrecidos por instituciones para fomentar el emprendimiento",
                  "explanation": "Correcto. Programas y apoyos públicos para fomentar el emprendimiento."
                },
                {
                  "id": "b",
                  "text": "Regulaciones que limitan la iniciativa",
                  "explanation": "Al contrario: lo fomentan."
                },
                {
                  "id": "c",
                  "text": "Actividades privadas sin control",
                  "explanation": "Son públicas, no privadas."
                },
                {
                  "id": "d",
                  "text": "Normas que prohíben innovar",
                  "explanation": "No prohíben innovar."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q16",
              "question": "¿Qué recurso puede ayudar a emprender?",
              "options": [
                {
                  "id": "a",
                  "text": "Un vivero de empresas",
                  "explanation": "Correcto. Da espacio y asesoramiento a empresas nuevas."
                },
                {
                  "id": "b",
                  "text": "Una carta de despido",
                  "explanation": "No ayuda a emprender."
                },
                {
                  "id": "c",
                  "text": "Un impuesto extra",
                  "explanation": "Un impuesto no ayuda."
                },
                {
                  "id": "d",
                  "text": "Una sanción administrativa",
                  "explanation": "Una sanción no ayuda."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q17",
              "question": "¿Qué objetivo busca la innovación sostenible?",
              "options": [
                {
                  "id": "a",
                  "text": "Ignorar el impacto ambiental",
                  "explanation": "Ignorar el impacto es lo contrario."
                },
                {
                  "id": "b",
                  "text": "Crear valor respetando el entorno y las personas",
                  "explanation": "Correcto. Crear valor respetando el entorno y a las personas."
                },
                {
                  "id": "c",
                  "text": "Vender sin límites",
                  "explanation": "Vender sin límites no es sostenible."
                },
                {
                  "id": "d",
                  "text": "Aumentar la exclusividad",
                  "explanation": "La exclusividad no es su objetivo."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q18",
              "question": "¿Qué permite el liderazgo ético?",
              "options": [
                {
                  "id": "a",
                  "text": "Imponer criterios personales",
                  "explanation": "Imponer no es ético."
                },
                {
                  "id": "b",
                  "text": "Evitar responsabilidades",
                  "explanation": "Evitar responsabilidades no es ético."
                },
                {
                  "id": "c",
                  "text": "Aislar a los equipos",
                  "explanation": "Aislar no es ético."
                },
                {
                  "id": "d",
                  "text": "Tomar decisiones respetando valores y a las personas",
                  "explanation": "Correcto. Decidir respetando los valores y a las personas."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q19",
              "question": "¿Qué función tiene el autodiagnóstico emprendedor?",
              "options": [
                {
                  "id": "a",
                  "text": "Diseñar un videojuego",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "b",
                  "text": "Crear un logo publicitario",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "c",
                  "text": "Analizar el mercado bursátil",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "d",
                  "text": "Identificar competencias propias para emprender",
                  "explanation": "Correcto. Identificar tus competencias para emprender."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            },
            {
              "id": "ipe2-ut4-q20",
              "question": "¿Qué significa innovación aplicada?",
              "options": [
                {
                  "id": "a",
                  "text": "Publicar una página web estática",
                  "explanation": "Una web estática no es innovación aplicada."
                },
                {
                  "id": "b",
                  "text": "Reducir gastos a toda costa",
                  "explanation": "Recortar gastos no es innovar."
                },
                {
                  "id": "c",
                  "text": "Usar ideas copiadas",
                  "explanation": "Copiar no es innovar."
                },
                {
                  "id": "d",
                  "text": "Implementar mejoras reales en productos, servicios o procesos",
                  "explanation": "Correcto. Llevar mejoras reales a productos, servicios o procesos."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT4"
            }
          ]
        },
        {
          "id": "ut5",
          "title": "Unidad 5",
          "questions": [
            {
              "id": "ipe2-ut5-q1",
              "question": "¿Cuál es el primer paso para detectar oportunidades de emprendimiento?",
              "options": [
                {
                  "id": "a",
                  "text": "Diseñar un plan financiero",
                  "explanation": "El plan financiero viene después."
                },
                {
                  "id": "b",
                  "text": "Crear una idea original",
                  "explanation": "La idea surge de analizar problemas reales."
                },
                {
                  "id": "c",
                  "text": "Definir la identidad visual",
                  "explanation": "La identidad visual viene mucho después."
                },
                {
                  "id": "d",
                  "text": "Analizar el entorno y los problemas reales",
                  "explanation": "Correcto. Primero se analizan el entorno y los problemas reales."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q2",
              "question": "¿Qué metodología parte del problema como motor de innovación?",
              "options": [
                {
                  "id": "a",
                  "text": "Scrum",
                  "explanation": "Scrum es un marco para gestionar proyectos."
                },
                {
                  "id": "b",
                  "text": "Marketing mix",
                  "explanation": "El marketing mix trata producto, precio, distribución y promoción."
                },
                {
                  "id": "c",
                  "text": "Design Thinking",
                  "explanation": "Correcto. Parte del problema y de las personas usuarias para innovar."
                },
                {
                  "id": "d",
                  "text": "Benchmarking",
                  "explanation": "El benchmarking compara con la competencia."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q3",
              "question": "¿Qué tipo de necesidad está relacionada con la autoestima y la pertenencia?",
              "options": [
                {
                  "id": "a",
                  "text": "Funcional",
                  "explanation": "Las funcionales son prácticas."
                },
                {
                  "id": "b",
                  "text": "Básica",
                  "explanation": "Las básicas son comer, dormir…"
                },
                {
                  "id": "c",
                  "text": "Latente",
                  "explanation": "Latente quiere decir no expresada, no emocional."
                },
                {
                  "id": "d",
                  "text": "Emocional",
                  "explanation": "Correcto. Las emocionales tienen que ver con la autoestima y la pertenencia."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q4",
              "question": "¿Qué técnica consiste en observar cómo una persona vive una experiencia paso a paso?",
              "options": [
                {
                  "id": "a",
                  "text": "Análisis DAFO",
                  "explanation": "El DAFO analiza la situación estratégica."
                },
                {
                  "id": "b",
                  "text": "Mapa de empatía",
                  "explanation": "El mapa de empatía analiza qué piensa y siente el usuario."
                },
                {
                  "id": "c",
                  "text": "Árbol de problemas",
                  "explanation": "El árbol de problemas busca causas y efectos."
                },
                {
                  "id": "d",
                  "text": "User Journey Map",
                  "explanation": "Correcto. Recorre paso a paso la experiencia del usuario."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q5",
              "question": "¿Qué se recomienda hacer antes de ofrecer soluciones a los usuarios?",
              "options": [
                {
                  "id": "a",
                  "text": "Analizar los costes del proyecto",
                  "explanation": "Los costes vienen después."
                },
                {
                  "id": "b",
                  "text": "Crear una campaña de marketing",
                  "explanation": "La campaña viene después."
                },
                {
                  "id": "c",
                  "text": "Probar prototipos",
                  "explanation": "Los prototipos vienen después."
                },
                {
                  "id": "d",
                  "text": "Realizar entrevistas de problema",
                  "explanation": "Correcto. Entender el problema antes de proponer soluciones."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q6",
              "question": "¿Qué tipo de observación implica participar activamente en la experiencia del usuario?",
              "options": [
                {
                  "id": "a",
                  "text": "Abierta",
                  "explanation": "La observación abierta no exige participar."
                },
                {
                  "id": "b",
                  "text": "Sistemática",
                  "explanation": "La sistemática sigue un guion."
                },
                {
                  "id": "c",
                  "text": "Participante",
                  "explanation": "Correcto. El observador vive la experiencia con el usuario."
                },
                {
                  "id": "d",
                  "text": "No participante",
                  "explanation": "En la no participante solo se mira desde fuera."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q7",
              "question": "¿Cuál es la finalidad principal del análisis temático?",
              "options": [
                {
                  "id": "a",
                  "text": "Diseñar la solución final",
                  "explanation": "La solución viene después."
                },
                {
                  "id": "b",
                  "text": "Identificar patrones y categorías en la información obtenida",
                  "explanation": "Correcto. Agrupa la información en patrones y categorías."
                },
                {
                  "id": "c",
                  "text": "Elaborar el plan de comunicación",
                  "explanation": "No es su finalidad."
                },
                {
                  "id": "d",
                  "text": "Calcular los costes del proyecto",
                  "explanation": "No es su finalidad."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q8",
              "question": "¿Qué cualidad del pensamiento creativo implica generar muchas ideas en poco tiempo?",
              "options": [
                {
                  "id": "a",
                  "text": "Flexibilidad",
                  "explanation": "La flexibilidad es cambiar de enfoque."
                },
                {
                  "id": "b",
                  "text": "Fluidez",
                  "explanation": "Correcto. La fluidez es generar muchas ideas."
                },
                {
                  "id": "c",
                  "text": "Elaboración",
                  "explanation": "La elaboración es desarrollar una idea en detalle."
                },
                {
                  "id": "d",
                  "text": "Originalidad",
                  "explanation": "La originalidad son ideas nuevas o poco comunes."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q9",
              "question": "¿Qué técnica creativa se basa en modificar, combinar o eliminar elementos de una idea?",
              "options": [
                {
                  "id": "a",
                  "text": "Brainstorming",
                  "explanation": "El brainstorming genera ideas sin juzgar."
                },
                {
                  "id": "b",
                  "text": "Mind Mapping",
                  "explanation": "El mapa mental organiza ideas."
                },
                {
                  "id": "c",
                  "text": "Analogías",
                  "explanation": "Las analogías relacionan con otros ámbitos."
                },
                {
                  "id": "d",
                  "text": "SCAMPER",
                  "explanation": "Correcto. Sustituir, Combinar, Adaptar, Modificar, Proponer otros usos, Eliminar y Reordenar."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q10",
              "question": "¿Cuál es la regla básica del brainstorming?",
              "options": [
                {
                  "id": "a",
                  "text": "Priorizar la calidad sobre la cantidad",
                  "explanation": "Al contrario: cantidad antes que calidad."
                },
                {
                  "id": "b",
                  "text": "Elaborar un resumen final",
                  "explanation": "No es su regla básica."
                },
                {
                  "id": "c",
                  "text": "Generar muchas ideas sin juzgar",
                  "explanation": "Correcto. Muchas ideas, sin juzgarlas."
                },
                {
                  "id": "d",
                  "text": "Criticar las ideas poco realistas",
                  "explanation": "No se critica durante la sesión."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q11",
              "question": "¿Qué herramienta permite seleccionar ideas según su impacto y facilidad de aplicación?",
              "options": [
                {
                  "id": "a",
                  "text": "Matriz CAME",
                  "explanation": "CAME actúa sobre el DAFO."
                },
                {
                  "id": "b",
                  "text": "Matriz impacto-esfuerzo",
                  "explanation": "Correcto. Cruza el impacto con el esfuerzo para priorizar ideas."
                },
                {
                  "id": "c",
                  "text": "FODA",
                  "explanation": "FODA es el DAFO."
                },
                {
                  "id": "d",
                  "text": "Método MoSCoW",
                  "explanation": "MoSCoW prioriza requisitos."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q12",
              "question": "¿Qué describe el modelo de negocio?",
              "options": [
                {
                  "id": "a",
                  "text": "Solo los ingresos previstos",
                  "explanation": "Los ingresos son solo una parte."
                },
                {
                  "id": "b",
                  "text": "El diseño del logotipo y la marca",
                  "explanation": "La marca es solo una parte."
                },
                {
                  "id": "c",
                  "text": "El plan de marketing digital",
                  "explanation": "El marketing es solo una parte."
                },
                {
                  "id": "d",
                  "text": "Cómo la organización crea, entrega y captura valor",
                  "explanation": "Correcto. Cómo la organización crea, entrega y captura valor."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q13",
              "question": "¿Qué bloque del Business Model Canvas define el problema que se resuelve?",
              "options": [
                {
                  "id": "a",
                  "text": "Estructura de costes",
                  "explanation": "Los costes no definen el problema."
                },
                {
                  "id": "b",
                  "text": "Recursos clave",
                  "explanation": "Los recursos no definen el problema."
                },
                {
                  "id": "c",
                  "text": "Canales",
                  "explanation": "Los canales hacen llegar la propuesta al cliente."
                },
                {
                  "id": "d",
                  "text": "Propuesta de valor",
                  "explanation": "Correcto. Qué problema resuelves y qué valor aportas al cliente."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q14",
              "question": "¿Qué herramienta evalúa los resultados éticos, sociales y medioambientales de una organización?",
              "options": [
                {
                  "id": "a",
                  "text": "Plan de marketing",
                  "explanation": "El plan de marketing no evalúa el impacto ético."
                },
                {
                  "id": "b",
                  "text": "Balance social",
                  "explanation": "Correcto. Mide los resultados sociales, éticos y medioambientales."
                },
                {
                  "id": "c",
                  "text": "Lean Canvas",
                  "explanation": "Lean Canvas es un modelo de negocio."
                },
                {
                  "id": "d",
                  "text": "Canvas financiero",
                  "explanation": "Es financiero."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q15",
              "question": "¿Qué metodología promueve el ciclo “construir–medir–aprender”?",
              "options": [
                {
                  "id": "a",
                  "text": "Canvas Ético",
                  "explanation": "No es esa metodología."
                },
                {
                  "id": "b",
                  "text": "Scrum",
                  "explanation": "Scrum gestiona proyectos por sprints."
                },
                {
                  "id": "c",
                  "text": "Lean Startup",
                  "explanation": "Correcto. Construir, medir y aprender con un MVP."
                },
                {
                  "id": "d",
                  "text": "Design Thinking",
                  "explanation": "Design Thinking empatiza, define, idea, prototipa y testea."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q16",
              "question": "¿Qué fase del Design Thinking busca comprender al usuario y su contexto?",
              "options": [
                {
                  "id": "a",
                  "text": "Prototipar",
                  "explanation": "Prototipar es crear una versión de prueba."
                },
                {
                  "id": "b",
                  "text": "Idear",
                  "explanation": "Idear es generar soluciones."
                },
                {
                  "id": "c",
                  "text": "Empatizar",
                  "explanation": "Correcto. Empatizar: entender al usuario y su contexto."
                },
                {
                  "id": "d",
                  "text": "Testear",
                  "explanation": "Testear es probar con los usuarios."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q17",
              "question": "¿Qué se entiende por “producto mínimo viable” (MVP)?",
              "options": [
                {
                  "id": "a",
                  "text": "Un producto completamente acabado",
                  "explanation": "No está acabado."
                },
                {
                  "id": "b",
                  "text": "Un prototipo funcional para validar una idea",
                  "explanation": "Correcto. La versión mínima que permite validar la idea con usuarios reales."
                },
                {
                  "id": "c",
                  "text": "El producto más caro posible",
                  "explanation": "No busca ser caro."
                },
                {
                  "id": "d",
                  "text": "Un resumen del modelo de negocio",
                  "explanation": "No es un resumen."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q18",
              "question": "¿Qué indica una validación efectiva del problema-solución?",
              "options": [
                {
                  "id": "a",
                  "text": "Falta de interés por parte de los usuarios",
                  "explanation": "Es señal de que no se ha validado."
                },
                {
                  "id": "b",
                  "text": "Respuestas ambiguas y evasivas",
                  "explanation": "Es señal de que no se ha validado."
                },
                {
                  "id": "c",
                  "text": "Dificultades para aplicar el prototipo",
                  "explanation": "Es señal de que no se ha validado."
                },
                {
                  "id": "d",
                  "text": "Interés real, aportes y disposición a probar la solución",
                  "explanation": "Correcto. Interés real, aportaciones y ganas de probar la solución."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q19",
              "question": "¿Qué objetivo tiene el marketing inicial en un proyecto emprendedor?",
              "options": [
                {
                  "id": "a",
                  "text": "Contratar influencers",
                  "explanation": "No es su objetivo."
                },
                {
                  "id": "b",
                  "text": "Validar la propuesta y observar reacciones del público",
                  "explanation": "Correcto. Validar la propuesta y ver cómo reacciona el público."
                },
                {
                  "id": "c",
                  "text": "Vender grandes volúmenes de producto",
                  "explanation": "Al principio no se busca volumen."
                },
                {
                  "id": "d",
                  "text": "Desarrollar campañas publicitarias complejas",
                  "explanation": "Al principio no se hacen campañas complejas."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT5"
            },
            {
              "id": "ipe2-ut5-q20",
              "question": "¿Qué principio debe guiar toda comunicación en el emprendimiento responsable?",
              "options": [
                {
                  "id": "a",
                  "text": "Competitividad",
                  "explanation": "La competitividad no es el principio ético."
                },
                {
                  "id": "b",
                  "text": "Originalidad extrema",
                  "explanation": "No es el principio que debe guiar."
                },
                {
                  "id": "c",
                  "text": "Impacto emocional",
                  "explanation": "Puede usarse, pero no es lo que guía."
                },
                {
                  "id": "d",
                  "text": "Coherencia ética y respeto a las personas",
                  "explanation": "Correcto. Coherencia ética y respeto a las personas."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT5"
            }
          ]
        },
        {
          "id": "ut6",
          "title": "Unidad 6",
          "questions": [
            {
              "id": "ipe2-ut6-q1",
              "question": "¿Qué herramienta permite analizar previamente los efectos esperados de un proyecto?",
              "options": [
                {
                  "id": "a",
                  "text": "Crowdfunding",
                  "explanation": "El crowdfunding es financiación."
                },
                {
                  "id": "b",
                  "text": "Benchmarking",
                  "explanation": "El benchmarking compara con otros."
                },
                {
                  "id": "c",
                  "text": "Elevator pitch",
                  "explanation": "El elevator pitch es una presentación breve."
                },
                {
                  "id": "d",
                  "text": "Evaluación de impacto ex ante",
                  "explanation": "Correcto. Valora antes de empezar los efectos que tendrá el proyecto."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q2",
              "question": "¿Cuál de los siguientes NO es un principio de la innovación responsable?",
              "options": [
                {
                  "id": "a",
                  "text": "Inclusión",
                  "explanation": "La inclusión sí es un principio."
                },
                {
                  "id": "b",
                  "text": "Rentabilidad máxima",
                  "explanation": "Correcto. Buscar el máximo beneficio no es un principio de la innovación responsable."
                },
                {
                  "id": "c",
                  "text": "Anticipación",
                  "explanation": "La anticipación sí es un principio."
                },
                {
                  "id": "d",
                  "text": "Receptividad",
                  "explanation": "La receptividad sí es un principio."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q3",
              "question": "¿Qué caracteriza principalmente a un proyecto ecosocial?",
              "options": [
                {
                  "id": "a",
                  "text": "Resuelve problemas sociales o ambientales de forma sostenible",
                  "explanation": "Correcto. Resuelve problemas sociales o ambientales de forma sostenible."
                },
                {
                  "id": "b",
                  "text": "Depende siempre de subvenciones públicas",
                  "explanation": "No depende siempre de subvenciones."
                },
                {
                  "id": "c",
                  "text": "Se centra exclusivamente en la tecnología",
                  "explanation": "No es solo tecnología."
                },
                {
                  "id": "d",
                  "text": "Busca únicamente beneficios económicos",
                  "explanation": "No busca solo beneficio económico."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q4",
              "question": "¿Quiénes son los agentes implicados en un proyecto?",
              "options": [
                {
                  "id": "a",
                  "text": "Solo el equipo promotor",
                  "explanation": "No solo el equipo promotor."
                },
                {
                  "id": "b",
                  "text": "Solo los financiadores",
                  "explanation": "No solo los financiadores."
                },
                {
                  "id": "c",
                  "text": "Solo las personas beneficiarias",
                  "explanation": "No solo las personas beneficiarias."
                },
                {
                  "id": "d",
                  "text": "Todas las personas y entidades relacionadas con el proyecto",
                  "explanation": "Correcto. Todas las personas y entidades relacionadas con el proyecto."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q5",
              "question": "¿Qué incluye un plan de acción?",
              "options": [
                {
                  "id": "a",
                  "text": "Actividades, responsables e indicadores",
                  "explanation": "Correcto. Actividades, responsables, plazos e indicadores."
                },
                {
                  "id": "b",
                  "text": "Únicamente el presupuesto",
                  "explanation": "El presupuesto es solo una parte."
                },
                {
                  "id": "c",
                  "text": "Solo los objetivos",
                  "explanation": "Los objetivos son solo una parte."
                },
                {
                  "id": "d",
                  "text": "Solo la visión",
                  "explanation": "La visión es solo una parte."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q6",
              "question": "¿Cuál de los siguientes es un recurso material?",
              "options": [
                {
                  "id": "a",
                  "text": "Red social",
                  "explanation": "Una red social es un recurso digital."
                },
                {
                  "id": "b",
                  "text": "Mentor externo",
                  "explanation": "Un mentor es un recurso humano."
                },
                {
                  "id": "c",
                  "text": "Aula o espacio físico",
                  "explanation": "Correcto. Un espacio físico es un recurso material."
                },
                {
                  "id": "d",
                  "text": "Servidor web",
                  "explanation": "Un servidor web es un recurso tecnológico o digital."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q7",
              "question": "¿Cuál de las siguientes es una característica clave de un proyecto ecosocial?",
              "options": [
                {
                  "id": "a",
                  "text": "Competencia agresiva",
                  "explanation": "La competencia agresiva no es ecosocial."
                },
                {
                  "id": "b",
                  "text": "Participación comunitaria",
                  "explanation": "Correcto. La comunidad participa en el proyecto."
                },
                {
                  "id": "c",
                  "text": "Reducción de costes laborales",
                  "explanation": "Reducir costes laborales no es ecosocial."
                },
                {
                  "id": "d",
                  "text": "Liderazgo autoritario",
                  "explanation": "El liderazgo autoritario no es ecosocial."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q8",
              "question": "¿Qué debe garantizar un proyecto de impacto tecnológico?",
              "options": [
                {
                  "id": "a",
                  "text": "Exclusividad comercial",
                  "explanation": "La exclusividad excluye."
                },
                {
                  "id": "b",
                  "text": "Beneficio económico inmediato",
                  "explanation": "El beneficio inmediato no es lo prioritario."
                },
                {
                  "id": "c",
                  "text": "Automatización completa",
                  "explanation": "Automatizarlo todo no garantiza el impacto."
                },
                {
                  "id": "d",
                  "text": "Inclusividad digital",
                  "explanation": "Correcto. Que nadie quede excluido por la brecha digital."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q9",
              "question": "¿Para qué sirve el estudio de la competencia?",
              "options": [
                {
                  "id": "a",
                  "text": "Evitar hacer publicidad",
                  "explanation": "No tiene relación."
                },
                {
                  "id": "b",
                  "text": "Sustituir el estudio de mercado",
                  "explanation": "Lo complementa, no lo sustituye."
                },
                {
                  "id": "c",
                  "text": "Copiar proyectos existentes",
                  "explanation": "No es para copiar."
                },
                {
                  "id": "d",
                  "text": "Detectar ventajas competitivas y oportunidades",
                  "explanation": "Correcto. Detectar ventajas competitivas y oportunidades."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q10",
              "question": "¿Qué significa la letra \"M\" de los objetivos SMART?",
              "options": [
                {
                  "id": "a",
                  "text": "Moderados",
                  "explanation": "La M no es esa."
                },
                {
                  "id": "b",
                  "text": "Mensuales",
                  "explanation": "La M no es esa."
                },
                {
                  "id": "c",
                  "text": "Medibles",
                  "explanation": "Correcto. Específicos, Medibles, Alcanzables, Relevantes y con Tiempo definido."
                },
                {
                  "id": "d",
                  "text": "Motivadores",
                  "explanation": "La M no es esa."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q11",
              "question": "¿Qué representa el punto de equilibrio o break-even?",
              "options": [
                {
                  "id": "a",
                  "text": "El gasto máximo permitido",
                  "explanation": "No es un gasto máximo."
                },
                {
                  "id": "b",
                  "text": "El presupuesto anual",
                  "explanation": "No es el presupuesto."
                },
                {
                  "id": "c",
                  "text": "El momento en que ingresos y costes se igualan",
                  "explanation": "Correcto. El punto en que los ingresos igualan a los costes: ni pérdidas ni beneficios."
                },
                {
                  "id": "d",
                  "text": "La cantidad de clientes potenciales",
                  "explanation": "No es el número de clientes."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q12",
              "question": "¿Qué describe la visión de un proyecto?",
              "options": [
                {
                  "id": "a",
                  "text": "Los ingresos previstos",
                  "explanation": "Son datos económicos."
                },
                {
                  "id": "b",
                  "text": "La transformación futura deseada",
                  "explanation": "Correcto. La transformación que quieres lograr a futuro."
                },
                {
                  "id": "c",
                  "text": "Los recursos disponibles",
                  "explanation": "Los recursos son otro apartado."
                },
                {
                  "id": "d",
                  "text": "El mercado objetivo",
                  "explanation": "El mercado es otro apartado."
                }
              ],
              "correctOptionId": "b",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q13",
              "question": "¿Qué define la misión de un proyecto?",
              "options": [
                {
                  "id": "a",
                  "text": "El presupuesto inicial",
                  "explanation": "No es el presupuesto."
                },
                {
                  "id": "b",
                  "text": "Las tareas semanales",
                  "explanation": "No son las tareas."
                },
                {
                  "id": "c",
                  "text": "La competencia existente",
                  "explanation": "No es la competencia."
                },
                {
                  "id": "d",
                  "text": "Su propósito esencial",
                  "explanation": "Correcto. La razón de ser del proyecto: qué hace y para quién."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q14",
              "question": "¿Qué criterio de innovación responsable analiza si el proyecto genera nuevas desigualdades?",
              "options": [
                {
                  "id": "a",
                  "text": "Inclusividad",
                  "explanation": "Correcto. Analiza si el proyecto crea nuevas desigualdades o deja a alguien fuera."
                },
                {
                  "id": "b",
                  "text": "Transparencia",
                  "explanation": "La transparencia se refiere a comunicar con claridad."
                },
                {
                  "id": "c",
                  "text": "Relevancia del problema",
                  "explanation": "Este criterio mira si el problema es importante."
                },
                {
                  "id": "d",
                  "text": "Participación activa",
                  "explanation": "Este criterio mira si se implica a los agentes."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q15",
              "question": "¿Cuál es un ejemplo de indicador de impacto ambiental?",
              "options": [
                {
                  "id": "a",
                  "text": "Número de personas beneficiarias",
                  "explanation": "Es un indicador social."
                },
                {
                  "id": "b",
                  "text": "Nivel de satisfacción del equipo",
                  "explanation": "Es un indicador interno."
                },
                {
                  "id": "c",
                  "text": "Kilogramos de residuos evitados",
                  "explanation": "Correcto. Un indicador ambiental medible."
                },
                {
                  "id": "d",
                  "text": "Número de reuniones realizadas",
                  "explanation": "Es un indicador de actividad."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q16",
              "question": "¿Qué estudia principalmente el análisis de mercado?",
              "options": [
                {
                  "id": "a",
                  "text": "Los recursos humanos",
                  "explanation": "Los recursos humanos son otro análisis."
                },
                {
                  "id": "b",
                  "text": "El diseño gráfico",
                  "explanation": "El diseño gráfico no es análisis de mercado."
                },
                {
                  "id": "c",
                  "text": "La estructura organizativa",
                  "explanation": "La estructura organizativa es interna."
                },
                {
                  "id": "d",
                  "text": "El entorno y las personas usuarias potenciales",
                  "explanation": "Correcto. El entorno y las personas usuarias potenciales."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q17",
              "question": "¿Cuál es una fuente de financiación colectiva?",
              "options": [
                {
                  "id": "a",
                  "text": "Verkami",
                  "explanation": "Correcto. Plataforma española de crowdfunding (financiación colectiva)."
                },
                {
                  "id": "b",
                  "text": "Benchmarking",
                  "explanation": "El benchmarking es comparar con otros."
                },
                {
                  "id": "c",
                  "text": "Software libre",
                  "explanation": "El software libre no es financiación."
                },
                {
                  "id": "d",
                  "text": "Fiare",
                  "explanation": "Fiare es banca ética: da préstamos, no es financiación colectiva."
                }
              ],
              "correctOptionId": "a",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q18",
              "question": "¿Cuál es un ejemplo de objetivo SMART?",
              "options": [
                {
                  "id": "a",
                  "text": "Ser el mejor proyecto",
                  "explanation": "No es medible ni concreto."
                },
                {
                  "id": "b",
                  "text": "Conseguir mucho impacto",
                  "explanation": "No es medible."
                },
                {
                  "id": "c",
                  "text": "Formar a 60 jóvenes en un año",
                  "explanation": "Correcto. Concreto, medible, alcanzable y con plazo."
                },
                {
                  "id": "d",
                  "text": "Mejorar el mundo",
                  "explanation": "No es medible."
                }
              ],
              "correctOptionId": "c",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q19",
              "question": "¿Cuál es el objetivo principal de un pitch?",
              "options": [
                {
                  "id": "a",
                  "text": "Presentar informes técnicos detallados",
                  "explanation": "Los informes técnicos no son un pitch."
                },
                {
                  "id": "b",
                  "text": "Sustituir el plan de acción",
                  "explanation": "No sustituye el plan de acción."
                },
                {
                  "id": "c",
                  "text": "Evaluar la competencia",
                  "explanation": "No es para evaluar la competencia."
                },
                {
                  "id": "d",
                  "text": "Captar la atención de personas clave",
                  "explanation": "Correcto. Captar en poco tiempo la atención de personas clave."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            },
            {
              "id": "ipe2-ut6-q20",
              "question": "¿Cuál es una recomendación para una presentación visual eficaz?",
              "options": [
                {
                  "id": "a",
                  "text": "Incluir mucho texto por diapositiva",
                  "explanation": "Mucho texto distrae."
                },
                {
                  "id": "b",
                  "text": "Leer todo el contenido",
                  "explanation": "Leerlo todo aburre."
                },
                {
                  "id": "c",
                  "text": "Utilizar efectos complejos",
                  "explanation": "Los efectos complejos distraen."
                },
                {
                  "id": "d",
                  "text": "Mantener coherencia visual",
                  "explanation": "Correcto. Mantener la coherencia visual: mismos colores, fuentes y estilo."
                }
              ],
              "correctOptionId": "d",
              "source": "Autoevaluación IPE II UT6"
            }
          ]
        }
      ]
    }
  ]
};
