const LOGIN = 'itoitz15';
const $ = (selector) => document.querySelector(selector);
const translations = {
  en: {
    navWork:'Work', navStack:'Capabilities', navGithub:'GitHub', navContact:'Contact', status:'BUILDING PRODUCTS',
    intro:'Hello, Iâ€™m Carlos.', heroTitle:'I turn ideas<br>into <em>real software.</em>',
    heroLead:'I design and build applications, business systems, and intelligent tools. I focus on practical solutions that solve real problems, work reliably, and grow with their users.',
    tagAI:'Applied AI', tagAutomation:'Automation', heroExplore:'Explore my work', heroGithub:'View GitHub',
    foot1:'<b>01</b> IDEA â†’ PRODUCT', foot2:'<b>02</b> DESIGN â†’ BUILD', foot3:'<b>03</b> TEST â†’ IMPROVE',
    projectsOverline:'01 / SELECTED WORK', projectsTitle:'Products with<br><em>purpose.</em>',
    projectsIntro:'Three products at the center of my work: business software, restaurant technology, and AI-assisted audiovisual creation.',
    inDevelopment:'IN DEVELOPMENT', skyMarketType:'BUSINESS MANAGEMENT Â· POS',
    skyMarketDesc:'A point-of-sale and business management system connecting sales, cash operations, inventory, receipts, and administration.',
    skyGourmedType:'RESTAURANT OPERATIONS', skyGourmedDesc:'Restaurant management connecting menu items, recipes, kitchen ingredients, purchasing, tables, and inventory movements.',
    ingredients:'Ingredients', operations:'Operations', opencodeType:'AI-ASSISTED AUDIOVISUAL STUDIO',
    opencodeDesc:'An evolving creative workspace for conversational direction, reference analysis, storyboards, video composition, and multimedia workflows.',
    viewOverview:'View project overview',
    projectNote:'The public repositories document each product and its technical direction. Application implementation remains in private development workspaces.',
    stackOverline:'02 / TOOLS & APPROACH', stackTitle:'Technology<br>in service of<br><em>ideas.</em>',
    stackIntro:'My approach combines application engineering, business logic, service integration, and experimentation with applied AI.',
    stack1Title:'Applications & experience', stack2Title:'Backend & data', stack3Title:'Artificial intelligence', stack4Title:'Multimedia & creative tools',
    githubOverline:'03 / CODE & COMMUNITY', githubTitle:'My space on<br><em>GitHub.</em>',
    githubIntro:'A public record of my work, learning, and product development. These figures are loaded from my GitHub profile.',
    openProfile:'Open profile â†—', repositories:'PUBLIC REPOSITORIES', followers:'FOLLOWERS', following:'FOLLOWING',
    githubApiNote:'Data loaded from the official public API.', contactOverline:'04 / LETâ€™S CONNECT',
    contactTitle:'Good ideas deserve<br>to <em>be built.</em>',
    contactText:'Iâ€™m building, learning, and exploring better ways to solve real problems with software. Iâ€™m interested in thoughtful collaborations and useful products.',
    contactButton:'Connect on GitHub', footerText:'Built with purpose.', backTop:'Back to top â†‘',
    loading:'Loading public GitHub dataâ€¦', synced:'PROFILE SYNCED', offline:'GITHUB DATA TEMPORARILY UNAVAILABLE',
    repoMessage:'Explore the public product overviews: <a href="https://github.com/itoitz15/SkyMarket">SkyMarket</a>, <a href="https://github.com/itoitz15/SkyGourmed">SkyGourmed</a>, and <a href="https://github.com/itoitz15/OpenCodeVideoStudio">OpenCodeVideoStudio</a>.'
  },
  es: {
    navWork:'Proyectos', navStack:'TecnologÃ­as', navGithub:'GitHub', navContact:'Contacto', status:'CONSTRUYENDO PRODUCTOS',
    intro:'Hola, soy Carlos.', heroTitle:'Transformo ideas<br>en <em>software real.</em>',
    heroLead:'DiseÃ±o y desarrollo aplicaciones, sistemas de gestiÃ³n y herramientas inteligentes. Me enfoco en soluciones prÃ¡cticas que resuelven problemas reales, funcionan con fiabilidad y pueden crecer.',
    tagAI:'IA aplicada', tagAutomation:'AutomatizaciÃ³n', heroExplore:'Ver mis proyectos', heroGithub:'Explorar GitHub',
    foot1:'<b>01</b> IDEA â†’ PRODUCTO', foot2:'<b>02</b> DISEÃ‘O â†’ DESARROLLO', foot3:'<b>03</b> PRUEBA â†’ MEJORA',
    projectsOverline:'01 / TRABAJO DESTACADO', projectsTitle:'Proyectos con<br><em>propÃ³sito.</em>',
    projectsIntro:'Tres productos que concentran mi trabajo: software empresarial, tecnologÃ­a gastronÃ³mica y creaciÃ³n audiovisual asistida por IA.',
    inDevelopment:'EN DESARROLLO', skyMarketType:'GESTIÃ“N COMERCIAL Â· POS',
    skyMarketDesc:'Sistema de punto de venta y gestiÃ³n comercial que conecta ventas, caja, inventario, comprobantes y administraciÃ³n.',
    skyGourmedType:'OPERACIONES GASTRONÃ“MICAS', skyGourmedDesc:'GestiÃ³n para restaurantes que conecta carta, recetas, insumos de cocina, compras, mesas y movimientos de inventario.',
    ingredients:'Insumos', operations:'Operaciones', opencodeType:'ESTUDIO AUDIOVISUAL CON IA',
    opencodeDesc:'Un espacio creativo en evoluciÃ³n para direcciÃ³n conversacional, anÃ¡lisis de referencias, storyboards, composiciÃ³n de video y flujos multimedia.',
    viewOverview:'Ver ficha del proyecto',
    projectNote:'Los repositorios pÃºblicos documentan cada producto y su direcciÃ³n tÃ©cnica. La implementaciÃ³n de las aplicaciones permanece en espacios de desarrollo privados.',
    stackOverline:'02 / HERRAMIENTAS Y ENFOQUE', stackTitle:'La tecnologÃ­a<br>al servicio de<br><em>las ideas.</em>',
    stackIntro:'Mi enfoque combina ingenierÃ­a de aplicaciones, lÃ³gica de negocio, integraciÃ³n de servicios y experimentaciÃ³n con IA aplicada.',
    stack1Title:'Aplicaciones y experiencia', stack2Title:'Backend y datos', stack3Title:'Inteligencia artificial', stack4Title:'Multimedia y herramientas creativas',
    githubOverline:'03 / CÃ“DIGO Y COMUNIDAD', githubTitle:'Mi espacio en<br><em>GitHub.</em>',
    githubIntro:'Un registro pÃºblico de mi trabajo, aprendizaje y desarrollo de productos. Estas cifras se cargan desde mi perfil de GitHub.',
    openProfile:'Abrir perfil â†—', repositories:'REPOSITORIOS PÃšBLICOS', followers:'SEGUIDORES', following:'SIGUIENDO',
    githubApiNote:'Datos cargados desde la API pÃºblica oficial.', contactOverline:'04 / CONECTEMOS',
    contactTitle:'Las buenas ideas<br>merecen <em>hacerse realidad.</em>',
    contactText:'Estoy construyendo, aprendiendo y explorando mejores formas de resolver problemas reales con software. Me interesan las colaboraciones valiosas y los productos Ãºtiles.',
    contactButton:'Conectar en GitHub', footerText:'Construido con propÃ³sito.', backTop:'Volver arriba â†‘',
    loading:'Consultando los datos pÃºblicos de GitHubâ€¦', synced:'PERFIL SINCRONIZADO', offline:'DATOS DE GITHUB NO DISPONIBLES',
    repoMessage:'Explora las fichas pÃºblicas de producto: <a href="https://github.com/itoitz15/SkyMarket">SkyMarket</a>, <a href="https://github.com/itoitz15/SkyGourmed">SkyGourmed</a> y <a href="https://github.com/itoitz15/OpenCodeVideoStudio">OpenCodeVideoStudio</a>.'
  }
};
let currentLanguage = localStorage.getItem('carlos-portfolio-language') === 'es' ? 'es' : 'en';
function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = translations[language][element.dataset.i18n];
    if (typeof value === 'string') element.innerHTML = value;
  });
  $('#language').textContent = language === 'en' ? 'ES' : 'EN';
  $('#language').setAttribute('aria-label', language === 'en' ? 'Switch to Spanish' : 'Switch to English');
  document.title = language === 'en' ? 'Carlos Itoitz â€” Software Developer & Product Builder' : 'Carlos Itoitz â€” Desarrollador de Software';
  localStorage.setItem('carlos-portfolio-language', language);
}
$('#language').addEventListener('click', () => applyLanguage(currentLanguage === 'en' ? 'es' : 'en'));
$('#theme').addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('carlos-portfolio-theme', document.body.classList.contains('light') ? 'light' : 'dark');
});
if (localStorage.getItem('carlos-portfolio-theme') === 'light') document.body.classList.add('light');
$('#mobileMenu').addEventListener('click', () => $('.header').classList.toggle('menu-open'));
$('#nav').querySelectorAll('a').forEach((link) => link.addEventListener('click', () => $('.header').classList.remove('menu-open')));
$('#year').textContent = new Date().getFullYear();
applyLanguage(currentLanguage);
async function loadGitHub() {
  try {
    const response = await fetch('https://api.github.com/users/' + LOGIN, { headers: { Accept: 'application/vnd.github+json' } });
    if (!response.ok) throw new Error('GitHub API ' + response.status);
    const profile = await response.json();
    $('#repoCount').textContent = profile.public_repos ?? 'â€”';
    $('#followerCount').textContent = profile.followers ?? 'â€”';
    $('#followingCount').textContent = profile.following ?? 'â€”';
    $('#repoMessage').innerHTML = translations[currentLanguage].repoMessage;
    $('#syncState').textContent = translations[currentLanguage].synced;
  } catch (error) {
    $('#repoMessage').textContent = currentLanguage === 'en' ? 'GitHub data could not be loaded right now. Visit the profile directly to explore the public repositories.' : 'No fue posible cargar GitHub ahora. Visita el perfil para explorar los repositorios pÃºblicos.';
    $('#syncState').textContent = translations[currentLanguage].offline;
  }
}
loadGitHub();

