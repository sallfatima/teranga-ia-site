import Head from 'next/head';
import { useState, FormEvent } from 'react';
import { Language, tr, navigation, expertise, solutions, sectors, steps, courseGroups, courses, commitments } from './siteContent';

const email = 'contact@teranga-ia.com';
const linkedin = 'https://www.linkedin.com/company/94286455';
const domain = 'https://teranga-ia.com';

export default function TerangaSite({ language }: { language: Language }) {
  const t = (fr: string, en: string) => language === 'fr' ? fr : en;
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('all');
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  const title = t('Teranga IA | Conseil, ingénierie IA & Data, formation', 'Teranga IA | AI & Data Consulting, Engineering and Training');
  const description = t('Teranga IA accompagne les entreprises et institutions dans leur transformation IA et data : stratégie, agents IA, RAG, data engineering, MLOps, BI et formations sur mesure.', 'Teranga IA helps companies and institutions transform through AI and data: strategy, AI agents, RAG, data engineering, MLOps, BI and tailored training.');
  const choose = (value: string) => { setTopic(value); setStatus('idle'); };
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const response = await fetch('https://formspree.io/f/xeelabyw', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...values, language })
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset(); setTopic(''); setStatus('success');
    } catch { setStatus('error'); }
  }

  return <>
    <Head>
      <title>{title}</title><meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:title" content={title} /><meta property="og:description" content={description} />
      <meta property="og:type" content="website" /><meta property="og:url" content={domain + (language === 'en' ? '/en' : '/')} />
      <meta property="og:image" content={domain + '/images/intelligence-hero.webp'} />
      <meta property="og:locale" content={language === 'en' ? 'en_US' : 'fr_FR'} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={domain + (language === 'en' ? '/en' : '/')} />
      <link rel="alternate" href={domain + '/'} hrefLang="fr" /><link rel="alternate" href={domain + '/en'} hrefLang="en" />
      <link rel="alternate" href={domain + '/'} hrefLang="x-default" />
      <link rel="icon" href="/images/logo.png" /><link rel="preload" as="image" href="/images/intelligence-hero.webp" />
    </Head>
    <a className="skip" href="#main">{t('Aller au contenu','Skip to content')}</a>
    <header className="masthead">
      <div className="shell nav-inner">
        <a className="brand" href={language === 'fr' ? '/' : '/en'} aria-label="Teranga IA">
          <img src="/images/logo.png" alt="" width="42" height="42" /><span>Teranga<span>IA</span><small>AI · DATA · CONSULTING</small></span>
        </a>
        <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label={t('Menu de navigation','Navigation menu')} aria-expanded={menu} aria-controls="navigation">{menu ? '×' : '☰'}</button>
        <nav id="navigation" className={menu ? 'nav-links is-open' : 'nav-links'} aria-label={t('Navigation principale','Main navigation')}>
          {navigation.map(n=><a key={n.id} href={'#'+n.id} onClick={()=>setMenu(false)}>{tr(language,n.label)}</a>)}
          <div className="languages" aria-label={t('Langue','Language')}><a href="/" lang="fr" aria-current={language==='fr'?'page':undefined}>FR</a><span>/</span><a href="/en" lang="en" aria-current={language==='en'?'page':undefined}>EN</a></div>
          <a className="btn btn-small" href="#contact" onClick={()=>setMenu(false)}>{t('Parlons de votre projet','Let’s talk')} <span>↗</span></a>
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="hero">
        <div className="hero-layout shell">
          <div className="hero-copy">
            <div className="kicker hero-kicker"><span className="live-dot"/>{t('Cabinet de conseil & ingénierie','Advisory & engineering firm')}</div>
            <h1>{t('L’intelligence artificielle.','Artificial intelligence.')}<br/><em>{t('L’impact, en plus.','Real-world impact.')}</em></h1>
            <p>{t('Nous aidons les entreprises et les institutions à transformer leurs ambitions IA et data en solutions concrètes, fiables et durables.', 'We help businesses and institutions turn their AI and data ambitions into practical, reliable and lasting solutions.')}</p>
            <div className="hero-actions"><a className="btn btn-light" href="#contact" onClick={()=>choose(t('Diagnostic IA','AI discovery'))}>{t('Réserver un diagnostic','Book a discovery call')} <span>↗</span></a><a className="ghost" href="#expertise">{t('Découvrir nos expertises','Explore capabilities')} <span>↓</span></a></div>
          </div>
          <div className="hero-art"><img src="/images/intelligence-hero.webp" alt={t('Sculpture de verre bleu représentant un réseau d’intelligence artificielle','Blue glass sculpture representing an artificial intelligence network')} loading="eager"/><div className="art-caption"><span className="art-dot"/><span>AI & DATA<br/><small>{t('De la stratégie à la production','From strategy to production')}</small></span></div></div>
        </div>
        <div className="shell hero-bottom">
          <span>{t('Conseil stratégique','Strategic advisory')}</span><span>{t('Ingénierie & déploiement','Engineering & deployment')}</span><span>{t('Formation & transfert','Training & enablement')}</span>
        </div>
      </section>
      <section className="section expertise-section" id="expertise"><span id="gains" className="legacy-anchor"/><span id="offres" className="legacy-anchor"/><span id="services" className="legacy-anchor"/>
        <div className="shell">
          <div className="section-head"><div><p className="kicker">{t('Nos expertises','Our capabilities')}</p><h2>{t('Des compétences qui transforment.','Capabilities that transform.')}</h2></div><p>{t('Une approche intégrée pour concevoir, construire et industrialiser les solutions dont votre organisation a réellement besoin.','An integrated approach to designing, building and scaling the solutions your organisation genuinely needs.')}</p></div>
          <div className="expertise-grid">{expertise.map((item,i)=><article className="expertise-card" key={item.title[0]}><div className="card-top"><span className="icon-tile" aria-hidden="true">{item.symbol}</span><a className="arrow-link" href="#contact" onClick={()=>choose(tr(language,item.title))} aria-label={t('Discuter de : ','Discuss: ')+tr(language,item.title)}>↗</a></div><h3>{tr(language,item.title)}</h3><p>{tr(language,item.description)}</p><div className="tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div>
        </div>
      </section>
      <section className="section solutions-section" id="solutions"><span id="projets" className="legacy-anchor"/>
        <div className="shell"><div className="section-head"><div><p className="kicker">{t('Solutions & cas d’usage','Solutions & use cases')}</p><h2>{t('Conçues pour résoudre de vrais enjeux.','Built for real business challenges.')}</h2></div><p>{t('Des exemples de solutions que nous pouvons adapter à vos données, à vos équipes et à votre environnement métier.','Examples of solutions we can tailor to your data, people and business environment.')}</p></div>
        <div className="solution-grid">{solutions.map((s,i)=><article key={s.id} className={'solution-card solution-'+i}><div className="solution-visual"><span>{s.tag}</span><div className="shape-set"><div/><div/><div/><b aria-hidden="true">{s.icon}</b></div></div><div className="solution-body"><h3>{tr(language,s.title)}</h3><p>{tr(language,s.desc)}</p><div className="outcome"><span>↗</span>{tr(language,s.value)}</div><a href="#contact" onClick={()=>choose(tr(language,s.title))}>{t('Explorer cette solution','Explore this solution')} ↗</a></div></article>)}</div>
        <div className="sector-wrap"><div><p className="kicker">{t('Vos secteurs','Your industries')}</p><h3>{t('Adaptée à votre contexte.','Tailored to your context.')}</h3></div><div className="sector-grid">{sectors.map(s=><article key={s.title[0]}><h4>{tr(language,s.title)}</h4><p>{tr(language,s.desc)}</p></article>)}</div></div>
        </div>
      </section>
      <section className="section method-section" id="method">
        <div className="shell"><div className="section-head"><div><p className="kicker">{t('Notre méthode','Our methodology')}</p><h2>{t('De l’ambition à la réalité.','From ambition to reality.')}</h2></div><p>{t('Une démarche progressive, collaborative et orientée vers la valeur. Chaque étape produit des livrables exploitables.','A phased, collaborative, value-driven approach. Every stage produces actionable deliverables.')}</p></div><div className="steps">{steps.map((s,i)=><article key={s.title[0]}><div className="step-number">0{i+1}</div><h3>{tr(language,s.title)}</h3><p>{tr(language,s.desc)}</p><div className="step-output">{tr(language,s.output)} <span>↗</span></div></article>)}</div>
        <a className="btn btn-light" href="#contact" onClick={()=>choose(t('Diagnostic IA','AI discovery'))}>{t('Échangeons sur vos priorités','Discuss your priorities')} <span>↗</span></a></div>
      </section>
      <section className="section academy-section" id="academy"><span id="formations" className="legacy-anchor"/>
        <div className="shell"><div className="section-head"><div><p className="kicker">{t('Teranga IA Academy','Teranga IA Academy')}</p><h2>{t('Les compétences de demain, aujourd’hui.','Tomorrow’s skills, today.')}</h2></div><p>{t('Des formations opérationnelles pour les métiers, managers et équipes techniques. En présentiel ou à distance, en français ou en anglais.','Practical training for business professionals, managers and technical teams. In person or remote, in French or English.')}</p></div>
        <div className="filter-bar" aria-label={t('Filtrer les formations','Filter courses')}>{courseGroups.map(g=><button type="button" className={filter===g.key?'active':''} key={g.key} aria-pressed={filter===g.key} onClick={()=>setFilter(g.key)}>{tr(language,g.label)}</button>)}</div>
        <div className="course-grid">{courses.filter(c=>filter==='all'||filter===c.category).map(c=><article key={c.title[0]} className="course-card"><span className="level">{tr(language,c.level)}</span><h3>{tr(language,c.title)}</h3><p>{tr(language,c.desc)}</p><div className="tags">{c.topics.map(topic=><span key={topic}>{topic}</span>)}</div><a href="#contact" onClick={()=>choose(tr(language,c.title))}>{t('Demander le programme','Request the syllabus')} ↗</a></article>)}</div>
        <div className="academy-call"><div><strong>{t('Un parcours conçu pour votre équipe ?', 'A learning path designed for your team?')}</strong><p>{t('Ateliers pratiques, accompagnement de projets et programmes adaptés à vos besoins.','Practical workshops, project coaching and programmes tailored to your needs.')}</p></div><a className="btn" href="#contact" onClick={()=>choose(t('Formation sur mesure','Custom training'))}>{t('Construire mon parcours','Build my programme')} <span>↗</span></a></div>
        </div>
      </section>
      <section className="section about-section" id="about">
        <div className="shell about-layout"><div><p className="kicker">{t('Ce qui nous anime','What drives us')}</p><h2>{t('La technologie au service de l’humain.','Technology in service of people.')}</h2><p>{t('Teranga IA associe expertise technique, compréhension métier et pédagogie. Notre ambition est de rendre l’intelligence artificielle utile, maîtrisable et accessible aux organisations, de l’Afrique à l’international.','Teranga IA combines technical expertise, business understanding and education. Our ambition is to make artificial intelligence useful, manageable and accessible to organisations in Africa and beyond.')}</p><a className="ghost dark-ghost" href="#contact">{t('Collaborons ensemble','Let’s work together')} ↗</a></div><div className="commitments">{commitments.map(c=><div key={c.title[0]}><span className="commit-mark" aria-hidden="true">✓</span><div><h3>{tr(language,c.title)}</h3><p>{tr(language,c.desc)}</p></div></div>)}</div></div>
      </section>
      <section className="section contact-section" id="contact">
        <div className="shell contact-layout"><div className="contact-intro"><p className="kicker">{t('Parlons de votre projet','Let’s talk about your project')}</p><h2>{t('Et si nous construisions la suite ensemble ?', 'What if we built what’s next, together?')}</h2><p>{t('Un premier échange pour comprendre votre contexte, identifier vos priorités et définir les prochaines étapes.','A first conversation to understand your context, identify priorities and define the next steps.')}</p><a className="contact-email" href={'mailto:'+email}>{email} ↗</a><a className="social-link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-grid"><label>{t('Nom complet','Full name')} *<input name="name" autoComplete="name" required placeholder={t('Votre nom','Your name')}/></label><label>{t('E-mail professionnel','Work email')} *<input name="email" type="email" autoComplete="email" required placeholder="nom@organisation.com"/></label></div>
          <label>{t('Organisation','Organisation')}<input name="company" autoComplete="organization" placeholder={t('Nom de votre structure','Organisation name')}/></label>
          <label>{t('Objet de votre demande','What can we help with?')}<input name="topic" value={topic} onChange={e=>setTopic(e.target.value)} placeholder={t('Conseil, développement, formation…','Consulting, development, training…')}/></label>
          <label>{t('Votre message','Your message')} *<textarea name="message" rows={4} required placeholder={t('Décrivez votre besoin, vos objectifs ou vos contraintes…','Describe your needs, goals or constraints…')}/></label>
          <p className="privacy-note">{t('Les informations fournies servent à traiter votre demande. Le formulaire est transmis via Formspree. Évitez les données sensibles ou confidentielles.','Your information is used to process your enquiry. The form is delivered via Formspree. Please do not include sensitive or confidential data.')}</p>
          <button className="btn" type="submit" disabled={status==='sending'}>{status==='sending'?t('Envoi en cours…','Sending…'):t('Envoyer ma demande','Send my enquiry')} <span>↗</span></button>
          <div role="status" aria-live="polite">{status==='success'&&<p className="form-status success">{t('Merci, votre message a bien été transmis.','Thank you, your message has been sent.')}</p>}{status==='error'&&<p className="form-status error">{t('L’envoi a échoué. Réessayez ou écrivez-nous directement.','Sending failed. Try again or email us directly.')} <a href={'mailto:'+email}>{email}</a>.</p>}</div>
        </form></div>
      </section>
    </main>
    <footer><div className="shell footer-top"><div><a className="brand" href={language==='fr'?'/':'/en'}><img src="/images/logo.png" width="42" height="42" alt=""/><span>Teranga<span>IA</span><small>AI · DATA · CONSULTING</small></span></a><p>{t('Conseil, ingénierie IA & Data et formation. Des ambitions aux résultats.','AI and data advisory, engineering and training. From ambition to results.')}</p></div><div><h3>{t('Explorer','Explore')}</h3>{navigation.map(n=><a key={n.id} href={'#'+n.id}>{tr(language,n.label)}</a>)}</div><div><h3>{t('Nous contacter','Get in touch')}</h3><a href={'mailto:'+email}>{email}</a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="#contact">{t('Formulaire de contact','Contact form')} ↗</a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Teranga IA. {t('Tous droits réservés.','All rights reserved.')}</span><div><a href="/" lang="fr">Français</a><a href="/en" lang="en">English</a></div><a href="#main">{t('Retour en haut','Back to top')} ↑</a></div></footer>
  </>;
}
