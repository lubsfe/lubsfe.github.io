const translations = {
    en: {
        'meta.title': 'Lucas Freires de Almeida | Economics & Data Science',
        'meta.description': 'Portfolio of Lucas Freires de Almeida — Cross-border macroeconomic modeling, econometrics, NLP, and data engineering in Python, R, and SQL.',
        'nav.projects': 'Research & Projects',
        'nav.stack': 'Technical Stack',
        'nav.about': 'Background',
        'nav.contact': 'Contact',

        'hero.eyebrow': 'Economics & Data Science \u2022 Lake Forest College \u201927',
        'hero.title': 'Empirical macroeconomics, econometrics, and live-data engineering.',
        'hero.lead': 'I build modular analytical pipelines in <strong>Python</strong>, <strong>R</strong>, and <strong>SQL</strong>—connecting directly to official central bank and statistical APIs (FRED, Banco Central do Brasil, World Bank) to model cross-border policy transmission, FX dynamics, and labor markets.',
        'hero.ctaProjects': 'Explore US\u2013Brazil Macro Suite',
        'hero.ctaResume': 'Download Resume (PDF)',

        'metrics.obsValue': '26,195',
        'metrics.obsLabel': 'Live API observations ingested across 16 US & Brazil macro series',
        'metrics.modulesValue': '5 / 5',
        'metrics.modulesLabel': 'End-to-end econometric, NLP, ML & SQL warehouse modules',
        'metrics.langValue': '3 Languages',
        'metrics.langLabel': 'English, Portuguese (Native), and Spanish — applied in bilingual NLP',

        'projects.eyebrow': 'Flagship Repository',
        'projects.title': 'US\u2013Brazil Macroeconomic Modeling Suite',
        'projects.repoLink': 'GitHub Repo \u2197',
        'projects.docsLink': 'Live Documentation \u2197',

        'filter.all': 'All Modules (5)',
        'filter.python': 'Python & ML',
        'filter.r': 'R & Econometrics',
        'filter.sql': 'SQL & Data Engineering',

        'card.zoom': 'Click to expand',
        'card.viewCode': 'View Module Code \u2192',

        'm5.title': 'Cross-Border Macroeconomic SQL Data Warehouse',
        'm5.desc': 'Normalized SQLite warehouse (<code>schema.sql</code>) and idempotent Python ETL ingesting <strong>26,195 live observations</strong> across 16 indicators. Features analytical window-function queries (<code>LAG</code>, <code>NTILE</code>, rolling averages) powering a 3-panel comparative dashboard.',
        'm5.caption': 'Cross-Border Macro SQL Warehouse \u2014 3-Panel Analytical Dashboard',

        'm3.title': 'USD/BRL Exchange Rate Modeling & Walk-Forward Backtest',
        'm3.desc': '6-file modular pipeline testing contemporaneous vs. 1-month lagged macro drivers using ADF stationarity tests and Newey-West HAC regressions. Expanding-window Ridge regression achieved <strong>55.8% directional accuracy</strong> against a Meese-Rogoff random walk benchmark.',
        'm3.caption': 'USD/BRL Walk-Forward ML Backtest vs. Meese-Rogoff Random Walk',

        'm2.tagNlp': 'Bilingual NLP',
        'm2.title': 'Bilingual Central Bank Sentiment Pipeline',
        'm2.desc': 'Custom domain-lexicon NLP pipeline scoring 40 Federal Reserve (English) and Banco Central do Brasil COPOM (Portuguese) policy statements against subsequent rate decisions (<strong>r = 0.702</strong> COPOM; <strong>r = 0.483</strong> FOMC).',
        'm2.caption': 'FOMC (English) vs. COPOM (Portuguese) Hawkish/Dovish Sentiment Correlation',

        'm4.title': 'US\u2013Brazil Income Inequality & Labor Dynamics',
        'm4.desc': '6-file modular R pipeline comparing multi-decade Gini trajectories, top-to-bottom income ratios, gender labor force participation gaps, and indexed quarterly real wages (<code>2012 = 100</code>) across both economies.',
        'm4.caption': 'US\u2013Brazil Gini Trajectories, Gender LFPR Gaps & Indexed Real Wages (2012 = 100)',

        'm1.tagOls': 'OLS Econometrics',
        'm1.title': 'Policy Rate Transmission (Fed Funds vs. Selic)',
        'm1.desc': 'Econometric OLS regression pipeline quantifying interest rate pass-through, sovereign rate spreads, and monetary cycle asymmetries between the US Federal Reserve and the Central Bank of Brazil.',
        'm1.caption': 'Fed Funds vs. Selic Policy Rate Pass-Through & Spread Behavior',

        'stack.eyebrow': 'Capabilities',
        'stack.title': 'Technical Stack & Quantitative Methods',
        'stack.s1Title': 'Python & Econometrics',
        'stack.s1Desc': '<code>pandas</code>, <code>numpy</code>, <code>statsmodels</code>, <code>scikit-learn</code>, <code>matplotlib</code>, <code>requests</code>, <code>beautifulsoup4</code>. Stationarity testing (ADF), HAC standard errors, expanding-window validation, and domain NLP.',
        'stack.s2Title': 'R & Statistical Graphics',
        'stack.s2Desc': '<code>tidyverse</code>, <code>ggplot2</code>, <code>patchwork</code>, <code>jsonlite</code>, <code>scales</code>. Publication-grade multi-panel visualizations, index normalization, and cross-country panel comparisons.',
        'stack.s3Title': 'SQL & Data Engineering',
        'stack.s3Desc': '3NF relational schema design, SQLite, DDL/views, CTEs, and window functions (<code>LAG</code>, <code>RANK</code>, <code>NTILE</code>, <code>FIRST_VALUE</code>). Idempotent ETL pipelines pulling live API data.',
        'stack.s4Title': 'Web & Financial Modeling',
        'stack.s4Desc': 'HTML5, CSS3, JavaScript, GitHub Pages, custom DNS management, Excel DCF valuation with sensitivity tables, and corporate finance modeling.',

        'about.eyebrow': 'Academic & Leadership Profile',
        'about.title': 'Bridging quantitative modeling with cross-border economic context.',
        'about.p1': 'I am a junior at <strong>Lake Forest College</strong> (May 2027, GPA 3.6/4.0) pursuing a dual major in <strong>Economics and Data Science (Computer Science Track)</strong> with a minor in Spanish, alongside exchange coursework in European Economy and International Business at <strong>Universidad Aut\u00f3noma de Barcelona (UAB)</strong>.',
        'about.p2': 'On campus, I serve as a Student Senator Representative on the <strong>Student Activity Finance Board (SAFB)</strong>, adjudicating a ~$200,000 annual budget across 50+ student organizations, and hold membership in <strong>Omicron Delta Epsilon</strong> (International Economics Honor Society).',

        'edu1.date': 'Expected May 2027',
        'edu1.desc': 'B.A. in Economics & Data Science (CS Track) \u2022 Presidential & Davis UWC Scholar',
        'edu2.date': 'Spring 2026',
        'edu2.desc': 'Study Abroad Program \u2022 European Economy & International Business',
        'edu3.date': '2024 \u2013 2026',
        'edu3.title': 'Finance & Quant Simulations',
        'edu3.desc': 'JPMorgan Chase Quantitative Research \u2022 Bank of America Investment Banking (DCF)',

        'contact.eyebrow': 'Get in Touch',
        'contact.title': 'Open to Economics, Data Science & Quantitative Analyst roles.',
        'contact.lead': 'Reach out directly via email or explore my repositories and full resume below.',
        'contact.copyBtn': 'Copy Email',
        'contact.copied': 'Copied!',

        'footer.hosted': 'Hosted on GitHub Pages \u2022 lucasfreires.dev'
    },

    'pt-BR': {
        'meta.title': 'Lucas Freires de Almeida | Economia e Ci\u00eancia de Dados',
        'meta.description': 'Portf\u00f3lio de Lucas Freires de Almeida \u2014 Modelagem macroecon\u00f4mica EUA\u2013Brasil, econometria, NLP e engenharia de dados em Python, R e SQL.',
        'nav.projects': 'Projetos',
        'nav.stack': 'Stack T\u00e9cnica',
        'nav.about': 'Forma\u00e7\u00e3o',
        'nav.contact': 'Contato',

        'hero.eyebrow': 'Economia & Ci\u00eancia de Dados \u2022 Lake Forest College \u201927',
        'hero.title': 'Macroeconomia emp\u00edrica, econometria e engenharia de dados em tempo real.',
        'hero.lead': 'Desenvolvo pipelines anal\u00edticos modulares em <strong>Python</strong>, <strong>R</strong> e <strong>SQL</strong> \u2014 conectados diretamente a APIs oficiais de bancos centrais e institutos estat\u00edsticos (FRED, Banco Central do Brasil, Banco Mundial) para modelar transmiss\u00e3o de pol\u00edtica monet\u00e1ria, c\u00e2mbio e mercado de trabalho.',
        'hero.ctaProjects': 'Explorar Projetos EUA\u2013Brasil',
        'hero.ctaResume': 'Baixar Curr\u00edculo (PDF)',

        'metrics.obsValue': '26.195',
        'metrics.obsLabel': 'Observa\u00e7\u00f5es via API coletadas em 16 s\u00e9ries macro dos EUA e Brasil',
        'metrics.modulesValue': '5 / 5',
        'metrics.modulesLabel': 'M\u00f3dulos completos de econometria, NLP, ML e data warehouse SQL',
        'metrics.langValue': '3 Idiomas',
        'metrics.langLabel': 'Portugu\u00eas (nativo), ingl\u00eas e espanhol \u2014 aplicados em NLP bil\u00edngue',

        'projects.eyebrow': 'Reposit\u00f3rio Principal',
        'projects.title': 'Su\u00edte de Modelagem Macroecon\u00f4mica EUA\u2013Brasil',
        'projects.repoLink': 'Reposit\u00f3rio GitHub \u2197',
        'projects.docsLink': 'Documenta\u00e7\u00e3o Online \u2197',

        'filter.all': 'Todos os M\u00f3dulos (5)',
        'filter.python': 'Python & ML',
        'filter.r': 'R & Econometria',
        'filter.sql': 'SQL & Engenharia de Dados',

        'card.zoom': 'Clique para ampliar',
        'card.viewCode': 'Ver C\u00f3digo do M\u00f3dulo \u2192',

        'm5.title': 'Data Warehouse SQL Macroecon\u00f4mico Transfronteiri\u00e7o',
        'm5.desc': 'Banco SQLite normalizado (<code>schema.sql</code>) e ETL idempotente em Python ingerindo <strong>26.195 observa\u00e7\u00f5es em tempo real</strong> em 16 indicadores. Inclui consultas anal\u00edticas com fun\u00e7\u00f5es de janela (<code>LAG</code>, <code>NTILE</code>, m\u00e9dias m\u00f3veis) alimentando um dashboard comparativo de 3 pain\u00e9is.',
        'm5.caption': 'Data Warehouse Macro SQL \u2014 Dashboard Anal\u00edtico em 3 Pain\u00e9is',

        'm3.title': 'Modelagem do C\u00e2mbio USD/BRL e Backtest Walk-Forward',
        'm3.desc': 'Pipeline modular de 6 arquivos avaliando determinantes macroecon\u00f4micos contempor\u00e2neos e defasados em 1 m\u00eas com testes ADF de estacionariedade e regress\u00f5es HAC de Newey-West. A regress\u00e3o Ridge em janela expansiva atingiu <strong>55,8% de acerto direcional</strong> frente ao passeio aleat\u00f3rio de Meese-Rogoff.',
        'm3.caption': 'Backtest Walk-Forward de ML para USD/BRL vs. Passeio Aleat\u00f3rio (Meese-Rogoff)',

        'm2.tagNlp': 'NLP Bil\u00edngue',
        'm2.title': 'Pipeline Bil\u00edngue de Sentimento de Bancos Centrais',
        'm2.desc': 'Pipeline de NLP com l\u00e9xico econ\u00f4mico pr\u00f3prio avaliando 40 comunicados do Federal Reserve (ingl\u00eas) e do COPOM/BCB (portugu\u00eas) frente \u00e0s decis\u00f5es subsequentes de juros (<strong>r = 0,702</strong> COPOM; <strong>r = 0,483</strong> FOMC).',
        'm2.caption': 'Correla\u00e7\u00e3o de Sentimento Hawkish/Dovish: FOMC (EN) vs. COPOM (PT)',

        'm4.title': 'Desigualdade de Renda e Mercado de Trabalho EUA\u2013Brasil',
        'm4.desc': 'Pipeline modular em R com 6 arquivos comparando trajet\u00f3rias de Gini, raz\u00f5es de renda entre extremos, diferen\u00e7as de participa\u00e7\u00e3o feminina na for\u00e7a de trabalho e sal\u00e1rios reais trimestrais indexados (<code>2012 = 100</code>) nas duas economias.',
        'm4.caption': 'Trajet\u00f3rias de Gini, Gap de G\u00eanero na For\u00e7a de Trabalho e Sal\u00e1rio Real (2012 = 100)',

        'm1.tagOls': 'Econometria MQO',
        'm1.title': 'Transmiss\u00e3o da Taxa de Juros (Fed Funds vs. Selic)',
        'm1.desc': 'Pipeline econom\u00e9trico (MQO/OLS) quantificando o repasse da taxa de juros, o spread soberano e as assimetrias de ciclo monet\u00e1rio entre o Federal Reserve (EUA) e o Banco Central do Brasil.',
        'm1.caption': 'Repasse da Taxa B\u00e1sica e Comportamento do Spread: Fed Funds vs. Selic',

        'stack.eyebrow': 'Compet\u00eancias',
        'stack.title': 'Stack T\u00e9cnica e M\u00e9todos Quantitativos',
        'stack.s1Title': 'Python e Econometria',
        'stack.s1Desc': '<code>pandas</code>, <code>numpy</code>, <code>statsmodels</code>, <code>scikit-learn</code>, <code>matplotlib</code>, <code>requests</code>, <code>beautifulsoup4</code>. Testes de estacionariedade (ADF), erros-padr\u00e3o HAC, valida\u00e7\u00e3o em janela expansiva e NLP aplicado.',
        'stack.s2Title': 'R e Visualiza\u00e7\u00e3o Estat\u00edstica',
        'stack.s2Desc': '<code>tidyverse</code>, <code>ggplot2</code>, <code>patchwork</code>, <code>jsonlite</code>, <code>scales</code>. Visualiza\u00e7\u00f5es multipainel de n\u00edvel de publica\u00e7\u00e3o, normaliza\u00e7\u00e3o de \u00edndices e compara\u00e7\u00f5es em painel.',
        'stack.s3Title': 'SQL e Engenharia de Dados',
        'stack.s3Desc': 'Modelagem relacional em 3FN, SQLite, DDL/views, CTEs e fun\u00e7\u00f5es de janela (<code>LAG</code>, <code>RANK</code>, <code>NTILE</code>, <code>FIRST_VALUE</code>). Pipelines ETL idempotentes com dados ao vivo de APIs.',
        'stack.s4Title': 'Web e Modelagem Financeira',
        'stack.s4Desc': 'HTML5, CSS3, JavaScript, GitHub Pages, gerenciamento de DNS, valuation DCF em Excel com tabelas de sensibilidade e finan\u00e7as corporativas.',

        'about.eyebrow': 'Forma\u00e7\u00e3o e Lideran\u00e7a',
        'about.title': 'Conectando modelagem quantitativa ao contexto econ\u00f4mico internacional.',
        'about.p1': 'Sou graduando em pen\u00faltimo ano no <strong>Lake Forest College</strong> (formatura prevista em maio de 2027, GPA 3,6/4,0), cursando dupla gradua\u00e7\u00e3o em <strong>Economia e Ci\u00eancia de Dados (trilha de Ci\u00eancia da Computa\u00e7\u00e3o)</strong> com minor em Espanhol, al\u00e9m de interc\u00e2mbio em Economia Europeia e Neg\u00f3cios Internacionais na <strong>Universidad Aut\u00f3noma de Barcelona (UAB)</strong>.',
        'about.p2': 'No campus, atuo como representante no <strong>Student Activity Finance Board (SAFB)</strong>, analisando um or\u00e7amento anual de cerca de US$ 200 mil distribu\u00eddo entre mais de 50 organiza\u00e7\u00f5es estudantis, e integro a <strong>Omicron Delta Epsilon</strong> (Sociedade Internacional de Honra em Economia).',

        'edu1.date': 'Previs\u00e3o: Maio de 2027',
        'edu1.desc': 'Bacharelado em Economia e Ci\u00eancia de Dados (CC) \u2022 Bolsista Presidential e Davis UWC',
        'edu2.date': '1\u00ba Semestre de 2026',
        'edu2.desc': 'Interc\u00e2mbio Acad\u00eamico \u2022 Economia Europeia e Neg\u00f3cios Internacionais',
        'edu3.date': '2024 \u2013 2026',
        'edu3.title': 'Simula\u00e7\u00f5es em Finan\u00e7as e Quant',
        'edu3.desc': 'JPMorgan Chase (Pesquisa Quantitativa) \u2022 Bank of America (Investment Banking / DCF)',

        'contact.eyebrow': 'Contato',
        'contact.title': 'Aberto a oportunidades em Economia, Ci\u00eancia de Dados e An\u00e1lise Quantitativa.',
        'contact.lead': 'Entre em contato por e-mail ou explore meus reposit\u00f3rios e curr\u00edculo completo abaixo.',
        'contact.copyBtn': 'Copiar E-mail',
        'contact.copied': 'Copiado!',

        'footer.hosted': 'Hospedado no GitHub Pages \u2022 lucasfreires.dev'
    }
};

let currentLang = 'en';

function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get('lang') || '').toLowerCase();
    if (urlLang === 'pt' || urlLang === 'pt-br') return 'pt-BR';
    if (urlLang === 'en' || urlLang === 'en-us') return 'en';

    try {
        const saved = localStorage.getItem('preferredLang');
        if (saved && translations[saved]) return saved;
    } catch {
        // Ignore storage access errors in restricted modes
    }

    return 'en';
}

function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    currentLang = translations[lang] ? lang : 'en';

    document.documentElement.lang = currentLang;
    document.title = dict['meta.title'];

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) {
        metaDesc.setAttribute('content', dict['meta.description']);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.dataset.i18nHtml;
        if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    try {
        localStorage.setItem('preferredLang', currentLang);
    } catch {
        // Ignore storage access errors
    }
}

window.getTranslation = (key) => {
    return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || '';
};

document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(detectInitialLang());

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });
});