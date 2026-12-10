export type Lang = 'pt' | 'en';
export type Text = Record<Lang, string>;
export const bi = (pt: string, en: string): Text => ({ pt, en });
export interface Role { title: Text; period: string; context?: Text; points: Text[]; }
export interface Experience { id: string; company: string; period: string; location: string; summary: Text; areas?: Text[]; tools: string[]; roles: Role[]; }
export const experiences: Experience[] = [

 { id:'accenture',areas:[{"pt": "Business Intelligence", "en": "Business Intelligence"}, {"pt": "Web Analytics", "en": "Web Analytics"}, {"pt": "Gerenciamento de Projetos", "en": "Project Management"}, {"pt": "Desenvolvimento", "en": "Development"}], company:'Accenture', period:'2022 — 2026', location:'São José do Rio Preto, SP', summary:bi('Dados, produto e negócio conectados para compreender jornadas digitais e orientar decisões.','Connecting data, product and business to understand digital journeys and guide decisions.'), tools:['SQL','GA4','Data Studio','Power BI','QuickSight'], roles:[
 {title:bi('Analytics Senior Analyst','Analytics Senior Analyst'),period:'07/2022 — 2026',points:[
 {
  "pt": "Atuação estratégica junto ao time de produto, com forte entendimento do negócio e dos fluxos digitais para gerar insights que orientam decisões de alto impacto;",
  "en": "Working strategically with the product team, using a strong understanding of the business and digital flows to generate insights that guide high-impact decisions."
 },
 {
  "pt": "Execução de análises profundas com SQL para explorar grandes volumes de dados e identificar padrões de comportamento, oportunidades de otimização e gargalos em jornadas digitais;",
  "en": "Performing in-depth SQL analyses to explore large datasets and identify behavioral patterns, optimization opportunities and bottlenecks in digital journeys."
 },
 {
  "pt": "Desenvolvimento e manutenção de dashboards no Data Studio, Power BI e Amazon QuickSight para monitoramento contínuo de KPIs e acompanhamento da performance dos produtos;",
  "en": "Developing and maintaining dashboards in Data Studio, Power BI and Amazon QuickSight for continuous KPI monitoring and tracking product performance."
 },
 {
  "pt": "Condução de treinamentos em Google Analytics, Data Studio e análise de dados, capacitando equipes e fortalecendo a cultura data-driven;",
  "en": "Delivering training in Google Analytics, Data Studio and data analysis, building team capabilities and strengthening a data-driven culture."
 },
 {
  "pt": "Planejamento, documentação e implementação da migração de eventos e fluxos analíticos para o Google Analytics 4 (GA4), garantindo precisão e continuidade dos dados.",
  "en": "Planning, documenting and implementing the migration of events and analytics flows to Google Analytics 4 (GA4), ensuring data accuracy and continuity."
 }
], context:{"pt": "Consultoria de Digital Analytics", "en": "Digital Analytics consulting"}}]},
{
 "id": "paceli-ads",
 "company": "Paceli.ads",
 "period": "2020 — 2026",
 "location": "",
 "summary": {
  "pt": "Minha consultoria pessoal de estratégia digital, marketing digital e Business Intelligence, com foco em campanhas, dashboards e performance.",
  "en": "My own consultancy in digital strategy, digital marketing and Business Intelligence, focused on campaigns, dashboards and performance."
 },
 "tools": [
  "Meta Ads",
  "Google Ads",
  "TikTok Ads",
  "Power BI",
  "Data Studio"
 ],
 "roles": [
  {
   "title": {
    "pt": "Performance Digital",
    "en": "Digital Performance"
   },
   "period": "2020 — 2026",
   "points": [
    {
     "pt": "Planejamento, criação, gerenciamento e otimização de campanhas no Meta Ads, Google Ads e TikTok Ads.",
     "en": "Planning, creating, managing and optimizing campaigns in Meta Ads, Google Ads and TikTok Ads."
    },
    {
     "pt": "Criação e manutenção de dashboards em Power BI e Data Studio para visualizar KPIs, acompanhar campanhas e apoiar decisões de negócio.",
     "en": "Creating and maintaining Power BI and Data Studio dashboards to visualize KPIs, monitor campaigns and support business decisions."
    },
    {
     "pt": "Desenvolvimento de estratégias digitais e planos de mídia alinhados aos objetivos de cada negócio.",
     "en": "Developing digital strategies and media plans aligned with each business's objectives."
    },
    {
     "pt": "Acompanhamento de investimentos, indicadores e desempenho das campanhas para orientar ajustes e decisões.",
     "en": "Monitoring media spend, metrics and campaign performance to guide adjustments and decisions."
    },
    {
     "pt": "Análise de resultados e elaboração de relatórios de performance, conectando marketing digital e Business Intelligence.",
     "en": "Analyzing results and preparing performance reports, connecting digital marketing and Business Intelligence."
    }
   ]
  }
 ]
},
 { id:'cadastra',areas:[{"pt": "Business Intelligence", "en": "Business Intelligence"}, {"pt": "Web Analytics", "en": "Web Analytics"}, {"pt": "Gerenciamento de Times", "en": "Team Management"}, {"pt": "Desenvolvimento", "en": "Development"}, {"pt": "Gerenciamento de Projetos", "en": "Project Management"}], company:'Cadastra', period:'2019 — 2022', location:'São Paulo e São José do Rio Preto, SP', summary:bi('Uma trajetória de mídia e performance à estratégia de dados e liderança de squad.','A journey from media and performance to data strategy and squad leadership.'), tools:['Google Analytics','GTM','Data Studio','Google Ads','Meta Ads'],roles:[
 {title:bi('Data Strategy Specialist','Data Strategy Specialist'),period:'2021 — 2022',points:[
 {
  "pt": "Líder de Squad responsável pelo suporte e desenvolvimento da equipe de dados, promovendo uma cultura orientada a dados e foco em resultados;",
  "en": "Leading a squad responsible for supporting and developing the data team, fostering a data-driven culture and a focus on results."
 },
 {
  "pt": "Desenvolvimento de dashboards e bases de dados para monitoramento de KPIs, geração de insights e apoio à tomada de decisões;",
  "en": "Developing dashboards and datasets to monitor KPIs, generate insights and support decision-making."
 },
 {
  "pt": "Monitoramento de tráfego, taxa de conversão e comportamento dos usuários nos canais digitais dos clientes;",
  "en": "Monitoring traffic, conversion rates and user behavior across clients' digital channels."
 },
 {
  "pt": "Condução de análises estratégicas voltadas para o funil de vendas, usabilidade e performance digital;",
  "en": "Conducting strategic analyses focused on the sales funnel, usability and digital performance."
 },
 {
  "pt": "Mapeamento e integração de diferentes fontes de dados para enriquecer análises;",
  "en": "Mapping and integrating different data sources to enrich analyses."
 },
 {
  "pt": "Exploração de dados para identificação de padrões, tendências e oportunidades de otimização;",
  "en": "Exploring data to identify patterns, trends and optimization opportunities."
 },
 {
  "pt": "Domínio de ferramentas Web Analytics como Google Analytics e Google Tag Manager para o mapeamento e implementação de eventos;",
  "en": "Using Web Analytics tools such as Google Analytics and Google Tag Manager to map and implement events."
 },
 {
  "pt": "Interface com equipes de mídia, CRM e tecnologia para garantir o alinhamento entre dados, estratégia digital e performance.",
  "en": "Working with media, CRM and technology teams to align data, digital strategy and performance."
 }
]},
 {title:bi('Data Strategy Analyst','Data Strategy Analyst'),period:'2021',points:[
 {
  "pt": "Desenvolvimento de dashboards e bases de dados para visualizar métricas, monitorar KPI's, adquirir insights e construir análises;",
  "en": "Developing dashboards and datasets to visualize metrics, monitor KPIs, generate insights and build analyses."
 },
 {
  "pt": "Análises diárias com foco em comportamento de usuário;",
  "en": "Conducting daily analyses focused on user behavior."
 },
 {
  "pt": "Análises estratégicas em diversas frentes(E-commerce, Viagens, Aluguéis) para entender o tráfego, prever problemas e propor soluções;",
  "en": "Conducting strategic analyses across e-commerce, travel and rentals to understand traffic, anticipate problems and propose solutions."
 },
 {
  "pt": "Exploração de dados para busca de insights;",
  "en": "Exploring data to uncover insights."
 },
 {
  "pt": "Domínio de Web Analytics para acompanhamento dos dados e criação de relatórios;",
  "en": "Using Web Analytics to monitor data and create reports."
 },
 {
  "pt": "Análise de mapas de calor e comportamento no site.",
  "en": "Analyzing heatmaps and on-site behavior."
 }
], context:{"pt": "Conta Smiles - Universo do Viajante", "en": "Smiles account ? Universo do Viajante"}},
 {title:bi('Senior Account Analyst','Senior Account Analyst'),period:'2019 — 2021',points:[
 {
  "pt": "Planejamento estratégico de todas as aquisições online em diversos canais;",
  "en": "Strategically planning online acquisition across multiple channels."
 },
 {
  "pt": "Elaboração de relatórios diários para garantir performance online e sucesso das metas;",
  "en": "Preparing daily reports to support online performance and achievement of goals."
 },
 {
  "pt": "Elaboração de Dashboard no Data Studio para garantir ampla visualização dos dados e acompanhamento de KPI's;",
  "en": "Developing dashboards in Data Studio to provide a comprehensive view of data and monitor KPIs."
 },
 {
  "pt": "Análise e relatórios de campanhas always-on no Google Ads e Facebook e de parceiros de mídia estratégicos;",
  "en": "Analyzing and reporting on always-on campaigns in Google Ads and Facebook, as well as strategic media partners."
 },
 {
  "pt": "Contato diário com o cliente e equipes internas de diversas localidades;",
  "en": "Maintaining daily contact with clients and internal teams across different locations."
 },
 {
  "pt": "Gerenciamento de requisitos e tarefas;",
  "en": "Managing requirements and tasks."
 },
 {
  "pt": "Gerenciamento de equipe para melhor atingir o desempenho diário e o sucesso das metas;",
  "en": "Managing the team to improve daily performance and achieve goals."
 },
 {
  "pt": "Pensamento estratégico para elaborar rápidos planos de ação com intúito de alcançar a melhor performance com a sincronia entre os times.",
  "en": "Applying strategic thinking to develop rapid action plans for stronger performance and coordination across teams."
 }
], context:{"pt": "Contas Banco Carrefour/Lojas Renner", "en": "Banco Carrefour / Lojas Renner accounts"}}]},
 {id:'foodpass',areas:[{"pt": "Mídia", "en": "Media"}, {"pt": "Business Intelligence", "en": "Business Intelligence"}, {"pt": "Gerenciamento de Projetos", "en": "Project Management"}, {"pt": "Web Analytics", "en": "Web Analytics"}, {"pt": "Gerenciamento de Times", "en": "Team Management"}],company:'foodpass',period:'2019',location:'São Paulo, SP',summary:bi('Performance digital para conectar experiências gastronômicas às pessoas certas.','Digital performance connecting food and beverage experiences with their audiences.'),tools:['Google Ads','Meta Ads','Google Analytics','GTM','Data Studio'],roles:[
 {title:bi('Performance Digital','Digital Performance'),period:'2019',points:[
 {
  "pt": "Responsável por todas as campanhas digitais com foco em awareness e em conversão de venda de ingressos no mercado de F&B;",
  "en": "Managing all digital campaigns focused on awareness and ticket-sales conversion in the food and beverage market."
 },
 {
  "pt": "Planejamento estratégico e execução de campanhas online no Google Ads e Facebook, utilizando diversos formatos e objetivos diferentes;",
  "en": "Strategically planning and executing Google Ads and Facebook campaigns using a range of formats and objectives."
 },
 {
  "pt": "Configuração e uso diário do Google Analytics para garantir a precisão das medições e insights;",
  "en": "Setting up and using Google Analytics daily to ensure measurement accuracy and generate insights."
 },
 {
  "pt": "Elaboração de Dashboard no Data Studio para garantir ampla visualização dos dados e acompanhamento de KPI's;",
  "en": "Developing dashboards in Data Studio to provide a comprehensive view of data and monitor KPIs."
 },
 {
  "pt": "Gerenciamento do Google Tag Manager;",
  "en": "Managing Google Tag Manager."
 },
 {
  "pt": "Gerenciamento de tarefas;",
  "en": "Managing tasks."
 },
 {
  "pt": "Elaboração de planos de mídia considerando performance online e metas;",
  "en": "Developing media plans that consider online performance and business goals."
 }
]}]},
 {id:'a2c',areas:[{"pt": "Mídia", "en": "Media"}, {"pt": "Gerenciamento de Projetos", "en": "Project Management"}, {"pt": "Business Intelligence", "en": "Business Intelligence"}, {"pt": "Gerenciamento de Times", "en": "Team Management"}, {"pt": "Conteúdo", "en": "Content"}],company:'A2C',period:'2018 — 2019',location:'São Paulo, SP',summary:bi('Estratégia, mídia e análise de resultados para levar histórias do cinema ao público.','Strategy, media and results analysis to bring film stories to their audiences.'),tools:['Google Ads','Meta Ads','Mídia programática'],roles:[
 {title:bi('Analista de ROI','ROI Analyst'),period:'2018 — 2019',points:[
 {
  "pt": "Elaboração de planejamentos de filmes de diversos segmentos e investimentos;",
  "en": "Developing media plans for films across different segments and investment levels."
 },
 {
  "pt": "Planejamento, execução e monitoramento de campanhas no Google Ads: Search, Display e principalmente YouTube.",
  "en": "Planning, executing and monitoring Google Ads campaigns: Search, Display and especially YouTube."
 },
 {
  "pt": "Planejamento, execução e monitoramento de campanhas no Facebook com foco em Awareness, engajamento e Visualizações de Vídeos;",
  "en": "Planning, executing and monitoring Facebook campaigns focused on awareness, engagement and video views."
 },
 {
  "pt": "Planejamento, execução e monitoramento de campanhas no Twitter com foco em Engajamento e Visualização de Vídeos;",
  "en": "Planning, executing and monitoring Twitter campaigns focused on engagement and video views."
 },
 {
  "pt": "Execução e monitoramento de campanhas em redes programáticas;",
  "en": "Executing and monitoring campaigns on programmatic networks."
 },
 {
  "pt": "Negociação e monitoramento de campanhas online em diversos parceiros de mídia como: Gameloft, Globo.com, Jovem Nerd, Level Up, SimpleAds, Sizmek, Omelete, Taboola, UOL, Vivo Ads, Webedia, dentre outros;",
  "en": "Negotiating and monitoring online campaigns with media partners including Gameloft, Globo.com, Jovem Nerd, Level Up, SimpleAds, Sizmek, Omelete, Taboola, UOL, Vivo Ads and Webedia, among others."
 },
 {
  "pt": "Negociação e contato com digital influencers;",
  "en": "Negotiating and maintaining contact with digital influencers."
 },
 {
  "pt": "Desenvolvimento de relatório de resultados semanais;",
  "en": "Developing weekly results reports."
 },
 {
  "pt": "Apresentação do planejamento de mídia online.",
  "en": "Presenting online media plans."
 }
], context:{"pt": "Project Owner da conta Paris Filmes.", "en": "Project Owner for the Paris Filmes account."}}]},
 {id:'cammino',areas:[{"pt": "Mídia", "en": "Media"}, {"pt": "Business Intelligence", "en": "Business Intelligence"}, {"pt": "Gerenciamento de Projetos", "en": "Project Management"}, {"pt": "Web Analytics", "en": "Web Analytics"}, {"pt": "Desenvolvimento", "en": "Development"}],company:'Cammino Digital',period:'2016 — 2018',location:'São José do Rio Preto, SP',summary:bi('Marketing digital com foco em aquisição, relacionamento e leitura de performance.','Digital marketing focused on acquisition, customer relationships and performance analysis.'),tools:['Google Ads','Meta Ads','CRM'],roles:[
 {title:bi('Analista de Marketing Digital','Digital Marketing Analyst'),period:'2017 — 2018',points:[
 {
  "pt": "Elaboração de planejamentos de marketing digital com análise estratégica de mercado, ações, campanhas e KPIs.",
  "en": "Developing digital marketing plans with strategic analysis of the market, initiatives, campaigns and KPIs."
 },
 {
  "pt": "Planejamento e execução de campanhas no Google Ads: Shopping, Search, Display e Remarketing.",
  "en": "Planning and executing Google Ads campaigns: Shopping, Search, Display and Remarketing."
 },
 {
  "pt": "Planejamento e execução de campanhas no Facebook utilizando estratégias para venda de produtos, branding, geração de leads, tráfego e remarketing.",
  "en": "Planning and executing Facebook campaigns using strategies for product sales, branding, lead generation, traffic and remarketing."
 },
 {
  "pt": "Gerenciamento de ferramentas CRM para automações, newsletters, gestão de leads, relacionamento e acompanhamento do funil de vendas.",
  "en": "Managing CRM tools for automation, newsletters, lead management, customer relationships and sales funnel tracking."
 },
 {
  "pt": "Análise, elaboração e apresentação de relatórios mensais de KPIs com foco em performance;",
  "en": "Analyzing, preparing and presenting monthly KPI reports focused on performance."
 },
 {
  "pt": "Gerenciamento de ferramentas de e-mail marketing para envios de campanhas semanais;",
  "en": "Managing email marketing tools to send weekly campaigns."
 },
 {
  "pt": "Elaboração de Landing Pages com foco em aquisição de leads, com a melhores técnicas de UX.",
  "en": "Developing landing pages focused on lead acquisition and applying UX best practices."
 },
 {
  "pt": "Acompanhamento de tarefas e gestão de prazos buscando entregas de qualidade conforme alinhado com o time e o cliente.",
  "en": "Tracking tasks and managing deadlines to deliver quality work in line with the team and client."
 },
 {
  "pt": "Reuniões semanais para discutir performance das campanhas always-on",
  "en": "Holding weekly meetings to discuss always-on campaign performance."
 }
]},
 {title:bi('Assistente de Marketing Digital','Digital Marketing Assistant'),period:'2016 — 2017',points:[
 {
  "pt": "Criação, monitoramento e otimização de campanhas no Google Ads e Facebook Ads com foco em geração de leads e conversões;",
  "en": "Creating, monitoring and optimizing Google Ads and Facebook Ads campaigns focused on lead generation and conversions."
 },
 {
  "pt": "Criação de campanhas de automação de marketing visando relacionamento com o cliente;",
  "en": "Creating marketing automation campaigns to build customer relationships."
 },
 {
  "pt": "Elaboração e desenvolvimento de Landing Pages com foco em Inbound Marketing;",
  "en": "Creating and developing landing pages focused on inbound marketing."
 },
 {
  "pt": "Uso de ferramentas CRM para geração e organização de leads;",
  "en": "Using CRM tools to generate and organize leads."
 },
 {
  "pt": "Agendamento e elaboração de campanhas de E-mail Marketing;",
  "en": "Scheduling and preparing email marketing campaigns."
 },
 {
  "pt": "Responsável pelos relatórios mensais de KPIs;",
  "en": "Taking responsibility for monthly KPI reports."
 },
 {
  "pt": "Suporte no dia a dia dos clientes;",
  "en": "Providing day-to-day client support."
 },
 {
  "pt": "Atualização constante no conhecimento de novos canais e tecnologias no mundo do marketing digital.",
  "en": "Continually updating knowledge of new channels and technologies in digital marketing."
 }
]}]},
 {id:'inexxus',areas:[{"pt": "Mídia", "en": "Media"}, {"pt": "Gerenciamento de Projetos", "en": "Project Management"}, {"pt": "Conteúdo", "en": "Content"}],company:'Agência iNexxus',period:'2014 — 2016',location:'São José do Rio Preto, SP',summary:bi('Da operação de mídias digitais ao planejamento e à gestão de equipe.','From digital media operations to planning and team management.'),tools:['Meta Ads','Conteúdo','Gestão de projetos'],roles:[
 {title:bi('Gerente de Marketing Digital','Digital Marketing Manager'),period:'2015 — 2016',points:[
 {
  "pt": "Gerenciamento de Equipe",
  "en": "Managing the team."
 },
 {
  "pt": "Planejamento de conteúdo e campanhas",
  "en": "Planning content and campaigns."
 },
 {
  "pt": "Gerenciamento de Tarefas e Tempo",
  "en": "Managing tasks and time."
 },
 {
  "pt": "Atendimento estratégico a clientes",
  "en": "Providing strategic client service."
 }
]},
 {title:bi('Analista de Mídias Digitais','Digital Media Analyst'),period:'2014 — 2015',points:[
 {
  "pt": "Gerenciamento de campanhas no Facebook e Instagram",
  "en": "Managing campaigns on Facebook and Instagram."
 },
 {
  "pt": "Gerenciamento de conteúdo para Facebook e Instagram",
  "en": "Managing content for Facebook and Instagram."
 },
 {
  "pt": "Agendamento de postagens em diversas Fanpages do Facebook",
  "en": "Scheduling posts across multiple Facebook fan pages."
 },
 {
  "pt": "Criação de artes no Adobe Photoshop",
  "en": "Creating artwork in Adobe Photoshop."
 },
 {
  "pt": "Criação de artes no Adobe Illustrator",
  "en": "Creating artwork in Adobe Illustrator."
 }
]}]},
 {id:'riosoft',areas:[{"pt": "Business Intelligence", "en": "Business Intelligence"}, {"pt": "Desenvolvimento", "en": "Development"}, {"pt": "Gerenciamento de Times", "en": "Team Management"}, {"pt": "Gerenciamento de Projetos", "en": "Project Management"}],company:'Riosoft',period:'2013 — 2014',location:'São José do Rio Preto, SP',summary:bi('O início nos dados: requisitos, SQL e relatórios para necessidades reais de negócio.','The beginning in data: requirements, SQL and reports for real business needs.'),tools:['SQL','Oracle','Scrum'],roles:[
 {title:bi('Analista de Relatórios','Reporting Analyst'),period:'2013 — 2014',points:[
 {
  "pt": "Análise de requisitos e necessidades para desenvolvimento do projeto;",
  "en": "Analyzing requirements and needs for project development."
 },
 {
  "pt": "Análise e planejamento de horas junto à equipe;",
  "en": "Analyzing and planning effort with the team."
 },
 {
  "pt": "Reuniões diárias com metodologia Scrum;",
  "en": "Holding daily meetings using Scrum methodology."
 },
 {
  "pt": "Desenvolvimento de relatórios, procedures, boletos, remessas em SQL e Oracle.",
  "en": "Developing reports, stored procedures, payment slips and remittance files using SQL and Oracle."
 }
]}]},
];
export interface SkillGroup { id: string; title: Text; description: Text; tools: string[]; details: Text[]; }
export const skillGroups: SkillGroup[] = [
 {id:'data',title:bi('Dados e SQL','Data and SQL'),description:bi('Explorar, conectar e dar sentido aos dados.','Explore, connect and make sense of data.'),tools:['SQL','Python','Oracle'],details:[
 bi('SQL: CTEs, Window Functions, subqueries e procedures.','SQL: CTEs, Window Functions, subqueries and stored procedures.'),
 bi('Python: Pandas, NumPy e Requests para análise, integração e automação.','Python: Pandas, NumPy and Requests for analysis, integration and automation.')
 ]},
 {id:'cloud',title:bi('Cloud e integrações','Cloud and integration'),description:bi('Fontes diferentes, uma visão conectada.','Different sources, one connected view.'),tools:['AWS','BigQuery','APIs'],details:[
 bi('AWS, Athena e S3; BigQuery e integração de fontes.','AWS, Athena and S3; BigQuery and source integration.'),
 bi('Extração, transformação e integração de dados com APIs.','Data extraction, transformation and integration using APIs.')
 ]},
 {id:'bi',title:bi('Visualização e BI','Visualization and BI'),description:bi('Clareza para acompanhar o que importa.','Clarity to track what matters.'),tools:['Power BI','Data Studio','QuickSight'],details:[
 bi('Dashboards e KPIs em Power BI, Data Studio e Amazon QuickSight.','Dashboards and KPIs in Power BI, Data Studio and Amazon QuickSight.'),
 bi('Excel avançado e visualização de dados para apoiar decisões de negócio e produto.','Advanced Excel and data visualization to support business and product decisions.')
 ]},
 {id:'analytics',title:bi('Digital e Product Analytics','Digital and Product Analytics'),description:bi('Entender pessoas através das jornadas.','Understand people through their journeys.'),tools:['GA4','GTM','JavaScript'],details:[
 bi('GA4, Google Tag Manager, Data Layer e planejamento de eventos.','GA4, Google Tag Manager, Data Layer and event planning.'),
 bi('Funis, comportamento, usabilidade, mapas de calor e migração analítica; JavaScript, HTML e CSS.','Funnels, behavior, usability, heatmaps and analytics migration; JavaScript, HTML and CSS.')
 ]},
 {id:'business',title:bi('Negócio e estratégia','Business and strategy'),description:bi('A ponte entre análise e ação.','The bridge between analysis and action.'),tools:['Google Ads','Meta Ads','CRM'],details:[
 bi('Performance digital, aquisição, CRM e análise de campanhas.','Digital performance, acquisition, CRM and campaign analysis.'),
 bi('Liderança de squads, gestão de projetos e colaboração com stakeholders.','Squad leadership, project management and stakeholder collaboration.')
 ]},
 {id:'ai',title:bi('IA e ferramentas','AI and tools'),description:bi('Curiosidade aplicada a novas soluções.','Curiosity applied to new solutions.'),tools:['IA generativa','Git','Python'],details:[
 bi('IA generativa aplicada a análises e automações.','Generative AI applied to analysis and automation.'),
 bi('Git para versionamento; Python e APIs para conectar ferramentas e automatizar tarefas.','Git for version control; Python and APIs to connect tools and automate tasks.')
 ]},
];
export const toolMeta: Record<string,{ icon?: string; short?: string; color?: string; en?: string }> = {
 Python:{icon:'python'}, GA4:{icon:'googleanalytics'}, 'Google Analytics':{icon:'googleanalytics'},
 GTM:{icon:'googletagmanager'}, 'Data Studio':{icon:'looker'}, 'Google Ads':{icon:'googleads'},
 'Meta Ads':{icon:'meta'}, 'TikTok Ads':{icon:'tiktok'}, Git:{icon:'git'}, JavaScript:{icon:'javascript'}, HTML:{icon:'html5'},
 CSS:{icon:'css'}, BigQuery:{icon:'googlebigquery'},
 SQL:{short:'SQL',color:'#9fd4cf'}, Oracle:{short:'O',color:'#ef8a80'}, AWS:{short:'aws',color:'#eeb970'},
 'Power BI':{short:'BI',color:'#f1cc64'}, QuickSight:{short:'Q',color:'#bdacf0'}, APIs:{short:'API',color:'#aad0f0'},
 CRM:{short:'CRM',color:'#bac9f1'}, 'IA generativa':{short:'AI',color:'#c1b1ed',en:'Generative AI'},
 'Mídia programática':{short:'AD',en:'Programmatic media'}, 'Conteúdo':{short:'Aa',en:'Content'},
 'Gestão de projetos':{short:'PM',en:'Project management'}, Scrum:{short:'S'},
};

export const interests: Text[] = [
 {
  "pt": "Ficção científica",
  "en": "Science fiction"
 },
 {
  "pt": "Tecnologia",
  "en": "Technology"
 },
 {
  "pt": "Música",
  "en": "Music"
 },
 {
  "pt": "Podcasts",
  "en": "Podcasts"
 },
 {
  "pt": "Boardgames",
  "en": "Board games"
 },
 {
  "pt": "Dados",
  "en": "Data"
 },
 {
  "pt": "Jogos",
  "en": "Games"
 },
 {
  "pt": "Ciclismo",
  "en": "Cycling"
 },
 {
  "pt": "Jardinagem",
  "en": "Gardening"
 },
 {
  "pt": "Séries",
  "en": "TV series"
 },
 {
  "pt": "Divulgação científica",
  "en": "Science communication"
 },
 {
  "pt": "Comunicação",
  "en": "Communication"
 },
 {
  "pt": "IA",
  "en": "AI"
 },
 {
  "pt": "Desenvolvimento",
  "en": "Development"
 },
 {
  "pt": "Design",
  "en": "Design"
 },
 {
  "pt": "DIY",
  "en": "DIY"
 },
 {
  "pt": "RPG",
  "en": "RPG"
 },
 {
  "pt": "Viagem",
  "en": "Travel"
 },
 {
  "pt": "Hardware",
  "en": "Hardware"
 },
 {
  "pt": "Pintura",
  "en": "Painting"
 },
 {
  "pt": "Leitura",
  "en": "Reading"
 },
 {
  "pt": "Política",
  "en": "Politics"
 },
 {
  "pt": "Física",
  "en": "Physics"
 },
 {
  "pt": "Filmes",
  "en": "Films"
 },
 {
  "pt": "Meditação",
  "en": "Meditation"
 },
 {
  "pt": "Cultura pop",
  "en": "Pop culture"
 },
 {
  "pt": "Ilustração",
  "en": "Illustration"
 },
 {
  "pt": "Redes sociais",
  "en": "Social media"
 }
];
export const projectBrands = ["Itaú Unibanco","Santander","Samsung","Banco Carrefour","Vale","Renner","Smiles","Volvo","Unilever","Paris Filmes"];
export const mediaPartners = ["Gameloft","Globo.com","Jovem Nerd","Level Up","SimpleAds","Omelete","Taboola","UOL","Vivo Ads","Webedia"];

export const brandLogos: Record<string, string> = {
  "Itaú Unibanco": "itau.svg",
  "Santander": "santander.svg",
  "Samsung": "samsung.svg",
  "Banco Carrefour": "banco-carrefour.svg",
  "Vale": "vale.svg",
  "Renner": "renner.webp",
  "Smiles": "smiles.svg",
  "Volvo": "volvo.svg",
  "Unilever": "unilever.svg",
  "Paris Filmes": "paris-filmes.png",
  "Gameloft": "gameloft.svg",
  "Globo.com": "globo.svg",
  "Jovem Nerd": "jovem-nerd.svg",
  "Level Up": "level-up.svg",
  "SimpleAds": "simpleads.webp",
  "Omelete": "omelete.svg",
  "Taboola": "taboola.svg",
  "UOL": "uol.svg",
  "Vivo Ads": "vivo-ads.svg",
  "Webedia": "webedia.svg"
};
