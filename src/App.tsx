import { useEffect, useState, createContext, useContext, type ReactNode } from 'react';
import { ArrowUpRight, ArrowDown, ArrowRight, MapPin, Mail, ExternalLink, Plus, Minus, Database, Cloud, ChartNoAxesCombined, Workflow, Users, Sparkles } from 'lucide-react';
import { bi, experiences, skillGroups, toolMeta, interests, projectBrands, mediaPartners, type Lang, type Text } from './content';

const Language = createContext<Lang>('pt');
const words = {
 overview: bi('Visão geral','Overview'), experience: bi('Experiência','Experience'),
 skills: bi('Habilidades','Skills'), about: bi('Sobre','About'), contact: bi('Contato','Contact'),
 skip: bi('Pular para o conteúdo','Skip to content'),
 expand: bi('Ver detalhes de','Show details for'), collapse: bi('Recolher detalhes de','Hide details for'),
};
const sections = ['overview','experience','skills','about','contact'] as const;
const icons = [Database, Cloud, ChartNoAxesCombined, Workflow, Users, Sparkles];

function Tool({ name }: { name: string }) {
 const meta = toolMeta[name];
 const lang = useContext(Language);
 return <span className="tool">
  {meta?.icon ? <img src={`${import.meta.env.BASE_URL}icons/${meta.icon}.svg`} alt={name} width="16" height="16" loading="lazy" />
   : <span className="tool-symbol" style={{ color: meta?.color }} aria-hidden="true">{meta?.short || name.slice(0,2)}</span>}
  <span>{lang === 'en' ? meta?.en || name : name}</span>
 </span>;
}

function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
 return <div className="section-heading"><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export default function App() {
 const [lang,setLang] = useState<Lang>('pt');
 const [active,setActive] = useState<string>('overview');
 const [opened,setOpened] = useState<Set<string>>(new Set());
 const t = (value: Text) => value[lang];
 const toggle = (id: string) => setOpened(previous => {
  const next = new Set(previous);
  if(next.has(id)) next.delete(id); else next.add(id);
  return next;
 });
 const toggleLabel = (id: string, name: string) => `${t(opened.has(id) ? words.collapse : words.expand)} ${name}`;

 useEffect(() => {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.title = lang === 'pt' ? 'Eduardo Paceli | Analytics, dados e estratégia' : 'Eduardo Paceli | Analytics, data and strategy';
  const description = lang === 'pt' ? 'Conheça a trajetória de Eduardo Paceli em Analytics, BI e Data Strategy. Dados, produto, marketing e negócio conectados.' : 'Explore Eduardo Paceli’s experience in Analytics, BI and Data Strategy. Connecting data, product, marketing and business.';
  document.querySelector('meta[name="description"]')?.setAttribute('content',description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content',description);
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content',lang === 'pt' ? 'pt_BR' : 'en_US');
 },[lang]);

 useEffect(() => {
  let frame = 0;
  const update = () => {
   const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
   const readingLine = Math.min(180, window.innerHeight * .25);
   let current: string = 'overview';
   for(const id of sections) {
    const element = document.getElementById(id);
    if(element && element.getBoundingClientRect().top <= readingLine) current = id;
   }
   setActive(atBottom ? 'contact' : current);
  };
  const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  update();
  return () => {
   cancelAnimationFrame(frame);
   window.removeEventListener('scroll',schedule);
   window.removeEventListener('resize',schedule);
  };
 },[]);

 return <Language.Provider value={lang}>
  <a className="skip-link" href="#main">{t(words.skip)}</a>
  <div className="site-layout">
   <aside className="profile" aria-label={t(bi('Perfil profissional','Professional profile'))}>
    <div className="profile-top"><a className="wordmark" href="#overview" aria-label={t(bi('ep. — Eduardo Paceli — início','ep. — Eduardo Paceli — home'))}>ep<span>.</span></a>
     <div className="language" aria-label={t(bi('Idioma','Language'))}>
      <button type="button" aria-label="PT — Português" aria-pressed={lang==='pt'} onClick={() => setLang('pt')}>PT</button>
      <span aria-hidden="true">/</span>
      <button type="button" aria-label="EN — English" aria-pressed={lang==='en'} onClick={() => setLang('en')}>EN</button>
     </div>
    </div>
    <div className="profile-intro">
     <div className="profile-identity">
     <div className="portrait-wrap"><img className="portrait" src={`${import.meta.env.BASE_URL}eduardo-paceli.jpg?v=2`} alt="Eduardo Paceli" width="3072" height="4096" fetchPriority="high" /><span className="portrait-corner" aria-hidden="true"><Database size={19}/></span></div>
     <h1>Eduardo <span>Paceli</span></h1>
     </div>
     <p className="profile-role">Analytics &amp; Data Strategy</p>
     <p className="profile-summary">{t(bi('Conecto o olhar técnico ao contexto de negócio. E a curiosidade a cada nova pergunta.','Connecting a technical mindset with business context. And curiosity with every new question.'))}</p>
     <p className="location"><span>{t(bi('33 anos','33 years old'))}</span><span aria-hidden="true">·</span><MapPin size={14} aria-hidden="true"/><span>São José do Rio Preto, SP</span></p>
    </div>
    <nav aria-label={t(bi('Navegação principal','Main navigation'))}>
     {sections.map(id => <a key={id} href={`#${id}`} aria-current={active===id ? 'location' : undefined} onClick={() => setActive(id)}><span className="nav-line" aria-hidden="true"/>{t(words[id])}</a>)}
    </nav>
    <div className="profile-contact">
     <a className="email-link" href="mailto:eduardo.paceli@hotmail.com"><Mail size={16} aria-hidden="true"/><span>eduardo.paceli@hotmail.com</span><ArrowUpRight size={14} aria-hidden="true"/></a>
     <a href="https://www.linkedin.com/in/eduardo-paceli/" target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true"/>LinkedIn<ArrowUpRight size={14} aria-hidden="true"/></a>
     <p>{t(bi('Dados com contexto. Sempre.','Data with context. Always.'))}</p>
    </div>
   </aside>

   <main id="main">
    <section id="overview" className="overview" aria-labelledby="overview-title">
     <div className="intro-heading"><h2 id="overview-title">{t(bi('Entre dados e decisões.','Between data and decisions.'))}</h2><span className="intro-mark" aria-hidden="true"><Workflow size={34} strokeWidth={1.4}/></span></div>
     <p className="intro-lead">{t(bi('Transformo dados em decisões que conectam produto, marketing e negócio.','I turn data into decisions that connect product, marketing and business.'))}</p>
     <p className="intro-copy">{t(bi('Da primeira query à conversa com o time de produto, meu trabalho é encontrar o que os números estão dizendo, e o que podemos fazer a partir disso.','From the first query to a conversation with the product team, my work is about finding what the numbers are saying, and what we can do with that.'))}</p>
     <div className="intro-tools"><Tool name="SQL"/><Tool name="Python"/><Tool name="GA4"/><Tool name="Power BI"/></div>
     <div className="career-facts" aria-label={t(bi('Trajetória em números','Career at a glance'))}>
      <div><strong>2013</strong><span>{t(bi('início da trajetória','career beginnings'))}</span></div>
      <div><strong>{experiences.length}</strong><span>{t(bi('empresas','companies'))}</span></div>
      <div><strong>{experiences.reduce((total, experience) => total + experience.roles.length, 0)}</strong><span>{t(bi('posições na trajetória','career positions'))}</span></div>
     </div>
     <div className="brand-context"><p>{t(bi('Experiência em projetos para marcas como','Experience on projects for brands including'))}</p><div className="brand-clients">{projectBrands.map(brand=><span key={brand}>{brand}</span>)}</div><p className="partners-label">{t(bi('Parcerias de mídia','Media partnerships'))}</p><div className="brand-partners">{mediaPartners.map(brand=><span key={brand}>{brand}</span>)}</div></div>
     <a className="explore-link" href="#experience">{t(bi('Explore minha trajetória','Explore my experience'))}<ArrowDown size={16} aria-hidden="true"/></a>
    </section>

    <section id="experience" aria-labelledby="experience-title">
     <div className="section-heading"><h2 id="experience-title">{t(bi('Experiência profissional','Professional experience'))}</h2><p>{t(bi('De relatórios e mídia à estratégia de dados. Uma trajetória construída conectando áreas.','From reporting and media to data strategy. A career built by connecting disciplines.'))}</p></div>
     <div className="timeline">
      {experiences.map((experience) => {
       const open=opened.has(experience.id);
       return <article className={`experience ${open ? 'is-open' : ''}`} key={experience.id} data-experience>
        <div className="experience-meta"><span>{experience.period}</span></div>
        <div className="experience-body">
         <h3><button className="experience-trigger" type="button" id={`${experience.id}-button`} aria-label={toggleLabel(experience.id,experience.company)} aria-expanded={open} aria-controls={`${experience.id}-details`} onClick={() => toggle(experience.id)}><span>{experience.company}</span><span className="expand-icon" aria-hidden="true">{open ? <Minus size={18}/> : <Plus size={18}/>}</span></button></h3>
         <p className="experience-roles">{experience.roles.map(role => t(role.title)).join(' / ')}</p>
         <p className="experience-summary">{t(experience.summary)}</p>
         <div className="tool-list">{experience.tools.map(name => <Tool name={name} key={name}/>)}</div>
         <div id={`${experience.id}-details`} aria-labelledby={`${experience.id}-button`} hidden={!open} className="experience-details">
          {experience.location && <p className="location"><MapPin size={14} aria-hidden="true"/>{experience.location}</p>}
          {experience.areas && <div className="experience-areas"><h4>{t(bi('Áreas de atuação','Areas of practice'))}</h4><div>{experience.areas.map(area=><span key={area.en}>{t(area)}</span>)}</div></div>}
          {experience.roles.map((role,roleIndex) => <div className="role-detail" key={roleIndex} data-role><div className="role-heading"><h4>{t(role.title)}</h4><span>{role.period}</span></div>{role.context && <p className="role-context">{t(role.context)}</p>}<ul>{role.points.map((point,i)=><li key={i}>{t(point)}</li>)}</ul></div>)}
         </div>
        </div>
       </article>;
      })}
     </div>
    </section>

    <section id="skills" aria-labelledby="skills-title">
     <div className="section-heading"><h2 id="skills-title">{t(bi('Habilidades que se conectam','Skills that connect'))}</h2><p>{t(bi('A ferramenta certa importa. Entender o problema vem primeiro.','The right tool matters. Understanding the problem comes first.'))}</p></div>
     <div className="skills-grid">
      {skillGroups.map((group,index) => {
       const Icon=icons[index];
       return <article className="skill-group" key={group.id}>
        <h3 id={`skill-${group.id}-heading`}><Icon className="skill-icon" size={23} strokeWidth={1.5} aria-hidden="true"/><span>{t(group.title)}</span></h3>
        <p>{t(group.description)}</p>
        <div className="tool-list">{group.tools.map(name=><Tool name={name} key={name}/>)}</div>
        <div aria-labelledby={`skill-${group.id}-heading`} className="skill-details"><ul>{group.details.map((detail,i)=><li key={i}>{t(detail)}</li>)}</ul></div>
       </article>;
      })}
     </div>
    </section>

    <section id="about" aria-labelledby="about-title">
     <div className="section-heading"><h2 id="about-title">{t(bi('O analista. E a pessoa.','The analyst. And the person.'))}</h2></div>
     <div className="about-copy"><p>{t(bi('Sou um profissional de Analytics com um pé em tecnologia e outro em negócio. Já passei por desenvolvimento de relatórios, mídia digital, performance e estratégia de dados — experiências que me ajudam a enxergar além de uma única área.','I am an Analytics professional with one foot in technology and the other in business. My background spans reporting, digital media, performance and data strategy — experiences that help me see beyond any one discipline.'))}</p><p>{t(bi('Gosto de explorar, fazer perguntas e traduzir complexidade em clareza. É esse lado curioso, o meu “Nerdão dos Dados”, que também me acompanha fora do trabalho.','I like exploring, asking questions and turning complexity into clarity. That curious side — my inner “Data Nerd” — follows me outside work, too.'))}</p></div>
     <div className="about-facts">
      <div className="education"><h3>{t(bi('Formação','Education'))}</h3><div><strong>{t(bi('Análise e Desenvolvimento de Sistemas','Systems Analysis and Development'))}</strong><span>Fatec Rio Preto · 2012–2014</span></div><div><strong>{t(bi('Técnico em Desenvolvimento de Sistemas','Technical Program in Systems Development'))}</strong><span>Etec Philadelpho Gouvêa Netto · 2010–2012</span></div></div>
      <div className="languages"><h3>{t(bi('Idiomas','Languages'))}</h3><dl><div><dt>{t(bi('Português','Portuguese'))}</dt><dd>{t(bi('Nativo','Native'))}</dd></div><div><dt>{t(bi('Inglês','English'))}</dt><dd>{t(bi('Avançado','Advanced'))}</dd></div><div><dt>{t(bi('Espanhol','Spanish'))}</dt><dd>{t(bi('Básico','Basic'))}</dd></div></dl></div>
     </div>
     <div className="interests"><h3>{t(bi('Além dos dados','Beyond data'))}</h3><div>{interests.map((interest,i)=><span key={i}>{t(interest)}</span>)}</div></div>
    </section>

    <section id="contact" className="contact-section" aria-labelledby="contact-title">
     <div className="contact-symbol" aria-hidden="true"><ArrowUpRight size={30} strokeWidth={1.4}/></div>
     <h2 id="contact-title">{t(bi('Boas conversas abrem possibilidades.','Good conversations open possibilities.'))}</h2>
     <p>{t(bi('Vamos conversar sobre dados, desafios de negócio e o que podemos construir juntos.','Let’s talk about data, business challenges and what we can build together.'))}</p>
     <div className="contact-actions"><a className="contact-primary" href="mailto:eduardo.paceli@hotmail.com">{t(bi('Vamos conversar','Let’s talk'))}<ArrowUpRight size={18} aria-hidden="true"/></a><a className="contact-secondary" href="https://www.linkedin.com/in/eduardo-paceli/" target="_blank" rel="noreferrer">{t(bi('Meu LinkedIn','My LinkedIn'))}<ArrowUpRight size={16} aria-hidden="true"/></a></div>
    </section>
    <footer><span>Eduardo Paceli</span><a href="#overview">{t(bi('Voltar ao início','Back to top'))}<ArrowUpRight size={13} aria-hidden="true"/></a></footer>
   </main>
  </div>
 </Language.Provider>;
}
