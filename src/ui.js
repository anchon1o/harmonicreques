{
// ===== Textos =====
const TX={
gl:{nq1:"Que tipo de nota é a marcada?",nq2:"Toca o acorde coa nota estraña e di de que tipo é",nct:{"paso": "Nota de paso", "floreo": "Floreo", "anticipacion": "Anticipación", "retardo": "Retardo", "apoiatura": "Apoiatura"},vq:"Toca un acorde, escolle C ou T e move a nota con ▲▼",verr:{"notaAllea": "Nota que non é do acorde", "incompleto": "Acorde incompleto", "vacio": "Faltan notas", "septimaDup": "Sétima dobrada"},retry:'Corrixir',perfect:"Sen erros!",mq1:"A que tonalidade modula?",mq2:"Toca o acorde pivote e escolle a nova tonalidade",piv:'Pivote',cq2:"Marca o acorde ou os dous acordes do erro e o tipo",cq3:"Marca acordes, tipo e voces do erro",chk:'Comprobar',pt:['tipo','lugar','voces'],tm:'Tempo',btm:'Mellor tempo',pen:'de penalización',rec:'Novo récord!',cm:['Acorde','Carreira','Oído','Dictado'],tz:{"th": "Teoría", "ths": "Os calcetíns explícanche a harmonía", "role4": "Sétima", "func": ["Tónica", "Subdominante", "Dominante"], "role": ["Fundamental", "Terceira", "Quinta"], "nx": "Seguinte", "end": "Rematar", "L": [["O acorde tríada", [[0, "Eu son a fundamental: a nota que lle dá nome ao acorde. Se eu son Do, o acorde é de Do."], [1, "Eu son a terceira, unha terceira por riba da fundamental. Eu decido se o acorde é maior ou menor."], [2, "E eu son a quinta. Apilados por terceiras, os tres formamos un acorde tríada."], [-1, "Se o baixo canta a fundamental, o acorde está en estado fundamental. Se canta a terceira, en primeira inversión; se canta a quinta, en segunda inversión."]]], ["Catro voces, tres notas", [[0, "Nun coral cantan catro voces: soprano, contralto, tenor e baixo. Pero un acorde tríada só ten tres notas…"], [1, "…así que unha de nós ten que dobrarse. En estado fundamental, o máis habitual é dobrar a fundamental."], [2, "O que nunca se dobra é a sensible: ten tanta présa por subir á tónica que, se vai dobrada, acaban as dúas en oitavas paralelas."], [-1, "E coidado coas distancias: entre soprano e contralto, e entre contralto e tenor, nunca máis dunha oitava."]]], ["Como se moven as voces", [[0, "Ao pasar dun acorde a outro, cada voz busca o camiño máis curto. Se hai unha nota común, o mellor é deixala quieta."], [1, "Se dúas voces están a distancia de quinta ou de oitava e van xuntas a outra quinta ou oitava, son quintas ou oitavas paralelas. Prohibidas!"], [2, "Tampouco valen por movemento contrario. E entre as voces extremas, ollo con chegar a unha quinta ou oitava por movemento directo cun salto na soprano."], [-1, "O movemento contrario e o oblicuo son os mellores amigos das voces."]]], ["As funcións tonais", [[0, "Eu son a tónica (I): o repouso, a casa. O VI pode facer o meu papel."], [1, "Eu son a subdominante (IV e II): afástome da casa e preparo o camiño cara á dominante."], [2, "Eu son a dominante (V e VII): toda a tensión que quere volver á tónica."], [-1, "Unha frase típica percorre T → S → D → T. Escoita: I – IV – V – I."]]], ["As cadencias", [[0, "A cadencia auténtica vai da dominante á tónica (V–I). É o punto final máis rotundo."], [1, "A plagal vai da subdominante á tónica (IV–I). Soa a «amén»."], [2, "A rota engana o oído: despois do V agardamos o I… e chega o VI."], [-1, "E a semicadencia remata na dominante: a frase queda en suspenso, coma unha pregunta."]]], ["A sétima de dominante", [[0, "Se enriba da quinta poñemos outra terceira, o acorde ten catro sons distintos. No V, iso dá o acorde de sétima de dominante (V7)."], [3, "Eu son a sétima. Son disonante, así que teño que resolver baixando por grao."], [1, "E eu, a terceira do V, son a sensible: subo á tónica. Por iso o I adoita quedar sen quinta."], [-1, "Tamén nos podemos inverter: V6/5, V4/3 e V2, segundo quen cante no baixo."]]], ["As dominantes secundarias", [[0, "Calquera acorde maior ou menor pode ter a súa propia dominante. A máis habitual é a dominante da dominante: o V do V (V/V)."], [1, "A miña terceira é unha nota alterada (en Do M, o Fa♯): fago de sensible da tónica momentánea, así que subo a ela."], [3, "Tamén hai V/IV, V/II, V/VI… e con sétima, coma este V7/IV. A sétima baixa e a sensible sobe, igual que no V7 de sempre."], [-1, "Truco para atopalas: busca notas alleas á armadura. Moitas veces son sensibles doutras tónicas."]]], ["A modulación", [[0, "Modular é cambiar de tonalidade: a música atopa unha nova casa e queda nela un tempo. Aquí imos de Do M a Sol M."], [1, "Para que non soe brusco úsase un acorde pivote, que pertence ás dúas tonalidades: este la menor é VI en Do M e II en Sol M."], [2, "Despois do pivote chega a dominante da nova tonalidade (o V7 de Sol M, co Fa♯), e a cadencia confirma a nova casa."], [-1, "As modulacións máis habituais son aos tons veciños: a dominante, a subdominante e os relativos. De Do M a Fa M, o I de Do convértese no V de Fa."]]]]},set:'Axustes',done:'Feito',de:'do',s:{cif:'Cifrado dos acordes',caso:'Grados',sec:'Dominantes secundarias',cad:'6/4 cadencial',fb:'Baixo cifrado'},o:{int:'Internacional',trad:'Tradicional',ame:'Americano',mai:'Maiúsculas',cal:'Segundo a calidade',barra:'Con barra',de:'Con «do»',I:'Como I',V:'Como V',alt:'Alteracións',mais:'Tradicional (+)'},sub:'Minixogos de harmonía',lv:'Nivel',play:'Xogar',best:'Mellor',next:'Seguinte',again:'Repetir',up:'Subir de nivel',menu:'Menú',hits:'acertos',pts:'puntos',key:'Tonalidade',
 g:{cifra:['Cifra!','Que acorde é? Escolle o cifrado.'],baixo:['Baixo cifrado','Le o baixo e o cifrado: que notas soan?'],cad:['Que cadencia é?','Mira, escoita e clasifica a cadencia.'],caza:['Cazaquintas','Atopa o erro: toca o acorde e di que é.'],mod:["Onde modula?", "Atopa o acorde pivote e a nova tonalidade."],nct:["Notas estrañas", "Atopa e clasifica as notas que non son do acorde."],voz:["Completa as voces", "Escribe a contralto e o tenor sobre un baixo cifrado."]},
 q:{cifra:'Que acorde é?',baixo:'Que notas soan?',cad:'Que cadencia é?',caza:'Toca o acorde do erro e escolle o tipo'},
 ok:'Ben!',no:'Non…',was:'Era',time:'Tempo esgotado',
 err:{superposicion:'Superposición de voces',saltoAumentado:'Salto aumentado',falsaRelacion:'Falsa relación',quintas:'Quintas paralelas',oitavas:'Oitavas paralelas',directas:'5ª/8ª directa',contrario:'5ª/8ª por mov. contrario',cruce:'Cruzamento de voces',separacion:'Separación excesiva',sensibleDup:'Sensible dobrada',sensibleNoResolta:'Sensible sen resolver',setimaNoResolta:'Sétima sen resolver'},
 voz:['Baixo','Tenor','Contralto','Soprano'],between:'entre',ch:'acorde',chs:'acordes',
 cad:{autentica:'Auténtica',perfecta:'Auténtica perfecta',imperfecta:'Auténtica imperfecta',plagal:'Plagal',rota:'Rota',semi:'Semicadencia'},
 mode:['Ver','Oír','Ambos'],listen:'Escoitar',streak:'racha',
 lvd:['','Do M · I, IV e V en estado fundamental','Ata 1 alteración · engádense II e VI','Ata 2 alteracións · primeira inversión','Tonalidades menores · VII6','Ata 3 alteracións · V7 e 6/4 cadencial','Inversións do V7','Ata 4 alteracións · III, II7 e VI6','Dominantes secundarias','Ata 5 alteracións · VII7 e máis secundarias','Todas as tonalidades · menos tempo']},
es:{nq1:"¿Qué tipo de nota es la marcada?",nq2:"Toca el acorde con la nota extraña y di de qué tipo es",nct:{"paso": "Nota de paso", "floreo": "Floreo", "anticipacion": "Anticipación", "retardo": "Retardo", "apoiatura": "Apoyatura"},vq:"Toca un acorde, elige C o T y mueve la nota con ▲▼",verr:{"notaAllea": "Nota que no es del acorde", "incompleto": "Acorde incompleto", "vacio": "Faltan notas", "septimaDup": "Séptima duplicada"},retry:'Corregir',perfect:"¡Sin errores!",mq1:"¿A qué tonalidad modula?",mq2:"Toca el acorde pivote y elige la nueva tonalidad",piv:'Pivote',cq2:"Marca el acorde o los dos acordes del error y el tipo",cq3:"Marca acordes, tipo y voces del error",chk:'Comprobar',pt:['tipo','lugar','voces'],tm:'Tiempo',btm:'Mejor tiempo',pen:'de penalización',rec:'¡Nuevo récord!',cm:['Acorde','Carrera','Oído','Dictado'],tz:{"th": "Teoría", "ths": "Los calcetines te explican la armonía", "role4": "Séptima", "func": ["Tónica", "Subdominante", "Dominante"], "role": ["Fundamental", "Tercera", "Quinta"], "nx": "Siguiente", "end": "Terminar", "L": [["El acorde tríada", [[0, "Yo soy la fundamental: la nota que da nombre al acorde. Si yo soy Do, el acorde es de Do."], [1, "Yo soy la tercera, una tercera por encima de la fundamental. Yo decido si el acorde es mayor o menor."], [2, "Y yo soy la quinta. Apilados por terceras, los tres formamos un acorde tríada."], [-1, "Si el bajo canta la fundamental, el acorde está en estado fundamental. Si canta la tercera, en primera inversión; si canta la quinta, en segunda inversión."]]], ["Cuatro voces, tres notas", [[0, "En un coral cantan cuatro voces: soprano, contralto, tenor y bajo. Pero un acorde tríada solo tiene tres notas…"], [1, "…así que una de nosotras tiene que duplicarse. En estado fundamental, lo más habitual es duplicar la fundamental."], [2, "Lo que nunca se duplica es la sensible: tiene tanta prisa por subir a la tónica que, si va duplicada, acaban las dos en octavas paralelas."], [-1, "Y cuidado con las distancias: entre soprano y contralto, y entre contralto y tenor, nunca más de una octava."]]], ["Cómo se mueven las voces", [[0, "Al pasar de un acorde a otro, cada voz busca el camino más corto. Si hay una nota común, lo mejor es dejarla quieta."], [1, "Si dos voces están a distancia de quinta u octava y van juntas a otra quinta u octava, son quintas u octavas paralelas. ¡Prohibidas!"], [2, "Tampoco valen por movimiento contrario. Y entre las voces extremas, ojo con llegar a una quinta u octava por movimiento directo con salto en la soprano."], [-1, "El movimiento contrario y el oblicuo son los mejores amigos de las voces."]]], ["Las funciones tonales", [[0, "Yo soy la tónica (I): el reposo, la casa. El VI puede hacer mi papel."], [1, "Yo soy la subdominante (IV y II): me alejo de casa y preparo el camino hacia la dominante."], [2, "Yo soy la dominante (V y VII): toda la tensión que quiere volver a la tónica."], [-1, "Una frase típica recorre T → S → D → T. Escucha: I – IV – V – I."]]], ["Las cadencias", [[0, "La cadencia auténtica va de la dominante a la tónica (V–I). Es el punto final más rotundo."], [1, "La plagal va de la subdominante a la tónica (IV–I). Suena a «amén»."], [2, "La rota engaña al oído: después del V esperamos el I… y llega el VI."], [-1, "Y la semicadencia termina en la dominante: la frase queda en suspenso, como una pregunta."]]], ["La séptima de dominante", [[0, "Si encima de la quinta ponemos otra tercera, el acorde tiene cuatro sonidos distintos. En el V, eso da el acorde de séptima de dominante (V7)."], [3, "Yo soy la séptima. Soy disonante, así que tengo que resolver bajando por grado."], [1, "Y yo, la tercera del V, soy la sensible: subo a la tónica. Por eso el I suele quedarse sin quinta."], [-1, "También podemos invertirnos: V6/5, V4/3 y V2, según quién cante en el bajo."]]], ["Las dominantes secundarias", [[0, "Cualquier acorde mayor o menor puede tener su propia dominante. La más habitual es la dominante de la dominante: el V del V (V/V)."], [1, "Mi tercera es una nota alterada (en Do M, el Fa♯): hago de sensible de la tónica momentánea, así que subo a ella."], [3, "También hay V/IV, V/II, V/VI… y con séptima, como este V7/IV. La séptima baja y la sensible sube, igual que en el V7 de siempre."], [-1, "Truco para encontrarlas: busca notas ajenas a la armadura. Muchas veces son sensibles de otras tónicas."]]], ["La modulación", [[0, "Modular es cambiar de tonalidad: la música encuentra una nueva casa y se queda en ella un tiempo. Aquí vamos de Do M a Sol M."], [1, "Para que no suene brusco se usa un acorde pivote, que pertenece a las dos tonalidades: este la menor es VI en Do M y II en Sol M."], [2, "Después del pivote llega la dominante de la nueva tonalidad (el V7 de Sol M, con el Fa♯), y la cadencia confirma la nueva casa."], [-1, "Las modulaciones más habituales son a los tonos vecinos: la dominante, la subdominante y los relativos. De Do M a Fa M, el I de Do se convierte en el V de Fa."]]]]},set:'Ajustes',done:'Hecho',de:'del',s:{cif:'Cifrado de los acordes',caso:'Grados',sec:'Dominantes secundarias',cad:'6/4 cadencial',fb:'Bajo cifrado'},o:{int:'Internacional',trad:'Tradicional',ame:'Americano',mai:'Mayúsculas',cal:'Según la calidad',barra:'Con barra',de:'Con «del»',I:'Como I',V:'Como V',alt:'Alteraciones',mais:'Tradicional (+)'},sub:'Minijuegos de armonía',lv:'Nivel',play:'Jugar',best:'Récord',next:'Siguiente',again:'Repetir',up:'Subir de nivel',menu:'Menú',hits:'aciertos',pts:'puntos',key:'Tonalidad',
 g:{cifra:['¡Cifra!','¿Qué acorde es? Elige el cifrado.'],baixo:['Bajo cifrado','Lee el bajo y el cifrado: ¿qué notas suenan?'],cad:['¿Qué cadencia es?','Mira, escucha y clasifica la cadencia.'],caza:['Cazaquintas','Encuentra el error: toca el acorde y di qué es.'],mod:["¿Dónde modula?", "Encuentra el acorde pivote y la nueva tonalidad."],nct:["Notas extrañas", "Encuentra y clasifica las notas que no son del acorde."],voz:["Completa las voces", "Escribe la contralto y el tenor sobre un bajo cifrado."]},
 q:{cifra:'¿Qué acorde es?',baixo:'¿Qué notas suenan?',cad:'¿Qué cadencia es?',caza:'Toca el acorde del error y elige el tipo'},
 ok:'¡Bien!',no:'No…',was:'Era',time:'Tiempo agotado',
 err:{superposicion:'Superposición de voces',saltoAumentado:'Salto aumentado',falsaRelacion:'Falsa relación',quintas:'Quintas paralelas',oitavas:'Octavas paralelas',directas:'5ª/8ª directa',contrario:'5ª/8ª por mov. contrario',cruce:'Cruzamiento de voces',separacion:'Separación excesiva',sensibleDup:'Sensible duplicada',sensibleNoResolta:'Sensible sin resolver',setimaNoResolta:'Séptima sin resolver'},
 voz:['Bajo','Tenor','Contralto','Soprano'],between:'entre',ch:'acorde',chs:'acordes',
 cad:{autentica:'Auténtica',perfecta:'Auténtica perfecta',imperfecta:'Auténtica imperfecta',plagal:'Plagal',rota:'Rota',semi:'Semicadencia'},
 mode:['Ver','Oír','Ambos'],listen:'Escuchar',streak:'racha',
 lvd:['','Do M · I, IV y V en estado fundamental','Hasta 1 alteración · se añaden II y VI','Hasta 2 alteraciones · primera inversión','Tonalidades menores · VII6','Hasta 3 alteraciones · V7 y 6/4 cadencial','Inversiones del V7','Hasta 4 alteraciones · III, II7 y VI6','Dominantes secundarias','Hasta 5 alteraciones · VII7 y más secundarias','Todas las tonalidades · menos tiempo']},
ca:{nq1:"Quin tipus de nota és la marcada?",nq2:"Toca l'acord amb la nota estranya i digues de quin tipus és",nct:{"paso": "Nota de pas", "floreo": "Floreig", "anticipacion": "Anticipació", "retardo": "Retard", "apoiatura": "Apoiatura"},vq:"Toca un acord, tria C o T i mou la nota amb ▲▼",verr:{"notaAllea": "Nota que no és de l'acord", "incompleto": "Acord incomplet", "vacio": "Falten notes", "septimaDup": "Setena doblada"},retry:'Corregir',perfect:"Sense errors!",mq1:"A quina tonalitat modula?",mq2:"Toca l'acord pivot i tria la nova tonalitat",piv:'Pivot',cq2:"Marca l'acord o els dos acords de l'error i el tipus",cq3:"Marca acords, tipus i veus de l'error",chk:'Comprova',pt:['tipus','lloc','veus'],tm:'Temps',btm:'Millor temps',pen:'de penalització',rec:'Nou rècord!',cm:['Acord','Cursa','Oïda','Dictat'],tz:{"th": "Teoria", "ths": "Els mitjons t'expliquen l'harmonia", "role4": "Setena", "func": ["Tònica", "Subdominant", "Dominant"], "role": ["Fonamental", "Tercera", "Quinta"], "nx": "Següent", "end": "Acabar", "L": [["L'acord tríada", [[0, "Jo sóc la fonamental: la nota que dona nom a l'acord. Si jo sóc Do, l'acord és de Do."], [1, "Jo sóc la tercera, una tercera per sobre de la fonamental. Jo decideixo si l'acord és major o menor."], [2, "I jo sóc la quinta. Apilats per terceres, tots tres formem un acord tríada."], [-1, "Si el baix canta la fonamental, l'acord està en estat fonamental. Si canta la tercera, en primera inversió; si canta la quinta, en segona inversió."]]], ["Quatre veus, tres notes", [[0, "En un coral canten quatre veus: soprano, contralt, tenor i baix. Però un acord tríada només té tres notes…"], [1, "…així que una de nosaltres s'ha de doblar. En estat fonamental, el més habitual és doblar la fonamental."], [2, "El que no es dobla mai és la sensible: té tanta pressa per pujar a la tònica que, si va doblada, acaben totes dues en octaves paral·leles."], [-1, "I compte amb les distàncies: entre soprano i contralt, i entre contralt i tenor, mai més d’una octava."]]], ["Com es mouen les veus", [[0, "En passar d'un acord a un altre, cada veu busca el camí més curt. Si hi ha una nota comuna, el millor és deixar-la quieta."], [1, "Si dues veus són a distància de quinta o d'octava i van juntes a una altra quinta o octava, són quintes o octaves paral·leles. Prohibides!"], [2, "Tampoc no valen per moviment contrari. I entre les veus extremes, compte amb arribar a una quinta o octava per moviment directe amb salt a la soprano."], [-1, "El moviment contrari i l'oblic són els millors amics de les veus."]]], ["Les funcions tonals", [[0, "Jo sóc la tònica (I): el repòs, la casa. El VI pot fer el meu paper."], [1, "Jo sóc la subdominant (IV i II): m'allunyo de casa i preparo el camí cap a la dominant."], [2, "Jo sóc la dominant (V i VII): tota la tensió que vol tornar a la tònica."], [-1, "Una frase típica fa T → S → D → T. Escolta: I – IV – V – I."]]], ["Les cadències", [[0, "La cadència autèntica va de la dominant a la tònica (V–I). És el punt final més rotund."], [1, "La plagal va de la subdominant a la tònica (IV–I). Sona a «amén»."], [2, "La trencada enganya l'oïda: després del V esperem el I… i arriba el VI."], [-1, "I la semicadència acaba en la dominant: la frase queda en suspens, com una pregunta."]]], ["La setena de dominant", [[0, "Si a sobre de la quinta hi posem una altra tercera, l'acord té quatre sons diferents. En el V, això dona l'acord de setena de dominant (V7)."], [3, "Jo sóc la setena. Sóc dissonant, així que he de resoldre baixant per grau."], [1, "I jo, la tercera del V, sóc la sensible: pujo a la tònica. Per això el I sovint es queda sense quinta."], [-1, "També ens podem invertir: V6/5, V4/3 i V2, segons qui canti al baix."]]], ["Les dominants secundàries", [[0, "Qualsevol acord major o menor pot tenir la seva pròpia dominant. La més habitual és la dominant de la dominant: el V del V (V/V)."], [1, "La meva tercera és una nota alterada (en Do M, el Fa♯): faig de sensible de la tònica momentània, així que hi pujo."], [3, "També hi ha V/IV, V/II, V/VI… i amb setena, com aquest V7/IV. La setena baixa i la sensible puja, igual que en el V7 de sempre."], [-1, "Truc per trobar-les: busca notes alienes a l'armadura. Sovint són sensibles d'altres tòniques."]]], ["La modulació", [[0, "Modular és canviar de tonalitat: la música troba una nova casa i s'hi queda una estona. Aquí anem de Do M a Sol M."], [1, "Perquè no soni brusc es fa servir un acord pivot, que pertany a les dues tonalitats: aquest la menor és VI en Do M i II en Sol M."], [2, "Després del pivot arriba la dominant de la nova tonalitat (el V7 de Sol M, amb el Fa♯), i la cadència confirma la nova casa."], [-1, "Les modulacions més habituals són als tons veïns: la dominant, la subdominant i els relatius. De Do M a Fa M, el I de Do es converteix en el V de Fa."]]]]},set:'Configuració',done:'Fet',de:'del',s:{cif:'Xifrat dels acords',caso:'Graus',sec:'Dominants secundàries',cad:'6/4 cadencial',fb:'Baix xifrat'},o:{int:'Internacional',trad:'Tradicional',ame:'Americà',mai:'Majúscules',cal:'Segons la qualitat',barra:'Amb barra',de:'Amb «del»',I:'Com a I',V:'Com a V',alt:'Alteracions',mais:'Tradicional (+)'},sub:"Minijocs d'harmonia",lv:'Nivell',play:'Jugar',best:'Rècord',next:'Següent',again:'Repetir',up:'Pujar de nivell',menu:'Menú',hits:'encerts',pts:'punts',key:'Tonalitat',
 g:{cifra:['Xifra!','Quin acord és? Tria el xifrat.'],baixo:['Baix xifrat','Llegeix el baix i el xifrat: quines notes sonen?'],cad:['Quina cadència és?','Mira, escolta i classifica la cadència.'],caza:['Caçaquintes',"Troba l'error: toca l'acord i digues què és."],mod:["On modula?", "Troba l'acord pivot i la nova tonalitat."],nct:["Notes estranyes", "Troba i classifica les notes que no són de l'acord."],voz:["Completa les veus", "Escriu la contralt i el tenor sobre un baix xifrat."]},
 q:{cifra:'Quin acord és?',baixo:'Quines notes sonen?',cad:'Quina cadència és?',caza:"Toca l'acord de l'error i tria el tipus"},
 ok:'Molt bé!',no:'No…',was:'Era',time:'Temps esgotat',
 err:{superposicion:'Superposició de veus',saltoAumentado:'Salt augmentat',falsaRelacion:'Falsa relació',quintas:'Quintes paral·leles',oitavas:'Octaves paral·leles',directas:'5a/8a directa',contrario:'5a/8a per mov. contrari',cruce:'Encreuament de veus',separacion:'Separació excessiva',sensibleDup:'Sensible doblada',sensibleNoResolta:'Sensible sense resoldre',setimaNoResolta:'Setena sense resoldre'},
 voz:['Baix','Tenor','Contralt','Soprano'],between:'entre',ch:'acord',chs:'acords',
 cad:{autentica:'Autèntica',perfecta:'Autèntica perfecta',imperfecta:'Autèntica imperfecta',plagal:'Plagal',rota:'Trencada',semi:'Semicadència'},
 mode:['Veure','Sentir','Tots dos'],listen:'Escoltar',streak:'ratxa',
 lvd:['','Do M · I, IV i V en estat fonamental','Fins a 1 alteració · s\'hi afegeixen II i VI','Fins a 2 alteracions · primera inversió','Tonalitats menors · VII6','Fins a 3 alteracions · V7 i 6/4 cadencial','Inversions del V7','Fins a 4 alteracions · III, II7 i VI6','Dominants secundàries','Fins a 5 alteracions · VII7 i més secundàries','Totes les tonalitats · menys temps']},
eu:{nq1:"Zer nota mota da markatua?",nq2:"Ukitu nota arrotza duen akordea eta esan zer motatakoa den",nct:{"paso": "Pasabide-nota", "floreo": "Floreoa", "anticipacion": "Aurrerapena", "retardo": "Atzerapena", "apoiatura": "Apoiatura"},vq:"Ukitu akorde bat, aukeratu A edo T eta mugitu nota ▲▼ botoiekin",verr:{"notaAllea": "Akordekoa ez den nota", "incompleto": "Akorde osatugabea", "vacio": "Notak falta dira", "septimaDup": "Zazpigarrena bikoiztuta"},retry:'Zuzendu',perfect:"Akatsik gabe!",mq1:"Zein tonalitatera modulatzen du?",mq2:"Ukitu akorde pibota eta aukeratu tonalitate berria",piv:'Pibota',cq2:"Markatu akatsaren akordea edo bi akordeak eta mota",cq3:"Markatu akatsaren akordeak, mota eta ahotsak",chk:'Egiaztatu',pt:['mota','tokia','ahotsak'],tm:'Denbora',btm:'Denbora onena',pen:'zigor',rec:'Errekor berria!',cm:['Akordea','Lasterketa','Belarria','Diktaketa'],tz:{"th": "Teoria", "ths": "Galtzerdiek harmonia azaltzen dizute", "role4": "Zazpigarrena", "func": ["Tonika", "Subdominantea", "Dominantea"], "role": ["Oinarria", "Hirugarrena", "Bostgarrena"], "nx": "Hurrengoa", "end": "Amaitu", "L": [["Hirukote akordea", [[0, "Ni oinarria naiz: akordeari izena ematen dion nota. Ni Do banaiz, akordea Do-rena da."], [1, "Ni hirugarrena naiz, oinarriaren gainetik hirugarren bat. Nik erabakitzen dut akordea maiorra ala minorra den."], [2, "Eta ni bostgarrena naiz. Hirugarrenka pilatuta, hirurok hirukote akorde bat osatzen dugu."], [-1, "Baxuak oinarria abesten badu, akordea oinarrizko egoeran dago. Hirugarrena abesten badu, lehen alderanzketan; bostgarrena abesten badu, bigarren alderanzketan."]]], ["Lau ahots, hiru nota", [[0, "Koral batean lau ahotsek abesten dute: sopranoak, altuak, tenorrak eta baxuak. Baina hirukote akorde batek hiru nota baino ez ditu…"], [1, "…beraz, gutako batek bikoiztu behar du. Oinarrizko egoeran, ohikoena oinarria bikoiztea da."], [2, "Inoiz bikoizten ez dena sentikorra da: tonikara igotzeko presa handia du, eta bikoiztuta badago, biak zortzidun paraleloetan amaitzen dira."], [-1, "Eta kontuz tarteekin: sopranoaren eta altuaren artean, eta altuaren eta tenorraren artean, inoiz ez zortzidun bat baino gehiago."]]], ["Nola mugitzen diren ahotsak", [[0, "Akorde batetik bestera igarotzean, ahots bakoitzak biderik laburrena bilatzen du. Nota komun bat badago, onena geldirik uztea da."], [1, "Bi ahots bostgarren edo zortzidun tartean badaude eta elkarrekin beste bostgarren edo zortzidun batera badoaz, bostun edo zortzidun paraleloak dira. Debekatuta!"], [2, "Mugimendu kontrakoan ere ez dira onartzen. Eta muturreko ahotsen artean, kontuz bostgarren edo zortzidun batera mugimendu zuzenean iristearekin sopranoak jauzi egiten badu."], [-1, "Mugimendu kontrakoa eta zeiharra dira ahotsen lagunik onenak."]]], ["Funtzio tonalak", [[0, "Ni tonika naiz (I): atsedena, etxea. VI-ak nire papera egin dezake."], [1, "Ni subdominantea naiz (IV eta II): etxetik urruntzen naiz eta dominanterako bidea prestatzen dut."], [2, "Ni dominantea naiz (V eta VII): tonikara itzuli nahi duen tentsio guztia."], [-1, "Esaldi tipiko batek T → S → D → T egiten du. Entzun: I – IV – V – I."]]], ["Kadentziak", [[0, "Kadentzia autentikoa dominantetik tonikara doa (V–I). Amaiera biribilena da."], [1, "Plagala subdominantetik tonikara doa (IV–I). «Amen» bat dirudi."], [2, "Hautsiak belarria engainatzen du: V-aren ondoren I-a espero dugu… eta VI-a dator."], [-1, "Eta erdikadentzia dominantean amaitzen da: esaldia zintzilik geratzen da, galdera bat bezala."]]], ["Dominantearen zazpigarrena", [[0, "Bostgarrenaren gainean beste hirugarren bat jartzen badugu, akordeak lau soinu desberdin ditu. V-an, horrek dominantearen zazpigarren akordea ematen du (V7)."], [3, "Ni zazpigarrena naiz. Disonantea naiz, beraz, graduz jaitsiz ebatzi behar dut."], [1, "Eta ni, V-aren hirugarrena, sentikorra naiz: tonikara igotzen naiz. Horregatik I-a askotan bostgarrenik gabe geratzen da."], [-1, "Alderantzikatu ere egin gaitezke: V6/5, V4/3 eta V2, baxuan nork abesten duen."]]], ["Bigarren mailako dominanteak", [[0, "Edozein akorde maiorrek edo minorrek bere dominantea izan dezake. Ohikoena dominantearen dominantea da: V-aren V-a (V/V)."], [1, "Nire hirugarrena nota alteratu bat da (Do M-n, Fa♯): une horretako tonikaren sentikorra naiz, beraz, harantz igotzen naiz."], [3, "Badaude V/IV, V/II, V/VI… baita zazpigarrenarekin ere, V7/IV hau bezala. Zazpigarrena jaitsi eta sentikorra igo egiten da, ohiko V7-an bezala."], [-1, "Aurkitzeko trikimailua: bilatu armaduratik kanpoko notak. Askotan beste tonika batzuen sentikorrak dira."]]], ["Modulazioa", [[0, "Modulatzea tonalitatez aldatzea da: musikak etxe berri bat aurkitzen du eta bertan geratzen da denbora batez. Hemen Do M-tik Sol M-ra goaz."], [1, "Bortitza ez dadin, akorde pibot bat erabiltzen da, bi tonalitateetakoa dena: la minor hau VI da Do M-n eta II Sol M-n."], [2, "Pibotaren ondoren tonalitate berriaren dominantea dator (Sol M-ren V7-a, Fa♯-arekin), eta kadentziak etxe berria berresten du."], [-1, "Modulazio ohikoenak ondoko tonuetara dira: dominantera, subdominantera eta erlatiboetara. Do M-tik Fa M-ra, Do-ren I-a Fa-ren V bihurtzen da."]]]]},set:'Ezarpenak',done:'Eginda',de:'-ren',s:{cif:'Akordeen zifratua',caso:'Graduak',sec:'Bigarren mailako dominanteak',cad:'6/4 kadentziala',fb:'Baxu zenbakiduna'},o:{int:'Nazioartekoa',trad:'Tradizionala',ame:'Amerikarra',mai:'Maiuskulak',cal:'Kalitatearen arabera',barra:'Barrarekin',de:'«-ren» erabiliz',I:'I gisa',V:'V gisa',alt:'Alterazioak',mais:'Tradizionala (+)'},sub:'Harmonia minijokoak',lv:'Maila',play:'Jolastu',best:'Errekorra',next:'Hurrengoa',again:'Errepikatu',up:'Maila igo',menu:'Menua',hits:'asmatuta',pts:'puntu',key:'Tonalitatea',
 g:{cifra:['Zifratu!','Zein akorde da? Aukeratu zifratua.'],baixo:['Baxu zenbakiduna','Irakurri baxua eta zifratua: zein nota entzuten dira?'],cad:['Zein kadentzia da?','Begiratu, entzun eta sailkatu kadentzia.'],caza:['Bostun-ehiza','Aurkitu akatsa: ukitu akordea eta esan zer den.'],mod:["Non modulatzen du?", "Aurkitu akorde pibota eta tonalitate berria."],nct:["Nota arrotzak", "Aurkitu eta sailkatu akordekoak ez diren notak."],voz:["Osatu ahotsak", "Idatzi altua eta tenorra baxu zenbakidun baten gainean."]},
 q:{cifra:'Zein akorde da?',baixo:'Zein nota entzuten dira?',cad:'Zein kadentzia da?',caza:'Ukitu akatsaren akordea eta aukeratu mota'},
 ok:'Ondo!',no:'Ez…',was:'Hau zen',time:'Denbora agortuta',
 err:{superposicion:'Ahotsen gainjartzea',saltoAumentado:'Jauzi handitua',falsaRelacion:'Erlazio faltsua',quintas:'Bostun paraleloak',oitavas:'Zortzidun paraleloak',directas:'5./8. zuzena',contrario:'5./8. mugimendu kontrakoan',cruce:'Ahotsen gurutzatzea',separacion:'Tarte handiegia',sensibleDup:'Sentikorra bikoiztuta',sensibleNoResolta:'Sentikorra ebatzi gabe',setimaNoResolta:'Zazpigarrena ebatzi gabe'},
 voz:['Baxua','Tenorra','Altua','Sopranoa'],between:'artean',ch:'akordea',chs:'akordeak',
 cad:{autentica:'Autentikoa',perfecta:'Autentiko perfektua',imperfecta:'Autentiko inperfektua',plagal:'Plagala',rota:'Hautsia',semi:'Erdikadentzia'},
 mode:['Ikusi','Entzun','Biak'],listen:'Entzun',streak:'bolada',
 lvd:['','Do M · I, IV eta V oinarrizko egoeran','Alterazio 1 arte · II eta VI gehitzen dira','2 alterazio arte · lehen alderanzketa','Tonalitate minorrak · VII6','3 alterazio arte · V7 eta 6/4 kadentziala','V7aren alderanzketak','4 alterazio arte · III, II7 eta VI6','Bigarren mailako dominanteak','5 alterazio arte · VII7 eta bigarren mailako gehiago','Tonalitate guztiak · denbora gutxiago']}
};
const FLAGS={
gl:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><path d="M0 0L4 0L30 17.3L30 20L26 20L0 2.7Z" fill="#0aa0e0"/></svg>',
es:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#c60b1e"/><rect y="5" width="30" height="10" fill="#ffc400"/></svg>',
ca:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fcdd09"/><g fill="#da121a"><rect y="2.22" width="30" height="2.22"/><rect y="6.67" width="30" height="2.22"/><rect y="11.1" width="30" height="2.22"/><rect y="15.56" width="30" height="2.22"/></g></svg>',
eu:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#d52b1e"/><path d="M0 0L30 20M30 0L0 20" stroke="#009b48" stroke-width="3"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="2.6"/></svg>'};

const CFG_DEF={cif:'int',caso:'mai',sec:'barra',cad:'I',fb:'alt'};
let st={lang:'gl',lv:1,best:{},cfg:{}};
try{Object.assign(st,JSON.parse(localStorage.getItem('harmonizate.v1')||'{}'))}catch(e){}
st.cfg={...CFG_DEF,...(st.cfg||{})};
const save=()=>{try{localStorage.setItem('harmonizate.v1',JSON.stringify({lang:st.lang,lv:st.lv,best:st.best,bestT:st.bestT,mode:st.mode,cfg:st.cfg,cmode:st.cmode}))}catch(e){}};
const T=()=>TX[st.lang];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ===== Cifrado en HTML =====
const ENL='CDEFGAB';
function stackHTML(f){
  const it=x=>x[0]==='/'?`<i class="sx">${x.slice(1)}</i>`:`<i>${esc(x)}</i>`;
  if(!f.length)return '';
  if(f.length===1)return `<span class="fg one">${it(f[0])}</span>`;
  return `<span class="fg">${f.map(it).join('')}</span>`;
}
function caseRn(rn,c){const q=chordQual(c);let s=q.i3===3?rn.toLowerCase():rn;
  if(q.i5===6)s+=c.sev&&q.i7===10?'ø':'°';else if(q.i5===8)s+='+';return s}
function chordSym(c){
  const nm=n=>ENL[n.L]+(n.a?ACC_SYM[n.a]:'');const q=chordQual(c);let suf='';
  if(!c.sev)suf=q.i3===4&&q.i5===8?'aug':q.i3===3&&q.i5===6?'dim':q.i3===3?'m':'';
  else{const k=[q.i3,q.i5,q.i7].join();suf={'4,7,10':'7','3,7,10':'m7','4,7,11':'maj7','3,6,10':'m7♭5','3,6,9':'dim7','3,7,11':'m(maj7)'}[k]||'7'}
  return nm(c.tones[0])+suf+(c.inv?'/'+nm(c.tones[c.inv]):'');
}
function figHTML(tok,key){
  key=key||(G&&G.q&&G.q.key)||makeKey(0,false);
  const cfg=st.cfg,c=buildChord(key,tok);
  if(cfg.cif==='ame')return `<span class="am">${esc(chordSym(c))}</span>`;
  const p=labelParts(tok);let rn=p.rn;const as6V=tok==='I64'&&cfg.cad==='V';
  if(as6V)rn='V';else if(cfg.caso==='cal')rn=caseRn(rn,c);
  const figs=cfg.cif==='trad'?(tradFigs(c)||intlFigs(c)):intlFigs(c);
  const main=rn+stackHTML(figs);
  if(!p.sec)return `<span class="rn">${main}</span>`;
  let trn=p.sec;if(cfg.caso==='cal')trn=caseRn(trn,buildChord(key,p.sec));
  if(cfg.sec==='de')return st.lang==='eu'?`<span class="rn">${trn}<span class="de">-ren</span> ${main}</span>`:`<span class="rn">${main} <span class="de">${T().de}</span> ${trn}</span>`;
  return `<span class="rn">${main}<span class="sl">/${trn}</span></span>`;
}

// ===== Son =====
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function playNotes(ms,t0,dur){
  const a=ac();if(!a)return;
  for(const m of ms){
    const f=440*Math.pow(2,(m-69)/12);
    const g=a.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.11,t0+.015);g.gain.exponentialRampToValueAtTime(.035,t0+dur*.6);g.gain.exponentialRampToValueAtTime(.0005,t0+dur+.35);
    const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.min(5000,f*6);
    for(const [mul,type,amp] of [[1,'triangle',1],[2,'sine',.35],[3,'sine',.12]]){
      const o=a.createOscillator();o.type=type;o.frequency.value=f*mul;const og=a.createGain();og.gain.value=amp;
      o.connect(og);og.connect(lp);o.start(t0);o.stop(t0+dur+.4)}
    lp.connect(g);g.connect(a.destination);
  }
}
function playSeq(voicings,dur=.95){const a=ac();if(!a)return;let t=a.currentTime+.05;voicings.forEach((v,i)=>{playNotes(v.m,t,i===voicings.length-1?dur*1.6:dur);t+=dur})}

// ===== Partitura =====
const SP=5; // media liña
const yT=p=>40+(38-p)*SP, yB=p=>142+(26-p)*SP;
const SHP=[38,35,39,36,33,37,34],FLP=[34,37,33,36,32,35,31];
const ACCG={'-2':'df','-1':'fl','0':'na','1':'sh','2':'ds'};
function glyph(k,x,y,cls='',fl=''){return `<use href="#g-${k}" x="${x}" y="${y}" class="${cls}"${fl?` style="fill:${fl}"`:''}/>`}
function noteAt(k,x,n,staff,isUp,cls){
  const p=dposOf(n),Y=staff===0?yT:yB,y=Y(p);let s='';
  if(staff===0){for(let q=28;q>=p;q-=2)s+=`<line x1="${x-4}" x2="${x+16}" y1="${yT(q)}" y2="${yT(q)}" class="ll"/>`;for(let q=40;q<=p;q+=2)s+=`<line x1="${x-4}" x2="${x+16}" y1="${yT(q)}" y2="${yT(q)}" class="ll"/>`}
  else{for(let q=28;q<=p;q+=2)s+=`<line x1="${x-4}" x2="${x+16}" y1="${yB(q)}" y2="${yB(q)}" class="ll"/>`;for(let q=16;q>=p;q-=2)s+=`<line x1="${x-4}" x2="${x+16}" y1="${yB(q)}" y2="${yB(q)}" class="ll"/>`}
  if(n.a!==k.sigAcc(n.L))s+=glyph(ACCG[n.a],x-13,y,'ac');
  s+=glyph('nb',x,y,'nt '+cls);
  s+=isUp?`<line x1="${x+11.4}" x2="${x+11.4}" y1="${y-1}" y2="${y-35}" class="stm ${cls?'nctS':''}"/>`:`<line x1="${x+.6}" x2="${x+.6}" y1="${y+1}" y2="${y+35}" class="stm ${cls?'nctS':''}"/>`;
  return s;
}
function drawScore(o){
  // o: {key, vs:[voicing], hide:{0:true..} por voz, figs:[[...]], sel, hl:{at,v}, bracket, tap}
  const k=o.key,n=o.vs.length,ks=Math.abs(k.sig);
  const x0=8,clefW=34,ksW=ks*9+(ks?6:0),slot=o.slot||62;
  const sx=i=>x0+clefW+ksW+8+i*slot;
  const W=sx(n)+14;const H=o.figs?262:217;
  let s=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" class="score">`;
  // seleccións
  if(o.sel!=null){const a=Array.isArray(o.sel)?Math.min(...o.sel):o.sel,b2=Array.isArray(o.sel)?Math.max(...o.sel):o.sel;s+=`<rect x="${sx(a)-2}" y="8" width="${(b2-a)*slot+slot-4}" height="${H-14}" rx="8" class="${o.selCls||'selr'}"/>`}
  if(o.bracket){const a=sx(o.bracket[0])+6,b=sx(o.bracket[1])+slot-16;s+=`<path d="M${a} 18V10H${b}V18" class="brk"/>`}
  // pentagramas
  for(let i=0;i<5;i++){s+=`<line x1="${x0}" x2="${W-6}" y1="${40+i*10}" y2="${40+i*10}" class="sl"/><line x1="${x0}" x2="${W-6}" y1="${142+i*10}" y2="${142+i*10}" class="sl"/>`}
  s+=`<line x1="${x0}" x2="${x0}" y1="40" y2="182" class="bl"/><line x1="${W-10}" x2="${W-10}" y1="40" y2="182" class="bl"/><line x1="${W-6}" x2="${W-6}" y1="40" y2="182" class="bl" stroke-width="3"/>`;
  s+=glyph('gC',x0+4,yT(32))+glyph('fC',x0+4,yB(24));
  for(let i=0;i<ks;i++){const g=k.sig>0?'sh':'fl',pt=k.sig>0?SHP[i]:FLP[i];s+=glyph(g,x0+clefW+i*9,yT(pt))+glyph(g,x0+clefW+i*9,yB(pt-14))}
  // acordes
  o.vs.forEach((v,ci)=>{
    const cx=sx(ci)+24;
    const sp=o.split&&o.split.ci===ci?o.split:null;
    for(const staff of [0,1]){
      const vi=staff===0?[3,2]:[1,0]; // [arriba(plica arriba), abaixo(plica abaixo)]
      const Y=staff===0?yT:yB;
      if(sp&&vi.includes(sp.v)){
        const isUp=sp.v===vi[0],orig=v.n[sp.v];
        const n1=sp.half?orig:sp.note,n2=sp.half?sp.note:orig;
        const c1=sp.half?'':(sp.show?'nct':''),c2=sp.half?(sp.show?'nct':''):'';
        s+=noteAt(k,cx,n1,staff,isUp,c1)+noteAt(k,cx+26,n2,staff,isUp,c2);
        if(sp.tie&&ci>0){const pv=o.vs[ci-1].n[sp.v],y=Y(dposOf(pv)),bx=sx(ci-1)+24+12,ex=cx-1,dy=isUp?-9:9,yy=y+(isUp?-5:5);
          s+=`<path d="M${bx} ${yy}Q${(bx+ex)/2} ${yy+dy} ${ex} ${yy}" class="tie"/>`}
      }
      const vis=vi.filter(i=>!(o.hide&&o.hide[i])&&v.n[i]&&!(sp&&sp.v===i));
      if(!vis.length)continue;
      const [up,dn]=vi;const pu=v.d[up],pd=v.d[dn];
      const second=vis.length===2&&Math.abs(pu-pd)===1;
      const unis=vis.length===2&&pu===pd&&v.m[up]===v.m[dn];
      // liñas adicionais
      for(const i of vis){const p=v.d[i];const lx=cx-4+(second&&i===up?11:0);
        if(staff===0){for(let q=28;q>=p;q-=2)s+=`<line x1="${lx}" x2="${lx+20}" y1="${yT(q)}" y2="${yT(q)}" class="ll"/>`;for(let q=40;q<=p;q+=2)s+=`<line x1="${lx}" x2="${lx+20}" y1="${yT(q)}" y2="${yT(q)}" class="ll"/>`}
        else{for(let q=28;q<=p;q+=2)s+=`<line x1="${lx}" x2="${lx+20}" y1="${yB(q)}" y2="${yB(q)}" class="ll"/>`;for(let q=16;q>=p;q-=2)s+=`<line x1="${lx}" x2="${lx+20}" y1="${yB(q)}" y2="${yB(q)}" class="ll"/>`}}
      // alteracións
      const accs=vis.map(i=>({i,p:v.d[i],a:v.n[i].a})).filter(x=>x.a!==k.sigAcc(v.n[x.i].L)).sort((a,b)=>b.p-a.p);
      let col=[];accs.forEach((x,j)=>{let c=0;while(col.some(y=>y.c===c&&Math.abs(y.p-x.p)<6))c++;col.push({c,p:x.p});
        if(unis&&x.i===dn)return;
        s+=glyph(ACCG[x.a],cx-14-c*11,Y(x.p),'ac')});
      for(const i of vis){
        const p=v.d[i],y=Y(p),isUp=i===up;
        const hx=cx+(second&&isUp?11:0);
        const hl=o.hl&&o.hl.v.includes(i)&&o.hl.at.includes(ci);
        const cl=hl?(o.hlOk?'nt hlg':'nt hl'):'nt';const fc=!hl&&o.cols?o.cols[ci][i]:'';
        if(!(unis&&!isUp))s+=glyph('nh',hx,y,cl,fc);
        if(o.whole)continue;
        if(isUp)s+=`<line x1="${hx+11.4}" x2="${hx+11.4}" y1="${y-1}" y2="${y-35}" class="stm ${hl?(o.hlOk?'hlsg':'hls'):''}"/>`;
        else s+=`<line x1="${hx+.6}" x2="${hx+.6}" y1="${y+1}" y2="${y+35}" class="stm ${hl?(o.hlOk?'hlsg':'hls'):''}"/>`;
      }
    }
    if(o.figs&&o.figs[ci]){o.figs[ci].forEach((f,j)=>{const y=208+j*15,sl=f[0]==='/';s+=`<text x="${cx+6}" y="${y}" class="fig">${esc(sl?f.slice(1):f)}</text>`;if(sl)s+=`<line x1="${cx+1}" y1="${y+1}" x2="${cx+11}" y2="${y-12}" class="figsl"/>`})}
    if(o.tap)s+=`<rect x="${sx(ci)-2}" y="0" width="${slot-4}" height="${H}" fill="transparent" data-ch="${ci}" class="tap"/>`;
  });
  // liñas de erro
  if(o.hl&&o.hl.at.length===2){
    const [a,b]=o.hl.at;
    for(const i of o.hl.v){if(!o.vs[a].n[i]||!o.vs[b].n[i])continue;const Y=i>=2?yT:yB;const y1=Y(o.vs[a].d[i]),y2=Y(o.vs[b].d[i]);
      s+=`<line x1="${sx(a)+30}" y1="${y1}" x2="${sx(b)+24}" y2="${y2}" class="hlL${o.hlOk?' ok':''}"/>`}
  }
  return s+'</svg>';
}


// ===== Calcetíns =====
const INK='#3b2a20';
const SOCKS=[{f:'#3f6f96',sh:'#2a4f6e',rb:'#2d5677'},{f:'#f4e6c8',sh:'#d9c39a',rb:'#d6bf94'},{f:'#d9503f',sh:'#a83426',rb:'#b23a2b'},{f:'#4fa596',sh:'#367d71',rb:'#3c8b7e'}];
function sockSVG(c,len){
  const hd=`M0 ${len} L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 ${len} Z`;
  let g=`<path d="${hd}" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="${hd}" fill="${c.f}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
  g+=`<path d="M4 44 C6 20 28 6 52 4 C34 14 24 30 22 52 Z" fill="${c.sh}" opacity=".55"/>`;
  for(const x of [12,24,36,48])g+=`<path d="M${x} 82V${len-4}" stroke="${c.rb}" stroke-width="2.2" stroke-linecap="round"/>`;
  g+=`<g class="mouth"><path d="M72 49Q99 53 126 46Q123 61 100 62Q81 62 72 49Z" fill="${INK}"/><path d="M88 58Q101 54 114 57Q103 62 88 58Z" fill="#e2574c"/></g>`;
  g+=`<path d="M72 49Q99 53 126 46" stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>`;
  for(const [x,y] of [[76,-3],[101,0]])g+=`<circle cx="${x}" cy="${y}" r="12.5" fill="#ead3a6" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M${x-4} ${y-4}l8 8M${x+4} ${y-4}l-8 8" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  return g;
}
let LS=null;
function theory(){
  clearInterval(timer);G=null;LS=null;const t=T().tz;
  $('#app').innerHTML=`<header class="bar"><button class="back" aria-label="${T().menu}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="bt"><b>${t.th}</b><small>${t.ths}</small></div>${flagSel()}</header>
  <section class="lessons">${t.L.map((l,i)=>`<button class="lcard" data-i="${i}"><span class="ln">${i+1}</span><b>${esc(l[0])}</b></button>`).join('')}</section>`;
  bindFlag();$('.back').onclick=home;
  document.querySelectorAll('.lcard').forEach(b=>b.onclick=()=>lesson(+b.dataset.i));
}
const RC={R:0,'3':1,'5':2,'7':3};
const NOTEC={R:'#2f5f86','3':'#b8893f','5':'#cf4433','7':'#2f8a7c'};
const C0=[0,false],X=(sig,mn)=>[sig,mn];
// Estrutura das leccións: calcetíns (de abaixo arriba), lenda e exemplo de cada diapositiva
const LX=[
 {sk:['R','3','5'],lg:'r',ex:[
  {c:[['I','C3:R G3:5 E4:3 C5:R']]},
  {c:[['=Do M','C3:R G3:5 E4:3 C5:R'],['=do m','C3:R G3:5 Eb4:3 C5:R']]},
  {c:[['I','C3:R C4:R E4:3 G4:5']]},
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['I6','E3:3 C4:R G4:5 C5:R'],['I64','G2:5 G3:5 C4:R E4:3']]}]},
 {sk:['R','5','3','R'],lg:'r',ex:[
  {c:[['I','C3:R G3:5 E4:3 C5:R']]},
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['IV','F2:R A3:3 F4:R C5:5']]},
  {c:[['V','G2:R B3:3 D4:5 B4:3','x'],['V','G2:R B3:3 D4:5 G4:R','ok']],hl:{at:[0],v:[1,3]}},
  {c:[['I','C3:R G3:5 C4:R E5:3','x'],['I','C3:R G3:5 E4:3 C5:R','ok']],hl:{at:[0],v:[2,3]}}]},
 {sk:['R','5','3','R'],lg:'r',ex:[
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['IV','F3:R A3:3 F4:R C5:5']]},
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['II','D3:R A3:5 F4:3 A4:5','x']],hl:{at:[0,1],v:[0,1]}},
  {c:[['I','C3:R G3:5 C4:R E4:3'],['V','G3:R B3:3 D4:5 G4:R','x']],hl:{at:[0,1],v:[0,3]}},
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['V6','B2:3 G3:R D4:5 D5:5','ok']]}]},
 {sk:['R','3','5'],lg:'f',nocol:1,ex:[
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['VI','A2:R C4:3 E4:5 C5:3']]},
  {c:[['IV','F2:R C4:5 F4:R A4:3'],['II6','F2:3 D4:R F4:3 A4:5']]},
  {c:[['V','G2:R D4:5 G4:R B4:3'],['VII6','D3:3 F3:5 B3:R D4:3']]},
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['IV','F2:R A3:3 F4:R C5:5'],['V','G2:R B3:3 D4:5 G4:R'],['I','C3:R C4:R E4:3 G4:5']]}]},
 {sk:['R','3','5'],lg:'r',ex:[
  {c:[['V','G2:R D4:5 G4:R B4:3'],['I','C3:R C4:R E4:3 C5:R']]},
  {c:[['IV','F2:R C4:5 F4:R A4:3'],['I','C3:R C4:R E4:3 G4:5']]},
  {c:[['V','G2:R D4:5 G4:R B4:3'],['VI','A2:R C4:3 E4:5 C5:3']]},
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['V','G2:R G3:R D4:5 B4:3']]}]},
 {sk:['R','3','5','7'],lg:'r',ex:[
  {c:[['V7','G2:R D4:5 F4:7 B4:3']]},
  {c:[['V7','G2:R D4:5 F4:7 B4:3'],['I','C3:R C4:R E4:3 C5:R']],hl:{at:[0,1],v:[2]},ok:1},
  {c:[['V7','G2:R D4:5 F4:7 B4:3'],['I','C3:R C4:R E4:3 C5:R']],hl:{at:[0,1],v:[3]},ok:1},
  {c:[['V7','G2:R D4:5 F4:7 B4:3'],['V65','B2:3 G3:R D4:5 F4:7'],['V43','D3:5 G3:R B3:3 F4:7'],['V2','F2:7 D4:5 G4:R B4:3']]}]},
 {sk:['R','3','5','7'],lg:'r',ex:[
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['V7/V','D3:R F#3:3 C4:7 A4:5'],['V','G2:R G3:R B3:3 G4:R'],['I','C3:R G3:5 C4:R E4:3']]},
  {c:[['V7/V','D3:R F#3:3 C4:7 A4:5'],['V','G2:R G3:R B3:3 G4:R']],hl:{at:[0,1],v:[1]},ok:1},
  {c:[['I','C3:R G3:5 C4:R E4:3'],['V7/IV','C3:R G3:5 Bb3:7 E4:3'],['IV','F2:R F3:R A3:3 F4:R']],hl:{at:[1,2],v:[2,3]},ok:1},
  {c:[['I','C3:R G3:5 E4:3 C5:R'],['V7/V','D3:R F#3:3 C4:7 A4:5'],['V','G2:R G3:R B3:3 G4:R'],['I','C3:R G3:5 C4:R E4:3']],sel:[1]}]},
 {sk:['R','3','5'],lg:'r',ex:[
  {c:[['=I','C3:R G3:5 E4:3 C5:R'],['=VI = II','A2:R A3:R E4:5 C5:3'],['=V7','D3:R A3:5 F#4:3 C5:7'],['=I','G2:R G3:R G4:R B4:3']]},
  {c:[['=I','C3:R G3:5 E4:3 C5:R'],['=VI = II','A2:R A3:R E4:5 C5:3'],['=V7','D3:R A3:5 F#4:3 C5:7'],['=I','G2:R G3:R G4:R B4:3']],sel:[1]},
  {c:[['=I','C3:R G3:5 E4:3 C5:R'],['=VI = II','A2:R A3:R E4:5 C5:3'],['=V7','D3:R A3:5 F#4:3 C5:7'],['=I','G2:R G3:R G4:R B4:3']],sel:[2,3]},
  {c:[['=I = V','C3:R G3:5 C4:R E4:3'],['=V7','C3:R G3:5 Bb3:7 E4:3'],['=I','F2:R F3:R A3:3 F4:R']],sel:[0]}]}
];
function pnote(s){const m=s.match(/^([A-G])(#|b)?(\d)(?::(\w))?$/);const L='CDEFGAB'.indexOf(m[1]);return {L,a:m[2]==='#'?1:m[2]==='b'?-1:0,o:+m[3],role:m[4]||''}}
function exHTML(li,si){
  const lx=LX[li],e=lx.ex[si],key=makeKey(0,false);
  const vs=e.c.map(c=>{const ns=c[1].split(' ').map(pnote);const v=mkV(ns.map(({L,a,o})=>({L,a,o})));v.roles=ns.map(n=>n.role);return v});
  const cols=lx.nocol?null:vs.map(v=>v.roles.map(r=>NOTEC[r]||''));
  const sc=drawScore({key,vs,slot:56,cols,hl:e.hl||null,hlOk:!!e.ok,sel:e.sel||null,selCls:'selc'});
  const lab=e.c.map(c=>`<span class="${c[2]||''}">${c[0][0]==='='?esc(c[0].slice(1)):figHTML(c[0],key)}${c[2]==='x'?' ✗':c[2]==='ok'?' ✓':''}</span>`).join('');
  const t=T().tz,names=lx.lg==='f'?t.func:null;
  const used=names?[...new Set(lx.sk)]:['R','3','5','7'].filter(r=>vs.some(v=>v.roles.includes(r)));
  const leg=used.map((r,i)=>`<span><i style="background:${SOCKS[RC[r]].f}"></i>${esc(names?names[i]:r==='7'?t.role4:t.role[RC[r]])}</span>`).join('');
  return {html:`<div class="exs">${sc}</div><div class="exl">${lab}</div><div class="leg">${leg}</div><button class="play exp" aria-label="${T().listen}">${spk()}</button>`,vs};
}
function lesson(li,keep){
  const t=T().tz,L=t.L[li],lx=LX[li];LS={li,s:keep||0};
  const n=lx.sk.length,P=n===3?[[30,250],[32,160],[30,70]]:[[30,300],[32,226],[30,152],[32,78]],sc=n===3?.95:.82;
  $('#app').innerHTML=`<section class="intro">
   <div class="itop"><button class="back dk" aria-label="${T().menu}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><b class="lt">${esc(L[0])}</b>${flagSel()}</div>
   <div class="bub"><p></p><button class="inx"></button></div>
   <div class="lbody"><svg class="istage" viewBox="0 0 175 430" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <circle cx="90" cy="260" r="120" fill="#f2c14e"/>
    ${[...Array(n).keys()].reverse().map(i=>{const [x,y]=P[i];return `<g transform="translate(${x},${y}) scale(${sc})"><g class="sk sk${i}" data-i="${i}" style="transition-delay:${.15+i*.35}s"><g class="bob">${sockSVG(SOCKS[RC[lx.sk[i]]],520)}</g></g></g>`}).join('')}
   </svg><div class="exc"></div></div></section>`;
  bindFlag();
  $('.back').onclick=theory;
  $('.inx').onclick=()=>{LS.s++;if(LS.s>=L[1].length)theory();else step()};
  if(keep)document.querySelectorAll('.sk').forEach(s=>s.classList.add('in'));
  else requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll('.sk').forEach(s=>s.classList.add('in'))));
  step();
}
function step(){
  const t=T().tz,L=t.L[LS.li],[who,txt]=L[1][LS.s];
  const b=$('.bub');b.style.setProperty('--tx','22%');b.classList.toggle('all',who<0);
  b.querySelector('p').textContent=txt;b.querySelector('.inx').textContent=LS.s===L[1].length-1?t.end:t.nx;
  b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
  document.querySelectorAll('.sk').forEach(s=>{const i=+s.dataset.i;s.classList.toggle('talk',who<0||i===who);s.classList.toggle('dim',who>=0&&i!==who)});
  const ex=exHTML(LS.li,LS.s),c=$('.exc');c.innerHTML=ex.html;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');
  c.querySelector('.exp').onclick=()=>playSeq(ex.vs,.9);
}

// ===== Xogo =====
const GAMES=['cifra','baixo','cad','caza','mod','nct','voz'];
const NQ={cifra:10,baixo:10,cad:8,caza:6,mod:6,nct:8,voz:4};
const tlim=(g,lv)=>g==='voz'?1e9:g==='nct'?Math.round(lv>=5?44-lv*2:36-lv*2):g==='mod'?Math.round(lv>=5?48-lv*2:40-lv*2):g==='caza'?Math.round(lv>=4?84-lv*4:70-lv*4):g==='cad'?Math.round(34-lv*2):Math.round(28-lv*1.7);
let G=null,timer=null;

function home(){
  clearInterval(timer);G=null;const t=T();
  document.documentElement.lang=st.lang;
  $('#app').innerHTML=`
  <header class="top"><div class="logo"><svg class="puppet" aria-hidden="true" viewBox="0 0 300 300"><defs><clipPath id="lgc"><rect width="300" height="300" rx="56"/></clipPath></defs><g clip-path="url(#lgc)"><rect width="300" height="300" fill="#fbf0dc"/><circle cx="150" cy="158" r="112" fill="#f2c14e"/><g transform="translate(92,26) scale(0.82)"><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="#d9503f" stroke="#3b2a20" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 44 C6 20 28 6 52 4 C34 14 24 30 22 52 Z" fill="#a83426" opacity=".55"/><path d="M12 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M24 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M36 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M48 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M72 50 Q100 47 126 47" stroke="#3b2a20" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/><circle cx="76" cy="-3" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="76" cy="-3" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M72 -7l8 8M80 -7l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/><circle cx="101" cy="0" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="101" cy="0" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M97 -4l8 8M105 -4l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/></g><g transform="translate(95,108) scale(0.82)"><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="#f4e6c8" stroke="#3b2a20" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 44 C6 20 28 6 52 4 C34 14 24 30 22 52 Z" fill="#d9c39a" opacity=".55"/><path d="M12 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M24 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M36 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M48 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M72 50 Q100 47 126 47" stroke="#3b2a20" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/><circle cx="76" cy="-3" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="76" cy="-3" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M72 -7l8 8M80 -7l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/><circle cx="101" cy="0" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="101" cy="0" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M97 -4l8 8M105 -4l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/></g><g transform="translate(92,190) scale(0.82)"><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="#3f6f96" stroke="#3b2a20" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 44 C6 20 28 6 52 4 C34 14 24 30 22 52 Z" fill="#2a4f6e" opacity=".55"/><path d="M12 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M24 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M36 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M48 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M72 50 Q100 47 126 47" stroke="#3b2a20" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/><circle cx="76" cy="-3" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="76" cy="-3" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M72 -7l8 8M80 -7l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/><circle cx="101" cy="0" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="101" cy="0" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M97 -4l8 8M105 -4l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/></g></g></svg><div><h1>Harmonicreques</h1><p>${t.sub}</p></div></div><div class="hr"><button class="gear" aria-label="${t.set}">${GEAR}</button>${flagSel()}</div></header>
  <section class="lvbox"><div class="lvrow"><span>${t.lv}</span>${[1,2,3,4,5,6,7,8,9,10].map(i=>`<button class="lvb${i===st.lv?' on':''}" data-lv="${i}">${i}</button>`).join('')}</div>
  <p class="lvd">${t.lvd[st.lv]}</p></section>
  <button class="thb">${SOCKMINI}<span><b>${t.tz.th}</b><small>${t.tz.ths}</small></span></button>
  <section class="games">${GAMES.map(g=>{const b=(st.best[g]||{})[st.lv];return `<button class="gcard g-${g}" data-g="${g}">${icon(g)}<b>${t.g[g][0]}</b><small>${t.g[g][1]}</small>${b!=null?`<em>${t.best}: ${b}</em>`:''}</button>`}).join('')}</section>
  <footer>by ancho</footer>`;
  bindFlag();
  $('.gear').onclick=settings;
  $('.thb').onclick=theory;
  document.querySelectorAll('.lvb').forEach(b=>b.onclick=()=>{st.lv=+b.dataset.lv;save();home()});
  document.querySelectorAll('.gcard').forEach(b=>b.onclick=()=>{ac();start(b.dataset.g)});
}
const GEAR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.3"/></svg>';
const SETS=[['cif',['int','trad','ame'],()=>['V7','V65','V43','V2'].map(x=>figHTML(x)).join(' ')],
 ['caso',['mai','cal'],()=>['I','II','VII6'].map(x=>figHTML(x)).join(' ')],
 ['sec',['barra','de'],()=>['V7/V','V/IV'].map(x=>figHTML(x)).join('  ·  ')],
 ['cad',['I','V'],()=>['II6','I64','V7','I'].map(x=>figHTML(x)).join(' ')],
 ['fb',['alt','mais'],()=>{const k=makeKey(0,true);return ['V7','V43','VII7'].map(t=>{const c=buildChord(k,t);return '<span class="rn">'+stackHTML(figuredBass(c,c.tones[c.inv],st.cfg.fb))+'</span>'}).join(' ')+' <small>(la m)</small>'}]];
const SOCKMINI='<svg  aria-hidden="true" viewBox="0 0 300 300"><defs><clipPath id="lgc2"><rect width="300" height="300" rx="56"/></clipPath></defs><g clip-path="url(#lgc2)"><rect width="300" height="300" fill="#fbf0dc"/><circle cx="150" cy="158" r="112" fill="#f2c14e"/><g transform="translate(92,26) scale(0.82)"><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="#d9503f" stroke="#3b2a20" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 44 C6 20 28 6 52 4 C34 14 24 30 22 52 Z" fill="#a83426" opacity=".55"/><path d="M12 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M24 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M36 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M48 82 V228" stroke="#b23a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M72 50 Q100 47 126 47" stroke="#3b2a20" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/><circle cx="76" cy="-3" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="76" cy="-3" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M72 -7l8 8M80 -7l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/><circle cx="101" cy="0" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="101" cy="0" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M97 -4l8 8M105 -4l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/></g><g transform="translate(95,108) scale(0.82)"><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="#f4e6c8" stroke="#3b2a20" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 44 C6 20 28 6 52 4 C34 14 24 30 22 52 Z" fill="#d9c39a" opacity=".55"/><path d="M12 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M24 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M36 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M48 82 V228" stroke="#d6bf94" stroke-width="2.2" stroke-linecap="round"/><path d="M72 50 Q100 47 126 47" stroke="#3b2a20" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/><circle cx="76" cy="-3" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="76" cy="-3" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M72 -7l8 8M80 -7l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/><circle cx="101" cy="0" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="101" cy="0" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M97 -4l8 8M105 -4l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/></g><g transform="translate(92,190) scale(0.82)"><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linejoin="round"/><path d="M0 230 L0 42 C0 12 26 -6 62 -6 C94 -6 116 6 130 22 C143 36 142 56 127 61 C112 64 86 63 70 63 C63 63 60 68 60 78 L60 230 Z" fill="#3f6f96" stroke="#3b2a20" stroke-width="3.5" stroke-linejoin="round"/><path d="M4 44 C6 20 28 6 52 4 C34 14 24 30 22 52 Z" fill="#2a4f6e" opacity=".55"/><path d="M12 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M24 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M36 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M48 82 V228" stroke="#2d5677" stroke-width="2.2" stroke-linecap="round"/><path d="M72 50 Q100 47 126 47" stroke="#3b2a20" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/><circle cx="76" cy="-3" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="76" cy="-3" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M72 -7l8 8M80 -7l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/><circle cx="101" cy="0" r="12.5" fill="#ead3a6" stroke="#3b2a20" stroke-width="3"/><circle cx="101" cy="0" r="8.5" fill="none" stroke="#c9a46c" stroke-width="1.6"/><path d="M97 -4l8 8M105 -4l-8 8" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/></g></g></svg>';
function settings(){
  const t=T();
  $('#app').innerHTML=`<header class="bar"><button class="back" aria-label="${t.menu}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="bt"><b>${t.set}</b></div>${flagSel()}</header>
  <section class="sets">${SETS.map(([k,os,ex])=>`<div class="srow${st.cfg.cif==='ame'&&['caso','sec','cad'].includes(k)?' off':''}"><div class="sh"><b>${t.s[k]}</b><span class="ex">${ex()}</span></div>
  <div class="seg">${os.map(o=>`<button data-k="${k}" data-v="${o}" class="${st.cfg[k]===o?'on':''}">${t.o[o]}</button>`).join('')}</div></div>`).join('')}</section>
  <div class="eb sdone"><button class="up">${t.done}</button></div>`;
  bindFlag();G=null;
  $('.back').onclick=home;$('.sdone button').onclick=home;
  document.querySelectorAll('.sets .seg button').forEach(b=>b.onclick=()=>{st.cfg[b.dataset.k]=b.dataset.v;save();settings()});
}
function icon(g){
  const m={cifra:'<text x="12" y="30" class="ic-t">V</text><text x="30" y="20" class="ic-s">6</text><text x="30" y="32" class="ic-s">5</text>',
  baixo:'<line x1="4" x2="44" y1="14" y2="14"/><line x1="4" x2="44" y1="20" y2="20"/><line x1="4" x2="44" y1="26" y2="26"/><ellipse cx="22" cy="26" rx="5" ry="3.6" class="ic-f"/><text x="18" y="42" class="ic-s">6</text>',
  cad:'<path d="M6 30 L18 14 L30 24 L42 10" class="ic-l"/><circle cx="42" cy="10" r="4" class="ic-f"/>',
  nct:'<ellipse cx="12" cy="28" rx="6" ry="4.5" class="ic-f" style="fill:var(--ink)"/><ellipse cx="26" cy="20" rx="6" ry="4.5" class="ic-f" style="fill:#e8890c"/><ellipse cx="40" cy="28" rx="6" ry="4.5" class="ic-f" style="fill:var(--ink)"/>',
  voz:'<line x1="4" x2="30" y1="14" y2="14"/><line x1="4" x2="30" y1="22" y2="22"/><line x1="4" x2="30" y1="30" y2="30"/><path d="M40 10l-5 7h10zM40 34l-5-7h10z" class="ic-f"/>',
  mod:'<circle cx="10" cy="22" r="7" class="ic-l"/><circle cx="38" cy="22" r="7" class="ic-f"/><path d="M18 22h10M24 17l5 5-5 5" class="ic-l"/>',
  caza:'<circle cx="22" cy="22" r="12" class="ic-l"/><path d="M22 6v8M22 30v8M6 22h8M30 22h8" class="ic-l"/><circle cx="22" cy="22" r="3" class="ic-f"/>'};
  return `<svg viewBox="0 0 48 44" class="gic">${m[g]}</svg>`;
}
function flagSel(){return `<div class="flags"><button class="flagcur" aria-label="Lingua">${FLAGS[st.lang]}</button><div class="flagmenu" hidden>${Object.keys(FLAGS).filter(l=>l!==st.lang).map(l=>`<button data-l="${l}" aria-label="${l}">${FLAGS[l]}</button>`).join('')}</div></div>`}
function bindFlag(){const m=$('.flagmenu');$('.flagcur').onclick=e=>{e.stopPropagation();m.hidden=!m.hidden};
  m.querySelectorAll('button').forEach(b=>b.onclick=()=>{st.lang=b.dataset.l;save();G?renderQ():$('.sets')?settings():$('.intro')?lesson(LS.li,LS.s):$('.lessons')?theory():home()})}

function start(g){G={g,lv:st.lv,i:0,ok:0,pts:0,streak:0,mode:st.mode||2,race:null};
  if(g==='cifra'&&(st.cmode===1||st.cmode===3)){for(let i=0;i<4&&!G.race;i++)G.race=genRace(G.lv);G.dict=st.cmode===3;G.rt0=Date.now();G.pen=0}
  nextQ()}
const fmtT=s=>{const m=Math.floor(s/60),r=s-m*60;return m+':'+(r<10?'0':'')+r.toFixed(1)};
const raceT=()=>(Date.now()-G.rt0)/1000+G.pen;
const nq=()=>G.race?G.race.items.length:NQ[G.g];
const bk=()=>G.race?(G.dict?'cifraD':'cifraR'):G.g;
function gen(){
  const f={cifra:genCifra,baixo:genBaixo,cad:genCadencia,caza:genCazaquintas,mod:genModulation,nct:genNCT,voz:genVoz}[G.g];
  let q=null;for(let i=0;i<5&&!q;i++)q=f(G.lv);return q;
}
function nextQ(){
  if(G.i>=nq())return end();
  G.q=G.race?G.race.items[G.i]:gen();G.ans=null;G.u=G.g==='voz'?G.q.sol.map(()=>({t:null,a:null})):null;G.selC=0;G.selVV=2;G.vozHl=null;G.att=0;G.sel=null;G.selT=null;G.selA=[];G.selV=[];G.t0=Date.now();G.lim=tlim(G.g,G.lv)*1000;
  renderQ();
  G.ear=null;if(G.race&&G.dict){G.ear=G.i>0?G.race.vs[G.i-1]:null;const q=G.q;setTimeout(()=>G&&G.q===q&&!G.ans&&playSeq(G.ear?[G.ear,q.voicing]:[q.voicing],1),250)}
  if(G.g==='mod')setTimeout(()=>{},0);
  if(G.g==='cifra'&&!G.race&&st.cmode===2){G.ear=pickVoicing(buildChord(G.q.key,'I'));setTimeout(()=>G&&G.q&&!G.ans&&playSeq([G.ear,G.q.voicing],1),250)}
  if(G.g==='cad'&&G.mode>0)setTimeout(()=>G&&G.q&&!G.ans&&playSeq(G.q.voicings),250);
  clearInterval(timer);timer=setInterval(tick,100);
}
function tick(){if(!G||G.g==='voz')return;if(G.race){const c=$('.chrono');if(c)c.textContent=fmtT(raceT());return}if(G.ans)return;const r=1-(Date.now()-G.t0)/G.lim;const b=$('.tbar i');if(b)b.style.width=Math.max(0,r*100)+'%';if(r<=0)answer(null)}
function renderQ(){
  const t=T(),q=G.q;
  document.documentElement.lang=st.lang;
  let score='',opts='',prompt=t.q[G.g],extra='';
  const kn=`<span class="kn">${t.key} <b class="kpill">${esc(keyName(q.key))}</b></span>`;
  if(G.race&&G.dict){
    const R=G.race,upto=G.ans?G.i+1:G.i,s=Math.max(0,upto-3);
    score=upto?drawScore({key:q.key,vs:R.vs.slice(s,upto),slot:62,sel:G.ans?upto-1-s:null,selCls:'selc'}):`<div class="ear"><button class="big play">${spk()}<span>${t.listen}</span></button></div>`;
    opts=q.opts.map(o=>`<button class="opt" data-o="${o}">${figHTML(o)}</button>`).join('');
  }else if(G.race){
    const R=G.race,s=Math.max(0,G.i-1),e2=Math.min(R.items.length,s+4);
    score=drawScore({key:q.key,vs:R.vs.slice(s,e2),slot:62,sel:G.i-s,selCls:'selc'});
    opts=q.opts.map(o=>`<button class="opt" data-o="${o}">${figHTML(o)}</button>`).join('');
  }else if(G.g==='cifra'){
    score=(st.cmode===2&&!G.ans)?`<div class="ear"><button class="big play">${spk()}<span>${t.listen}</span></button></div>`:drawScore({key:q.key,vs:G.ear?[G.ear,q.voicing]:[q.voicing],slot:70,sel:G.ear?1:null,selCls:'selc'});
    opts=q.opts.map(o=>`<button class="opt" data-o="${o}">${figHTML(o)}</button>`).join('');
  }else if(G.g==='baixo'){
    score=drawScore({key:q.key,vs:[q.voicing],slot:70,hide:G.ans?null:{1:1,2:1,3:1},figs:[figuredBass(q.chord,q.bass,st.cfg.fb)]});
    opts=q.opts.map(o=>`<button class="opt sm" data-o="${esc(o)}">${esc(o)}</button>`).join('');
  }else if(G.g==='cad'){
    const hidden=G.mode===1&&!G.ans;
    score=hidden?`<div class="ear"><button class="big play">${spk()}<span>${t.listen}</span></button></div>`:drawScore({key:q.key,vs:q.voicings,bracket:[q.voicings.length-2,q.voicings.length-1],slot:56});
    opts=q.types.map(o=>`<button class="opt sm" data-o="${o}">${t.cad[o]}</button>`).join('');
  }else if(G.g==='nct'){
    const adv=G.lv>=5;prompt=adv?t.nq2:t.nq1;
    score=drawScore({key:q.key,vs:q.voicings,slot:72,split:{...q.nct,show:!adv||!!G.ans},tap:adv&&!G.ans,sel:G.ans?[q.nct.ci]:G.sel,selCls:'selc'});
    opts=q.types.map(o=>`<button class="opt sm${G.selT===o?' on':''}" data-o="${o}">${t.nct[o]}</button>`).join('');
  }else if(G.g==='voz'){
    prompt=t.vq;
    const vs=q.sol.map((s,i)=>{const n=[s.n[0],G.u[i].t,G.u[i].a,s.n[3]];return {n,m:n.map(x=>x?midiOf(x):null),d:n.map(x=>x?dposOf(x):null)}});
    const cols=vs.map((v,i)=>v.n.map((x,j)=>i===G.selC&&j===G.selVV&&!G.ans?'#e0a91f':''));
    score=drawScore({key:q.key,vs,slot:62,figs:q.chords.map((c,i)=>figuredBass(c,q.sol[i].n[0],st.cfg.fb)),tap:!G.ans,sel:G.ans?null:G.selC,selCls:'selc',cols,hl:G.vozHl});
    extra=`<section class="crow vozc">${[2,1].map(i=>`<button class="vch${G.selVV===i?' on':''}" data-vv="${i}" aria-label="${t.voz[i]}">${t.voz[i][0]}</button>`).join('')}<button class="arr" data-d="1" aria-label="up">▲</button><button class="arr" data-d="-1" aria-label="down">▼</button><button class="chk"${G.ans?' disabled':''}>${t.chk}</button></section>`;
  }else if(G.g==='mod'){
    const adv=G.lv>=5;if(adv)prompt=t.mq2;else prompt=t.mq1;
    score=drawScore({key:q.key,vs:q.voicings,slot:54,tap:adv&&!G.ans,sel:G.ans?[q.piv]:G.sel,selCls:'selc'});
    opts=q.opts.map((k,i)=>`<button class="opt sm${String(G.selT)===String(i)?' on':''}" data-o="${i}">${esc(keyName(k))}</button>`).join('');
  }else{
    const adv=G.lv>=4,vox=G.lv>=7;
    if(adv)prompt=vox?t.cq3:t.cq2;
    const selv=adv?((G.selA||[]).length?G.selA:null):G.sel;
    score=drawScore({key:q.key,vs:q.voicings,slot:58,tap:!G.ans,sel:G.ans?null:selv,hl:G.ans?{at:q.err.at,v:q.err.v}:null});
    opts=q.types.map(o=>`<button class="opt xs${G.selT===o?' on':''}" data-o="${o}">${t.err[o]}</button>`).join('');
    if(adv){const ready=G.selT&&(G.selA||[]).length&&(!vox||(G.selV||[]).length);
      extra=`<section class="crow">${vox?[3,2,1,0].map(i=>`<button class="vch${(G.selV||[]).includes(i)?' on':''}" data-v="${i}" aria-label="${t.voz[i]}">${t.voz[i][0]}</button>`).join(''):''}<button class="chk"${ready&&!G.ans?'':' disabled'}>${t.chk}</button></section>`}
  }
  const trail=G.race?`<div class="trail">${(G.res||[]).slice(-7).map(([tk,ok])=>`<span class="${ok?'tok':'tno'}">${figHTML(tk)}</span>`).join('')}<span class="tq">?</span></div>`:'';
  const cSw=G.g==='cifra'?`<div class="seg cseg">${t.cm.map((m,i)=>`<button data-c="${i}" class="${(st.cmode||0)===i?'on':''}">${m}</button>`).join('')}</div>`:'';
  const modeSw=G.g==='cad'?`<div class="seg">${t.mode.map((m,i)=>`<button data-m="${i}" class="${G.mode===i?'on':''}">${m}</button>`).join('')}</div>`:'';
  $('#app').innerHTML=`
  <header class="bar"><button class="back" aria-label="${t.menu}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
  <div class="bt"><b>${t.g[G.g][0]}</b><small>${t.lv} ${G.lv} · ${G.i+1}/${nq()}</small></div>
  ${G.race?`<div class="pts"><b class="chrono">${fmtT(raceT())}</b><small>${G.pen?'+'+G.pen+' s':t.tm}</small></div>`:`<div class="pts"><b>${G.pts}</b><small>${G.streak>1?t.streak+' ×'+G.streak:t.pts}</small></div>`}${flagSel()}</header>
  <div class="tbar${G.race?' prog':''}${G.g==='voz'?' off':''}"><i style="width:${G.race?Math.round(100*G.i/nq()):G.ans?0:100}%"></i></div>
  <div class="prompt"><span>${prompt}</span>${kn}</div>
  ${cSw}${trail}
  <main class="stage">${score}<button class="play pl2" aria-label="${t.listen}">${spk()}</button></main>
  ${modeSw}
  <section class="opts n${(q.opts||q.types||[]).length} ${G.g}${G.g==='caza'&&q.types.length>6?' c3':''}">${opts}</section>${extra}
  <section class="fb" hidden></section>`;
  bindFlag();
  $('.back').onclick=home;
  document.querySelectorAll('.play').forEach(b=>b.onclick=()=>{if(G.g==='nct')return playNCT(G.q);if(G.g==='voz')return playVoz();const v=G.g==='cad'||G.g==='caza'||G.g==='mod'?G.q.voicings:G.ear?[G.ear,G.q.voicing]:[G.q.voicing];playSeq(v)});
  document.querySelectorAll('.seg button[data-m]').forEach(b=>b.onclick=()=>{G.mode=+b.dataset.m;st.mode=G.mode;save();renderQ()});
  document.querySelectorAll('.cseg button').forEach(b=>b.onclick=()=>{st.cmode=+b.dataset.c;save();start('cifra')});
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(G.ans)return;
    if(G.g==='caza'){G.selT=b.dataset.o;if(G.lv>=4||G.sel==null){renderQ();return}answer(G.selT)}
    else if((G.g==='mod'||G.g==='nct')&&G.lv>=5){G.selT=b.dataset.o;if(G.sel==null){renderQ();return}answer(G.selT)}else answer(b.dataset.o)});
  document.querySelectorAll('.tap').forEach(r=>r.onclick=()=>{if(G.ans)return;const c=+r.dataset.ch;
    if(G.g==='mod'||G.g==='nct'){G.sel=c;if(G.selT!=null)answer(G.selT);else renderQ();return}
    if(G.g==='voz'){G.selC=c;renderQ();return}
    if(G.lv>=4){let A=G.selA||[];if(A.includes(c))A=A.filter(x=>x!==c);else if(A.length===1&&Math.abs(A[0]-c)===1)A=[A[0],c].sort((x,y)=>x-y);else A=[c];G.selA=A;renderQ();return}
    G.sel=c;if(G.selT){answer(G.selT)}else renderQ()});
  document.querySelectorAll('.vch').forEach(b=>b.onclick=()=>{if(G.ans)return;const v=+b.dataset.v;let V=G.selV||[];V=V.includes(v)?V.filter(x=>x!==v):V.concat(v);G.selV=V;renderQ()});
  const ck=$('.chk');if(ck)ck.onclick=()=>G.g==='voz'?vozCheck():answer(G.selT);
  document.querySelectorAll('[data-vv]').forEach(b=>b.onclick=()=>{G.selVV=+b.dataset.vv;renderQ()});
  document.querySelectorAll('.arr').forEach(b=>b.onclick=()=>vozMove(+b.dataset.d));
  if(G.ans){if(G.race)raceFb();else showFb()}
}

function playNCT(q){
  const a=ac();if(!a)return;const d=.9;let t0=a.currentTime+.05;const n=q.nct;
  q.voicings.forEach((v,ci)=>{
    const ms=v.m.filter((m,i)=>!(i===n.v&&ci===n.ci));playNotes(ms,t0,d);
    if(ci===n.ci){const orig=v.n[n.v],f=n.half?[orig,n.note]:[n.note,orig];playNotes([midiOf(f[0])],t0,d/2);playNotes([midiOf(f[1])],t0+d/2,d/2)}
    t0+=d});
}
function playVoz(){const vs=G.q.sol.map((s,i)=>({m:[s.n[0],G.u[i].t,G.u[i].a,s.n[3]].filter(Boolean).map(midiOf)}));playSeq(vs,.9)}
function vozMove(dir){
  if(G.ans)return;const q=G.q,i=G.selC,vo=G.selVV,k=vo===1?'t':'a';
  const c=vozCands(q,i,vo,G.lv);if(!c.length)return;
  const cur=G.u[i][k];let j;
  if(!cur){const ref=k==='a'?(G.u[i].t?midiOf(G.u[i].t)+4:66):(G.u[i].a?midiOf(G.u[i].a)-4:57);j=0;let b=1e9;c.forEach((n,x)=>{const dd=Math.abs(midiOf(n)-ref);if(dd<b){b=dd;j=x}})}
  else{const ix=c.findIndex(n=>n.L===cur.L&&n.a===cur.a&&n.o===cur.o);j=Math.max(0,Math.min(c.length-1,(ix<0?0:ix)+dir))}
  G.u[i][k]=c[j];G.vozHl=null;renderQ();
  const a=ac();if(a)playNotes([midiOf(c[j])],a.currentTime+.02,.5);
}
function vozCheck(){
  const t=T(),q=G.q;G.att++;const errs=checkVoz(q,G.u);
  if(!errs.length){G.ok++;G.streak++;G.pts+=Math.max(40,160-40*(G.att-1));G.ans={ok:true};renderQ();playVoz();return}
  G.streak=0;const e=errs[0];G.vozHl={at:e.at,v:e.v};renderQ();
  const nm=x=>(t.err[x.t]||t.verr[x.t]);
  const lines=errs.slice(0,3).map(x=>`${nm(x)} · ${x.v.map(i=>t.voz[i]).join('/')} · ${x.at.length>1?t.chs:t.ch} ${x.at.map(y=>y+1).join('–')}`).join('<br>');
  const fb=$('.fb');fb.hidden=false;fb.className='fb nof';
  fb.innerHTML=`<div><b>${t.no}</b><small>${lines}${errs.length>3?'<br>…':''}</small></div><div class="fbb"><button class="nx rt">${t.retry}</button><button class="nx sk2">${t.next}</button></div>`;
  $('.rt').onclick=()=>{fb.hidden=true};
  $('.sk2').onclick=()=>{G.i++;nextQ()};
}
function raceFb(){
  document.querySelectorAll('.opt').forEach(b=>{const o=b.dataset.o;if(o===G.q.tok)b.classList.add('good');else if(o===G.ans.o)b.classList.add('bad');b.disabled=true});
}
function spk(){return '<svg viewBox="0 0 24 24" class="spk"><path d="M4 9h4l5-4v14l-5-4H4z" class="f"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>'}
function answer(o){
  if(G.ans)return;const q=G.q;let ok=false;
  if(G.g==='cifra')ok=o===q.tok;
  else if(G.g==='baixo')ok=o===q.correct;
  else if(G.g==='cad')ok=o===q.type;
  else if(G.g==='nct'){const p=[o===q.nct.type,G.lv<5||G.sel===q.nct.ci];G.parts=p;ok=p.every(Boolean)}
  else if(G.g==='mod'){const p=[String(o)===String(q.ans),G.lv<5||G.sel===q.piv];G.parts=p;ok=p.every(Boolean)}
  else if(G.lv>=4){const e=q.err,eq=(a,b)=>a.length===b.length&&[...a].sort().join()===[...b].sort().join();
    const p=[o===e.t,eq(G.selA||[],e.at),G.lv<7||eq(G.selV||[],e.v)];G.parts=p;ok=p.every(Boolean)}
  else ok=o===q.err.t&&q.err.at.includes(G.sel);
  const r=Math.max(0,1-(Date.now()-G.t0)/G.lim);
  G.ans={o,ok,timeout:o===null};
  if(ok){G.ok++;G.streak++;G.pts+=100+Math.round(60*r)+(G.streak>2?20*(G.streak-2):0)}else G.streak=0;
  clearInterval(timer);
  if(G.race){if(!ok)G.pen+=5;timer=setInterval(tick,100);(G.res=G.res||[]).push([q.tok,ok]);renderQ();playSeq([q.voicing],.7);setTimeout(()=>{if(G&&G.race&&G.q===q){G.i++;nextQ()}},ok?650:1600);return}
  renderQ();
  if(G.g==='cifra'||G.g==='baixo')playSeq(G.ear?[G.ear,q.voicing]:[q.voicing],1.1);
  else if(G.g==='caza'){const a=q.err.at;playSeq(a.map(i=>q.voicings[i]),.9)}
  else if(G.g==='mod')playSeq(q.voicings,.8);
  else if(G.g==='nct')playNCT(q);
  else if(G.mode===1)playSeq(q.voicings);
}
function showFb(){
  const t=T(),q=G.q,a=G.ans;let right='',detail='';
  document.querySelectorAll('.opt').forEach(b=>{const o=b.dataset.o;
    const corr=G.g==='cifra'?q.tok:G.g==='baixo'?q.correct:G.g==='cad'?q.type:G.g==='mod'?String(q.ans):G.g==='nct'?q.nct.type:q.err.t;
    if(o===corr)b.classList.add('good');else if(o===a.o)b.classList.add('bad');b.disabled=true});
  if(G.g==='cifra'){right=figHTML(q.tok);detail=q.chord.tones.map(noteName).join(' – ')}
  else if(G.g==='baixo'){right=esc(q.correct);detail=figHTML(q.tok)}
  else if(G.g==='cad'){right=t.cad[q.type];detail=q.prog.map(figHTML).join(' ')}
  else if(G.g==='nct'){const n=q.nct;right=t.nct[n.type];detail=`${t.voz[n.v]} · ${t.ch} ${n.ci+1}`;if(!a.ok&&!a.timeout&&G.lv>=5&&G.parts)detail+=`<br>${(G.parts[0]?'✓ ':'✗ ')+t.pt[0]} · ${(G.parts[1]?'✓ ':'✗ ')+t.pt[1]}`}
  else if(G.g==='voz'){right=t.perfect;detail=q.prog.map(x=>figHTML(x)).join(' ')}
  else if(G.g==='mod'){right=`${esc(keyName(q.key))} → ${esc(keyName(q.keyB))}`;detail=`${t.piv} (${t.ch} ${q.piv+1}): ${figHTML(q.tA,q.key)} = ${figHTML(q.tB,q.keyB)}`;if(!a.ok&&!a.timeout&&G.lv>=5&&G.parts)detail+=`<br>${(G.parts[0]?'✓ ':'✗ ')+t.key.toLowerCase()} · ${(G.parts[1]?'✓ ':'✗ ')+t.piv.toLowerCase()}`}
  else{const e=q.err;const vz=e.v.map(i=>t.voz[i]).join(' / ');
    right=t.err[e.t];detail=`${vz} · ${e.at.length>1?t.chs:t.ch} ${e.at.map(x=>x+1).join('–')}`;
    if(!a.ok&&!a.timeout&&G.lv>=4&&G.parts)detail+=`<br>${G.parts.map((x,i)=>i===2&&G.lv<7?'':(x?'✓ ':'✗ ')+t.pt[i]).filter(Boolean).join(' · ')}`}
  const fb=$('.fb');fb.hidden=false;fb.className='fb '+(a.ok?'okf':'nof');
  fb.innerHTML=`<div><b>${a.ok?t.ok:a.timeout?t.time:t.no}</b> ${a.ok?'':t.was+':'} <span class="r">${right}</span><small>${detail}</small></div><button class="nx">${t.next}</button>`;
  $('.nx').onclick=()=>{G.i++;nextQ()};
}
function end(){
  clearInterval(timer);const t=T();const n=nq();
  const b=st.best[bk()]||(st.best[bk()]={});const prev=b[G.lv];if(prev==null||G.pts>prev){b[G.lv]=G.pts;save()}
  let tl='';
  if(G.race){const tt=Math.round(raceT()*10)/10;const BT=st.bestT||(st.bestT={});const pv=BT[G.lv];const rec=pv==null||tt<pv;if(rec){BT[G.lv]=tt;save()}
    tl=`<p class="pp">${t.tm}: ${fmtT(tt)}${G.pen?` <small>(+${G.pen} s ${t.pen})</small>`:''}</p><p class="bst">${rec&&pv!=null?`<b class="nrec">${t.rec}</b> `:''}${t.btm}: ${fmtT(BT[G.lv])}</p>`}
  const stars=G.ok/n>=.9?3:G.ok/n>=.7?2:G.ok/n>=.4?1:0;
  $('#app').innerHTML=`<header class="bar"><button class="back" aria-label="${t.menu}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="bt"><b>${t.g[G.g][0]}</b><small>${t.lv} ${G.lv}</small></div></header>
  <section class="endc"><div class="stars">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<stars?'on':''}"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>`).join('')}</div>
  <p class="big">${G.ok}/${n} <small>${t.hits}</small></p>${G.race?tl:`<p class="pp">${G.pts} ${t.pts}</p><p class="bst">${t.best}: ${b[G.lv]}</p>`}
  <div class="eb"><button class="again">${t.again}</button>${G.lv<10&&G.ok/n>=.7?`<button class="up">${t.up}</button>`:''}<button class="mn">${t.menu}</button></div></section>`;
  $('.back').onclick=home;$('.mn').onclick=home;$('.again').onclick=()=>start(G.g);
  const u=$('.up');if(u)u.onclick=()=>{st.lv=G.lv+1;save();start(G.g)};
}
document.addEventListener('click',e=>{const m=$('.flagmenu');if(m&&!e.target.closest('.flags'))m.hidden=true});
home();
}
