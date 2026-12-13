/* Crew Company shared script: translations, language toggle, forms, map, style panel. */
/* ---------- Translations ---------- */
const T = {
en:{
 "a11y.skip":"Skip to main content","a11y.pause":"Pause animation","a11y.play":"Play animation",
 "nav.services":"Services","nav.hire":"Hire a crew","nav.work":"Work with us","nav.area":"Where we go","nav.faq":"FAQ",
 "hero.pill":"Willmar, MN · 10+ years · Hablamos español",
 "hero.title":'Whatever we do, we work at it with <span class="hl">all our heart.</span>',
 "hero.lead":"Hardworking crews for turkey barns, beet harvest, detasseling, barn clean-outs, hotel housekeeping, apartment cleaning and moving days across west-central Minnesota. Tell us what you need and when. We bring the crew.",
 "hero.or":"call or text · 7 days a week",
 "door1.k":"For farms, businesses & homeowners","door1.t":"I need a crew","door1.p":"Short-term or long-term. We come to you. Call today, crew on site in hours.",
 "door2.k":"For workers · Para trabajadores","door2.t":"Join our crews · Únete","door2.p":"Steady work across west-central Minnesota, all year. Email us, in English or Spanish.",
 "cta.t":"Need a crew this week?","cta.p":"Call, text, or send a two-minute request. We can have a crew out in hours.","cta.b1":"Request a crew","cta.b2":"Call (320) 262-3510",
 "hp.eyebrow":"Hire a crew","hp.title":"Tell us the job. We bring the crew.","hp.sub":"Farms, hotels, apartment managers, offices, property owners. Short-term or long-term, across west-central Minnesota.",
 "wp.eyebrow":"Work with us · Trabaja con nosotros","wp.title":"Join a crew that works all year.","wp.sub":"Turkey barns, harvest, cleaning and general labor across west-central Minnesota. Email us today.",
 "hfq.1q":"Do you handle payroll, taxes and insurance for the crew?","hfq.1a":"Yes. The crew works for Crew Company. You get one invoice and approve the hours.",
 "hfq.2q":"Can you take a small job?","hfq.2a":"Yes. Two people for one afternoon is fine. So is a twelve-person harvest team for a month.",
 "hfq.3q":"Do you come to farms outside Willmar?","hfq.3a":"Every day. Our crews drive across west-central Minnesota, and farther for the right job.",
 "season.eyebrow":"Crew calendar","season.title":"What's hiring and bookable right now.","season.sub":"Farms book early for the busy months. Workers: the highlighted month is what we're staffing today.",
 "season.allyear":"All year: turkey barn caretaking, residential & commercial cleaning, handyman and general labor.",
 "st.1":"years serving west-central Minnesota","st.2":"business day to hear back from us","st.3":"not days, to get a crew out to you","st.4":"languages, one phone number. English & español",
 "svc.eyebrow":"What we do","svc.title":'The dirty, heavy, urgent jobs. <span style="color:var(--accent)">Done.</span>',"svc.sub":"Crews sized to the job, from two people for a day to a full harvest team for the season.",
 "s1.t":"Farm, field & livestock crews","s1.d":"Our specialty. Turkey caretaking (chores, stuffing, loading, moving, mortality removal), pig loading, rock picking, corn detasseling, vegetable and sugar beet harvest, weeding.",
 "s1.a":"Turkey barns","s1.b":"Beet harvest","s1.c":"Detasseling","s1.e":"Rock picking","s1.f":"Pig loading",
 "s2.t":"Barn clean-outs","s2.d":"Manure removal, deep barn clean-outs between flocks, hay and bedding cleanup, general barn maintenance.",
 "s3.t":"Residential & commercial cleaning","s3.d":"Homes, offices, hotel housekeeping and apartment turnovers: floor care, carpet shampoo, kitchens, restrooms, lobbies and common areas.",
 "s4.t":"Handyman & general labor","s4.d":"Light construction help, moving days, property maintenance, yard work.",
 "s5.t":"Seasonal harvest teams","s5.d":"Book your detasseling or beet-harvest crew ahead of the season and lock in the dates.",
 "s6.t":"We travel to you","s6.d":"Based in Willmar. Crews drive out across west-central Minnesota and beyond for the right job.",
 "hire.eyebrow":"For farms & businesses","hire.title":"Request a crew in three steps.","hire.sub":"No contracts to read, no portal to log into. Just tell us the job.",
 "h1.t":"Call, text, or send the form","h1.d":"Tell us the work, the location and the dates. Two minutes.",
 "h2.t":"Quote the same day","h2.d":"A clear hourly or per-job rate before anyone shows up. No surprises.",
 "h3.t":"Crew on site","h3.d":"Often within hours. Experienced, led by a crew lead who speaks English and Spanish. You approve the hours.",
 "hc.1":"Short-term or long-term","hc.2":"Same-day for urgent jobs","hc.3":"Free replacement if a worker doesn't fit","hc.4":"Fair, competitive rates",
 "hf.t":"Request a crew","hf.note":"Five fields. We'll reply with a quote within one business day, usually faster.",
 "f.name":"Your name","f.phone":"Phone","f.biz":"Farm or business & town","f.bizph":"e.g. Johnson Turkey Farm, Atwater","f.work":"What work?","f.when":"When, and for how long?","f.whenph":"e.g. next Monday, 3 people, 2 weeks",
 "w.o1":"Turkey / livestock crew","w.o2":"Harvest or field crew","w.o3":"Barn clean-out","w.o4":"Cleaning (home / office / hotel / apartment)","w.o5":"Handyman / general labor / moving","w.o6":"Something else","w.o7":"Anything available",
 "f.sendText":"Send by text","f.sendMail":"Send by email","f.open":"Opens your messages or email app with the request ready to send. Nothing is stored on this site.",
 "t.1":"Insured","t.2":"Workers' comp","t.3":"W-2 crews","t.4":"Biosecurity-aware on livestock sites","t.5":"Bilingual crew leads",
 "wk.eyebrow":"For workers · Para trabajadores","wk.title":"Steady work. Straight answers. Paid on time.","wk.sub":"We staff real jobs across west-central Minnesota, all year. You don't need a resume. You need to show up and work hard.",
 "k1.t":"No resume, no experience required for most crews","k1.d":"We train you on the job. Experience in barns or harvest is a plus.",
 "k2.t":"Paid every week","k2.d":"Clear hours, clear pay. Ask us about pay day and how you get paid.",
 "k3.t":"Spanish-speaking crew leads","k3.d":"Hablamos español. Everything explained in your language.",
 "k4.t":"Rides to far job sites","k4.d":"Crews often travel together. Tell us where you live and we'll work it out.",
 "kc.1":"Turkey barns","kc.2":"Harvest","kc.3":"Cleaning","kc.4":"Barn clean-out","kc.5":"General labor","kc.6":"Refer a friend",
 "wf.t":"Apply in 60 seconds","wf.note":"No resume. We'll email you back.","f.town":"Town","f.townph":"e.g. Willmar","f.lang":"Language","f.both":"Both / Ambos","f.wantwork":"What work do you want?",
 "f.applyText":"Apply by text","f.applyWa":"Apply on WhatsApp","f.open2":"Opens your email app with your info ready to send. Or email us directly: crewcollc@gmail.com.",
 "rv.eyebrow":"What clients say","rv.title":"Trusted since the beginning.","rv.sub":"Long-standing relationships with farms and businesses who have used us for years.","rv.sample":"Sample · replace with real review",
 "ar.eyebrow":"Where we go","ar.title":"Based in Willmar. Working across west-central Minnesota.","ar.sub":"Our crews drive out every day, as far as Marshall, Alexandria and St. Cloud. If your job is farther, ask. For the right work we travel.","ar.addr":"1300 US Highway 12, Willmar, MN 56201","ar.radius":"About 90 miles out, Marshall to Alexandria. Farther on request.",
 "fq.eyebrow":"Questions","fq.title":"Straight answers.",
 "fq.1q":"How fast can you get a crew to my farm?","fq.1a":"Hours, not days. Call us and in most cases a crew is on your site the same day.",
 "fq.2q":"What does it cost?","fq.2a":"It depends on the work, the crew size and how long. We quote clearly before anyone shows up, by the hour or by the job.",
 "fq.3q":"Are your workers your employees?","fq.3a":"Yes. Crew Company employs, pays and insures the crew. You get one invoice.",
 "fq.4q":"Do I need a resume to work with you?","fq.4a":"No. Email us your name, your town and the kind of work you want. We'll reply and set up a quick conversation.",
 "fq.5q":"¿Hablan español?","fq.5a":"Sí. Nuestros líderes de cuadrilla hablan español y todo el sitio está disponible en español con el botón ES.",
 "ft.tag":"Reliable crews for farms, businesses and homes across west-central Minnesota for over 10 years.","ft.contact":"Contact","ft.text":"Text us","ft.svc":"Services","ft.links":"Company","ft.eoe":"Equal opportunity employer · No soliciting · Accessibility: WCAG 2.2 AA",
 "sc.cta":"Request this crew",
 "sc.handy.k":"Handyman & general labor","sc.handy.t":"Moving days, yard work, the odd jobs.","sc.handy.d":"Light construction help, moving assistance, property maintenance, weeding and yard cleanup. Two hands or ten, for an afternoon or a week.",
 "sc.turkey.k":"Farm & livestock","sc.turkey.t":"Turkey barns, every day of the year.","sc.turkey.d":"Chores, stuffing, loading, moving birds, mortality removal. Our crews know barns, biosecurity and how to move through a flock without stressing it.",
 "sc.beets.k":"Harvest crews","sc.beets.t":"Beet harvest, detasseling, rock picking.","sc.beets.d":"Seasonal teams sized to your acres. Book the dates ahead and the same crew shows up at the same gate every morning.",
 "sc.hotel.k":"Hotel & apartment cleaning","sc.hotel.t":"Rooms turned, units ready, on time.","sc.hotel.d":"Hotel housekeeping, apartment turnovers, offices and homes: beds, floors, kitchens, restrooms and common areas, done to a checklist.",
 "sc.barn.k":"Barn clean-outs","sc.barn.t":"Between flocks, we clear it out.","sc.barn.d":"Manure and litter removal, deep clean-outs, hay and bedding cleanup, so the barn is ready for the next flock on schedule.",
 "mb.call":"Call","mb.text":"Text","rv.src":"Google review","rv.g":"rated on Google by the people we've worked for","rv.more":"Read all reviews on Google","map.hub":"Willmar · home base","map.ring":"About 90 miles out","mb.mail":"Apply by email","f.email":"Email","f.applyMail":"Apply by email","f.subj2":"Job application","wp.or":"email us · we reply within one business day",
 "motto.t":"Whatever we do, we work at it with all our heart.","motto.s":"That's the standard on every farm, every barn, every job.",
 "f.hello":"Hi Crew Company, this is","f.req":"I need a crew:","f.at":"at","f.when2":"When:","f.apply":"I'm looking for work.","f.town2":"Town:","f.lang2":"Language:","f.wantwork2":"Work wanted:","f.subj":"Crew request",
 "months":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
 "season":[["Barn clean-outs","Hotel housekeeping"],["Barn clean-outs","Apartment cleaning"],["Spring deep cleaning","Barn prep"],["Rock picking","Spring cleanup"],["Rock picking","Planting help","Yard work"],["Weeding","Vegetable crews"],["Corn detasseling","Weeding"],["Detasseling","Vegetable harvest"],["Vegetable harvest","Beet harvest starts"],["Sugar beet harvest","Fall cleanup"],["Barn clean-outs","Holiday cleaning"],["Barn clean-outs","Hotel housekeeping"]],
 "peak":{6:"Peak",9:"Peak"},
},
es:{
 "a11y.skip":"Saltar al contenido principal","a11y.pause":"Pausar animación","a11y.play":"Reanudar animación",
 "nav.services":"Servicios","nav.hire":"Contratar cuadrilla","nav.work":"Trabaja con nosotros","nav.area":"Dónde vamos","nav.faq":"Preguntas",
 "hero.pill":"Willmar, MN · Más de 10 años · We speak English",
 "hero.title":'Todo lo que hacemos, lo hacemos <span class="hl">de todo corazón.</span>',
 "hero.lead":"Cuadrillas trabajadoras para granjas de pavos, cosecha de betabel, despanoje, limpieza de graneros, limpieza de hoteles, limpieza de apartamentos y mudanzas en el centro-oeste de Minnesota. Dinos qué necesitas y cuándo. Nosotros ponemos la cuadrilla.",
 "hero.or":"llama o manda texto · 7 días a la semana",
 "door1.k":"Para granjas, negocios y hogares","door1.t":"Necesito una cuadrilla","door1.p":"Corto o largo plazo. Vamos a donde estés. Llama hoy, cuadrilla en tu sitio en horas.",
 "door2.k":"Para trabajadores · For workers","door2.t":"Únete a nuestras cuadrillas · Join","door2.p":"Trabajo estable en el centro-oeste de Minnesota, todo el año. Escríbenos por correo, en español o inglés.",
 "cta.t":"¿Necesitas una cuadrilla esta semana?","cta.p":"Llama, manda texto o envía una solicitud de dos minutos. Podemos mandar una cuadrilla en horas.","cta.b1":"Pedir una cuadrilla","cta.b2":"Llamar (320) 262-3510",
 "hp.eyebrow":"Contratar cuadrilla","hp.title":"Dinos el trabajo. Nosotros ponemos la cuadrilla.","hp.sub":"Granjas, hoteles, administradores de apartamentos, oficinas, propietarios. Corto o largo plazo, en todo el centro-oeste de Minnesota.",
 "wp.eyebrow":"Trabaja con nosotros · Work with us","wp.title":"Únete a una cuadrilla que trabaja todo el año.","wp.sub":"Granjas de pavos, cosecha, limpieza y labor general en el centro-oeste de Minnesota. Escríbenos hoy.",
 "hfq.1q":"¿Ustedes manejan la nómina, impuestos y seguro de la cuadrilla?","hfq.1a":"Sí. La cuadrilla trabaja para Crew Company. Tú recibes una sola factura y apruebas las horas.",
 "hfq.2q":"¿Aceptan trabajos pequeños?","hfq.2a":"Sí. Dos personas por una tarde está bien. También un equipo de doce para la cosecha por un mes.",
 "hfq.3q":"¿Van a granjas fuera de Willmar?","hfq.3a":"Todos los días. Nuestras cuadrillas recorren el centro-oeste de Minnesota, y más lejos para el trabajo correcto.",
 "season.eyebrow":"Calendario de cuadrillas","season.title":"Qué se está contratando y reservando ahora mismo.","season.sub":"Las granjas reservan temprano para los meses fuertes. Trabajadores: el mes marcado es lo que estamos contratando hoy.",
 "season.allyear":"Todo el año: cuidado de granjas de pavos, limpieza residencial y comercial, mantenimiento y labor general.",
 "st.1":"años sirviendo al centro-oeste de Minnesota","st.2":"día hábil para recibir respuesta","st.3":"no días, para mandarte una cuadrilla","st.4":"idiomas, un solo número. Español e inglés",
 "svc.eyebrow":"Lo que hacemos","svc.title":'Los trabajos sucios, pesados y urgentes. <span style="color:var(--accent)">Hechos.</span>',"svc.sub":"Cuadrillas del tamaño del trabajo: desde dos personas por un día hasta un equipo completo de cosecha por la temporada.",
 "s1.t":"Cuadrillas de granja, campo y ganado","s1.d":"Nuestra especialidad. Cuidado de pavos (quehaceres, llenado, carga, traslado, retiro de mortalidad), carga de cerdos, recolección de piedras, despanoje de maíz, cosecha de verduras y betabel, deshierbe.",
 "s1.a":"Granjas de pavos","s1.b":"Cosecha de betabel","s1.c":"Despanoje","s1.e":"Piedras","s1.f":"Carga de cerdos",
 "s2.t":"Limpieza de graneros","s2.d":"Retiro de estiércol, limpieza profunda entre parvadas, limpieza de heno y cama, mantenimiento general del granero.",
 "s3.t":"Limpieza residencial y comercial","s3.d":"Casas, oficinas, limpieza de hoteles y de apartamentos: pisos, lavado de alfombras, cocinas, baños, lobbies y áreas comunes.",
 "s4.t":"Mantenimiento y labor general","s4.d":"Ayuda en construcción ligera, mudanzas, mantenimiento de propiedades, jardinería.",
 "s5.t":"Equipos de cosecha por temporada","s5.d":"Reserva tu cuadrilla de despanoje o cosecha de betabel antes de la temporada y asegura las fechas.",
 "s6.t":"Vamos a donde estés","s6.d":"Con base en Willmar. Las cuadrillas viajan por todo el centro-oeste de Minnesota y más lejos para el trabajo correcto.",
 "hire.eyebrow":"Para granjas y negocios","hire.title":"Pide una cuadrilla en tres pasos.","hire.sub":"Sin contratos largos ni portales. Solo dinos el trabajo.",
 "h1.t":"Llama, manda texto o llena el formulario","h1.d":"Dinos el trabajo, el lugar y las fechas. Dos minutos.",
 "h2.t":"Cotización el mismo día","h2.d":"Una tarifa clara por hora o por trabajo antes de que llegue alguien. Sin sorpresas.",
 "h3.t":"Cuadrilla en tu sitio","h3.d":"Muchas veces en cuestión de horas. Con experiencia, dirigida por un líder que habla español e inglés. Tú apruebas las horas.",
 "hc.1":"Corto o largo plazo","hc.2":"Mismo día para urgencias","hc.3":"Reemplazo gratis si un trabajador no encaja","hc.4":"Tarifas justas y competitivas",
 "hf.t":"Pide una cuadrilla","hf.note":"Cinco campos. Te respondemos con cotización en un día hábil, normalmente más rápido.",
 "f.name":"Tu nombre","f.phone":"Teléfono","f.biz":"Granja o negocio y pueblo","f.bizph":"ej. Granja Johnson, Atwater","f.work":"¿Qué trabajo?","f.when":"¿Cuándo y por cuánto tiempo?","f.whenph":"ej. el lunes, 3 personas, 2 semanas",
 "w.o1":"Cuadrilla de pavos / ganado","w.o2":"Cosecha o campo","w.o3":"Limpieza de granero","w.o4":"Limpieza (casa / oficina / hotel / apartamento)","w.o5":"Mantenimiento / labor general / mudanza","w.o6":"Otra cosa","w.o7":"Lo que haya",
 "f.sendText":"Enviar por texto","f.sendMail":"Enviar por correo","f.open":"Abre tu app de mensajes o correo con la solicitud lista. Este sitio no guarda nada.",
 "t.1":"Asegurados","t.2":"Compensación laboral","t.3":"Cuadrillas W-2","t.4":"Bioseguridad en sitios de ganado","t.5":"Líderes bilingües",
 "wk.eyebrow":"Para trabajadores · For workers","wk.title":"Trabajo estable. Respuestas claras. Pago a tiempo.","wk.sub":"Tenemos trabajos reales en todo el centro-oeste de Minnesota, todo el año. No necesitas currículum. Necesitas llegar y trabajar duro.",
 "k1.t":"Sin currículum ni experiencia para la mayoría de las cuadrillas","k1.d":"Te entrenamos en el trabajo. Experiencia en granjas o cosecha es un plus.",
 "k2.t":"Pago cada semana","k2.d":"Horas claras, pago claro. Pregúntanos por el día de pago y cómo se paga.",
 "k3.t":"Líderes de cuadrilla que hablan español","k3.d":"Todo explicado en tu idioma.",
 "k4.t":"Transporte a sitios lejanos","k4.d":"Las cuadrillas suelen viajar juntas. Dinos dónde vives y lo resolvemos.",
 "kc.1":"Granjas de pavos","kc.2":"Cosecha","kc.3":"Limpieza","kc.4":"Graneros","kc.5":"Labor general","kc.6":"Recomienda a un amigo",
 "wf.t":"Aplica en 60 segundos","wf.note":"Sin currículum. Te respondemos por correo.","f.town":"Pueblo","f.townph":"ej. Willmar","f.lang":"Idioma","f.both":"Ambos / Both","f.wantwork":"¿Qué trabajo quieres?",
 "f.applyText":"Aplicar por texto","f.applyWa":"Aplicar por WhatsApp","f.open2":"Abre tu app de correo con tu información lista. O escríbenos directo: crewcollc@gmail.com.",
 "rv.eyebrow":"Lo que dicen los clientes","rv.title":"De confianza desde el principio.","rv.sub":"Relaciones de años con granjas y negocios que nos usan una y otra vez.","rv.sample":"Ejemplo · reemplazar con reseña real",
 "ar.eyebrow":"Dónde vamos","ar.title":"Con base en Willmar. Trabajando en todo el centro-oeste de Minnesota.","ar.sub":"Nuestras cuadrillas salen todos los días, hasta Marshall, Alexandria y St. Cloud. Si tu trabajo está más lejos, pregunta. Para el trabajo correcto, viajamos.","ar.addr":"1300 US Highway 12, Willmar, MN 56201","ar.radius":"Unas 90 millas a la redonda, de Marshall a Alexandria. Más lejos bajo pedido.",
 "fq.eyebrow":"Preguntas","fq.title":"Respuestas directas.",
 "fq.1q":"¿Qué tan rápido pueden llegar a mi granja?","fq.1a":"Horas, no días. Llámanos y en la mayoría de los casos la cuadrilla está en tu sitio el mismo día.",
 "fq.2q":"¿Cuánto cuesta?","fq.2a":"Depende del trabajo, el tamaño de la cuadrilla y la duración. Cotizamos claro antes de que llegue alguien, por hora o por trabajo.",
 "fq.3q":"¿Los trabajadores son sus empleados?","fq.3a":"Sí. Crew Company emplea, paga y asegura a la cuadrilla. Tú recibes una sola factura.",
 "fq.4q":"¿Necesito currículum para trabajar con ustedes?","fq.4a":"No. Escríbenos por correo con tu nombre, tu pueblo y el tipo de trabajo que quieres. Te respondemos y armamos una plática rápida.",
 "fq.5q":"Do you speak English?","fq.5a":"Yes. Our crew leads speak English and the whole site is available in English with the EN button.",
 "ft.tag":"Cuadrillas confiables para granjas, negocios y hogares en el centro-oeste de Minnesota desde hace más de 10 años.","ft.contact":"Contacto","ft.text":"Mándanos texto","ft.svc":"Servicios","ft.links":"Empresa","ft.eoe":"Empleador con igualdad de oportunidades · No se aceptan vendedores · Accesibilidad: WCAG 2.2 AA",
 "sc.cta":"Pedir esta cuadrilla",
 "sc.handy.k":"Mantenimiento y labor general","sc.handy.t":"Mudanzas, jardín y los trabajos sueltos.","sc.handy.d":"Ayuda en construcción ligera, mudanzas, mantenimiento de propiedades, deshierbe y limpieza de jardín. Dos manos o diez, por una tarde o una semana.",
 "sc.turkey.k":"Granja y ganado","sc.turkey.t":"Granjas de pavos, todos los días del año.","sc.turkey.d":"Quehaceres, llenado, carga, traslado de aves, retiro de mortalidad. Nuestras cuadrillas conocen los graneros, la bioseguridad y cómo moverse entre la parvada sin estresarla.",
 "sc.beets.k":"Cuadrillas de cosecha","sc.beets.t":"Cosecha de betabel, despanoje, recoger piedras.","sc.beets.d":"Equipos de temporada del tamaño de tus acres. Reserva las fechas y la misma cuadrilla llega a la misma puerta cada mañana.",
 "sc.hotel.k":"Limpieza de hoteles y apartamentos","sc.hotel.t":"Cuartos listos, unidades listas, a tiempo.","sc.hotel.d":"Limpieza de hoteles, entregas de apartamentos, oficinas y casas: camas, pisos, cocinas, baños y áreas comunes, con lista de verificación.",
 "sc.barn.k":"Limpieza de graneros","sc.barn.t":"Entre parvadas, lo dejamos limpio.","sc.barn.d":"Retiro de estiércol y cama, limpieza profunda, heno y cama, para que el granero esté listo para la siguiente parvada a tiempo.",
 "mb.call":"Llamar","mb.text":"Texto","rv.src":"Reseña de Google","rv.g":"calificación en Google de la gente para la que hemos trabajado","rv.more":"Ver todas las reseñas en Google","map.hub":"Willmar · nuestra base","map.ring":"Unas 90 millas a la redonda","mb.mail":"Aplicar por correo","f.email":"Correo electrónico","f.applyMail":"Aplicar por correo","f.subj2":"Solicitud de trabajo","wp.or":"escríbenos · respondemos en un día hábil",
 "motto.t":"Todo lo que hacemos, lo hacemos de todo corazón.","motto.s":"Ese es el estándar en cada granja, cada granero, cada trabajo.",
 "f.hello":"Hola Crew Company, soy","f.req":"Necesito una cuadrilla:","f.at":"en","f.when2":"Cuándo:","f.apply":"Busco trabajo.","f.town2":"Pueblo:","f.lang2":"Idioma:","f.wantwork2":"Trabajo:","f.subj":"Solicitud de cuadrilla",
 "months":["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],
 "season":[["Limpieza de graneros","Limpieza de hoteles"],["Limpieza de graneros","Limpieza de apartamentos"],["Limpieza de primavera","Preparar graneros"],["Recoger piedras","Limpieza de primavera"],["Recoger piedras","Siembra","Jardinería"],["Deshierbe","Verduras"],["Despanoje de maíz","Deshierbe"],["Despanoje","Cosecha de verduras"],["Cosecha de verduras","Empieza el betabel"],["Cosecha de betabel","Limpieza de otoño"],["Limpieza de graneros","Limpieza navideña"],["Limpieza de graneros","Limpieza de hoteles"]],
 "peak":{6:"Pico",9:"Pico"},
}};
let lang = localStorage.getItem('cc-lang') || 'en';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
function applyLang(){
  const d = T[lang];
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (d[k] != null) el.textContent = d[k]; });
  $$('[data-i18n-html]').forEach(el => { const k = el.dataset.i18nHtml; if (d[k] != null) el.innerHTML = d[k]; });
  $$('[data-i18n-ph]').forEach(el => { const k = el.dataset.i18nPh; if (d[k] != null) el.placeholder = d[k]; });
  const b = $('#langBtn'); b.textContent = lang === 'en' ? 'ES' : 'EN';
  b.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
  if (/(^\/$|index\.html$)/.test(location.pathname)) document.title = lang === 'en' ? 'Crew Company · Reliable crews in west-central Minnesota' : 'Crew Company · Cuadrillas confiables en el centro-oeste de Minnesota';
  if ($("#months")) buildMonths();
  $$("nav a").forEach(a => a.removeAttribute("aria-current"));
  const here = location.pathname.split("/").pop() || "index.html"; $$("nav a").forEach(a => { if ((a.getAttribute("href")||"").split("#")[0] === here) a.setAttribute("aria-current","page"); });
  const mb = $('#motionBtn'); if (mb) mb.querySelector('[data-i18n]').textContent = mb.getAttribute('aria-pressed') === 'true' ? d['a11y.play'] : d['a11y.pause'];
}
$('#langBtn').addEventListener('click', () => { lang = lang === 'en' ? 'es' : 'en'; localStorage.setItem('cc-lang', lang); applyLang(); });

function buildMonths(){
  const d = T[lang], now = new Date().getMonth(), wrap = $('#months'); wrap.innerHTML = '';
  d.months.forEach((m, i) => {
    const el = document.createElement('div'); el.className = 'm' + (i === now ? ' now' : '') + (d.peak[i] ? ' peak' : ''); el.setAttribute('role','listitem');
    el.innerHTML = `<b>${m}</b>` + d.season[i].map(s => `<span>${s}</span>`).join('') + (d.peak[i] ? `<span class="pk">▲ ${d.peak[i]}</span>` : '');
    wrap.appendChild(el);
  });
}
if ($('#yr')) $('#yr').textContent = new Date().getFullYear();

/* ---------- Forms: open sms / mail / WhatsApp with the request prefilled ---------- */
const PHONE = '13202623510', MAIL = 'crewcollc@gmail.com';
function v(id){ return ($('#'+id).value || '').trim(); }
$('#hireForm')?.addEventListener('submit', e => {
  e.preventDefault(); const d = T[lang], act = e.submitter?.dataset.act || 'sms';
  const sel = $('#hWork'); const work = sel.options[sel.selectedIndex].text;
  const msg = `${d['f.hello']} ${v('hName')} (${v('hPhone')}). ${d['f.req']} ${work} ${d['f.at']} ${v('hBiz')}. ${d['f.when2']} ${v('hWhen')}`;
  if (act === 'mail') location.href = `mailto:${MAIL}?subject=${encodeURIComponent(d['f.subj'])}&body=${encodeURIComponent(msg)}`;
  else location.href = `sms:+${PHONE}?&body=${encodeURIComponent(msg)}`;
});
$('#workForm')?.addEventListener('submit', e => {
  e.preventDefault(); const d = T[lang];
  const sel = $('#wWork'); const work = sel.options[sel.selectedIndex].text; const lg = $('#wLang').value;
  const msg = `${d['f.hello']} ${v('wName')} (${v('wEmail')}). ${d['f.apply']} ${d['f.town2']} ${v('wTown')}. ${d['f.lang2']} ${lg}. ${d['f.wantwork2']} ${work}`;
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent(d['f.subj2'])}&body=${encodeURIComponent(msg)}`;
});


/* ---------- Look (font B + campo palette are final) ---------- */
const root = document.documentElement; root.dataset.font = 'b'; root.dataset.theme = 'campo';
const qp = new URLSearchParams(location.search); if (qp.get('lang')) lang = qp.get('lang');
applyLang();

/* ---------- Scroll: reveal sections, count-up stats, hero parallax ---------- */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = $$('.page h2, .page .sub, .page .eyebrow, .motto, .stat, .tile, .q, .item, .form, .map, .towns, .faq details, .cta, .trust span, .chips');
  targets.forEach(el => { el.classList.add('reveal'); const sib = [...el.parentElement.children].indexOf(el); el.style.setProperty('--d', `${Math.min(sib, 8) * 70}ms`); });
  if (reduceMotion || !('IntersectionObserver' in window)) { targets.forEach(el => el.classList.add('in')); }
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    targets.forEach(el => io.observe(el));
    const mo = new MutationObserver(() => $$('.m:not(.reveal)').forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--d', `${i * 45}ms`); io.observe(el); }));
    if ($('#months')) mo.observe($('#months'), { childList: true });
  }
  const nums = $$('.stat .n').filter(n => /^\d/.test(n.textContent.trim()));
  nums.forEach(n => { const m = n.innerHTML.match(/^(\d+)/); if (m) { n.dataset.target = m[1]; n.dataset.tpl = n.innerHTML.replace(/^\d+/, '§'); } });
  const countUp = n => { const end = +n.dataset.target, t0 = performance.now(), dur = 900; const tick = now => { const k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3))); n.innerHTML = n.dataset.tpl.replace('§', v); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
  if (!reduceMotion && 'IntersectionObserver' in window) { const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); } }), { threshold: .6 }); nums.forEach(n => io2.observe(n)); }
  const heroWrap = $('.hero .wrap');
  if (heroWrap && !reduceMotion) {
    const onScroll = () => { const y = Math.min(scrollY, 900); window.fieldScroll = y; if (innerWidth <= 900) { heroWrap.style.transform = ''; heroWrap.style.opacity = ''; return; } heroWrap.style.transform = `translateY(${y * .18}px)`; heroWrap.style.opacity = String(Math.max(0, 1 - y / 700)); };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  }
})();

/* ---------- Service-area map (Leaflet + CARTO tiles) ---------- */
(() => {
  const el = $('#map'); if (!el || !window.L) return;
  const hub = [45.1219, -95.0433];
  const towns = [["Spicer",45.2330,-94.9400],["New London",45.3011,-94.9442],["Atwater",45.1388,-94.7780],["Litchfield",45.1272,-94.5280],["Paynesville",45.3805,-94.7119],["Benson",45.3150,-95.6000],["Olivia",44.7763,-94.9897],["Montevideo",44.9486,-95.7236],["Hutchinson",44.8877,-94.3697],["Glenwood",45.6500,-95.3897],["Morris",45.5861,-95.9139],["Sauk Centre",45.7375,-94.9522],["Alexandria",45.8852,-95.3775],["St. Cloud",45.5579,-94.1632],["Redwood Falls",44.5394,-95.1169],["Marshall",44.4469,-95.7881],["Granite Falls",44.8097,-95.5456],["Glencoe",44.7691,-94.1516],["Fergus Falls",46.2830,-96.0776]];
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#E85D1F';
  const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#1F4D3A';
  const map = L.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView(hub, 8);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
  const ring = L.circle(hub, { radius: 145000, color: accent, weight: 2, dashArray: '6 8', fillColor: accent, fillOpacity: .08 }).addTo(map);
  L.circle(hub, { radius: 80000, color: accent, weight: 1, dashArray: '3 6', fill: false, opacity: .6 }).addTo(map);
  towns.forEach(([name, lat, lng]) => { L.circleMarker([lat, lng], { radius: 5, color: '#fff', weight: 2, fillColor: primary, fillOpacity: 1 }).addTo(map).bindTooltip(name, { permanent: true, direction: 'right', offset: [6, 0], className: 'town-label' }); });
  L.circleMarker(hub, { radius: 9, color: '#fff', weight: 3, fillColor: accent, fillOpacity: 1 }).addTo(map).bindTooltip('Willmar', { permanent: true, direction: 'right', offset: [8, 0], className: 'town-label hub-label' });
  map.fitBounds(ring.getBounds().pad(.04));
  window.fieldMapResize = () => map.invalidateSize();
  addEventListener('resize', () => map.invalidateSize());
})();

/* ---------- Mobile menu ---------- */
(() => {
  const btn = $('#menuBtn'), nav = $('#mainNav'); if (!btn || !nav) return;
  const set = o => { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
})();

/* ---------- Layered photo hero: parallax on scroll + mouse ---------- */
(() => {
  const hero = $('.hero-photo, .subhero-photo'); if (!hero) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches; if (reduceMotion) return;
  const layers = [...hero.querySelectorAll('.layer')].map(el => ({ el, depth: +el.dataset.depth || 0 }));
  let mx = 0, my = 0, tx = 0, ty = 0, raf = 0;
  const render = () => {
    raf = 0; tx += (mx - tx) * .08; ty += (my - ty) * .08;
    const sc = Math.min(scrollY, 900), narrow = innerWidth <= 900;
    layers.forEach(({ el, depth }) => {
      const x = narrow ? 0 : tx * depth * 28, y = sc * depth * .28 + (narrow ? 0 : ty * depth * 16);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${1 + depth * .04})`;
    });
    if (Math.abs(mx - tx) > .002 || Math.abs(my - ty) > .002) raf = requestAnimationFrame(render);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(render); };
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; kick(); }, { passive: true });
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); kick();
})();
