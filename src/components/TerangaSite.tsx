/* eslint-disable @next/next/no-html-link-for-pages -- Full document navigation intentionally preserves the correct HTML language. */
import Head from 'next/head';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Language, tr, navigation, expertise, solutions, sectors, steps, commitments } from './siteContent';
import Academy from './Academy';

const email = 'contact@teranga-ia.com';
const linkedin = 'https://www.linkedin.com/company/94286455';
const domain = 'https://teranga-ia.com';

export default function TerangaSite({ language }: { language: Language }) {
  const t = (fr: string, en: string) => language === 'fr' ? fr : en;
  const [menu, setMenu] = useState(false);
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'|'timeout'|'invalid'>('idle');
  const menuButton = useRef<HTMLButtonElement>(null);
  const sending = useRef(false);
  const privacyPath = language === 'fr' ? '/confidentialite' : '/en/privacy';
  useEffect(() => {
    if (!menu) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenu(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [menu]);
  const title = t('Teranga IA | Conseil, ingénierie IA & Data, formation', 'Teranga IA | AI & Data Consulting, Engineering and Training');
  const description = t('Teranga IA accompagne les entreprises et institutions dans leur transformation IA et data : stratégie, agents IA, RAG, data engineering, MLOps, BI et formations sur mesure.', 'Teranga IA helps companies and institutions transform through AI and data: strategy, AI agents, RAG, data engineering, MLOps, BI and tailored training.');
  const choose = (value: string) => { if (!sending.current) { setTopic(value); setStatus('idle'); } };
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([key, value]) => [key, String(value).trim()])
    );
    // Reject whitespace-only text without discarding the user's enquiry.
    if (!values.name || !values.message) {
      setStatus('invalid');
      form.querySelector<HTMLElement>(!values.name ? '[name="name"]' : '[name="message"]')?.focus();
      return;
    }
    sending.current = true;
    setStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://formspree.io/f/xeelabyw', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...values, language }), signal: controller.signal
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset(); setTopic(''); setStatus('success');
    } catch {
      setStatus(controller.signal.aborted ? 'timeout' : 'error');
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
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
      <link rel="icon" href="/images/logo.png" /><link rel="preload" as="image" href="/images/intelligence-hero.webp" media="(min-width: 701px)" fetchPriority="high" /><link rel="preload" as="image" href="/images/intelligence-hero-mobile.webp" media="(max-width: 700px)" fetchPriority="high" />
    </Head>
    <a className="skip" href="#main">{t('Aller au contenu','Skip to content')}</a>
    <header className="masthead">
      <div className="shell nav-inner">
        <a className="brand" href={language === 'fr' ? '/' : '/en'} >
          <Image unoptimized src="/images/logo-128.webp" alt="" width="42" height="42" /><span>Teranga<span>IA</span><small>AI · DATA · CONSULTING</small></span>
        </a>
        <button ref={menuButton} type="button" className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label={t('Menu de navigation','Navigation menu')} aria-expanded={menu} aria-controls="navigation">{menu ? '×' : '☰'}</button>
        <nav id="navigation" className={menu ? 'nav-links is-open' : 'nav-links'} aria-label={t('Navigation principale','Main navigation')}>
          {navigation.map(n=><a key={n.id} href={'#'+n.id} onClick={()=>setMenu(false)}>{tr(language,n.label)}</a>)}
          <div className="languages" role="group" aria-label={t('Langue','Language')}><a href="/" lang="fr" aria-current={language==='fr'?'page':undefined}>FR</a><span>/</span><a href="/en" lang="en" aria-current={language==='en'?'page':undefined}>EN</a></div>
          <a className="btn btn-small" href="#contact" onClick={()=>setMenu(false)}>{t('Parlons de votre projet','Let’s talk')}</a>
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
            <div className="hero-actions"><a className="btn btn-light" href="#contact" onClick={()=>choose(t('Diagnostic IA','AI discovery'))}>{t('Réserver un diagnostic','Book a discovery call')}</a><a className="ghost" href="#expertise">{t('Découvrir nos expertises','Explore capabilities')} <span>↓</span></a></div>
          </div>
          <div className="hero-art"><picture><source media="(max-width: 700px)" srcSet="/images/intelligence-hero-mobile.webp"/><Image unoptimized width={1400} height={933} src="/images/intelligence-hero.webp" alt={t('Sculpture de verre bleu représentant un réseau d’intelligence artificielle','Blue glass sculpture representing an artificial intelligence network')} loading="eager" fetchPriority="high"/></picture><div className="art-caption"><span className="art-dot"/><span>AI & DATA<br/><small>{t('De la stratégie à la production','From strategy to production')}</small></span></div></div>
        </div>
        <div className="shell hero-bottom">
          <span>{t('Conseil stratégique','Strategic advisory')}</span><span>{t('Ingénierie & déploiement','Engineering & deployment')}</span><span>{t('Formation & transfert','Training & enablement')}</span>
        </div>
      </section>
      <section className="section expertise-section" id="expertise"><span id="gains" className="legacy-anchor"/><span id="offres" className="legacy-anchor"/><span id="services" className="legacy-anchor"/>
        <div className="shell">
          <div className="section-head"><div><p className="kicker">{t('Nos expertises','Our capabilities')}</p><h2>{t('Des compétences qui transforment.','Capabilities that transform.')}</h2></div><p>{t('Une approche intégrée pour concevoir, construire et industrialiser les solutions dont votre organisation a réellement besoin.','An integrated approach to designing, building and scaling the solutions your organisation genuinely needs.')}</p></div>
          <div className="expertise-grid">{expertise.map(item=><article className="expertise-card" key={item.title[0]}><div className="card-top"><span className="icon-tile" aria-hidden="true">{item.symbol}</span><a className="expertise-link" href="#contact" onClick={()=>choose(tr(language,item.title))} aria-label={t('Discuter de : ','Discuss: ')+tr(language,item.title)}>{t('Discuter','Discuss')}</a></div><h3>{tr(language,item.title)}</h3><p>{tr(language,item.description)}</p><div className="tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div>
        </div>
      </section>
      <section className="section solutions-section" id="solutions"><span id="projets" className="legacy-anchor"/>
        <div className="shell"><div className="section-head"><div><p className="kicker">{t('Solutions & cas d’usage','Solutions & use cases')}</p><h2>{t('Conçues pour résoudre de vrais enjeux.','Built for real business challenges.')}</h2></div><p>{t('Des exemples de solutions que nous pouvons adapter à vos données, à vos équipes et à votre environnement métier.','Examples of solutions we can tailor to your data, people and business environment.')}</p></div>
        <div className="solution-grid">{solutions.map((s,i)=><article key={s.id} className={'solution-card solution-'+i}><div className="solution-visual"><span>{s.tag}</span><div className="shape-set"><div/><div/><div/><b aria-hidden="true">{s.icon}</b></div></div><div className="solution-body"><h3>{tr(language,s.title)}</h3><p>{tr(language,s.desc)}</p><div className="outcome">{tr(language,s.value)}</div><a href="#contact" onClick={()=>choose(tr(language,s.title))}>{t('Explorer cette solution','Explore this solution')}</a></div></article>)}</div>
        <div className="sector-wrap"><div><p className="kicker">{t('Vos secteurs','Your industries')}</p><h3>{t('Adaptée à votre contexte.','Tailored to your context.')}</h3></div><div className="sector-grid">{sectors.map(s=><article key={s.title[0]}><h4>{tr(language,s.title)}</h4><p>{tr(language,s.desc)}</p></article>)}</div></div>
        </div>
      </section>
      <section className="section method-section" id="method">
        <div className="shell"><div className="section-head"><div><p className="kicker">{t('Notre méthode','Our methodology')}</p><h2>{t('De l’ambition à la réalité.','From ambition to reality.')}</h2></div><p>{t('Une démarche progressive, collaborative et orientée vers la valeur. Chaque étape produit des livrables exploitables.','A phased, collaborative, value-driven approach. Every stage produces actionable deliverables.')}</p></div><div className="steps">{steps.map((s,i)=><article key={s.title[0]}><div className="step-number">0{i+1}</div><h3>{tr(language,s.title)}</h3><p>{tr(language,s.desc)}</p><div className="step-output">{tr(language,s.output)}</div></article>)}</div>
        <a className="btn btn-light" href="#contact" onClick={()=>choose(t('Diagnostic IA','AI discovery'))}>{t('Échangeons sur vos priorités','Discuss your priorities')}</a></div>
      </section>
      <Academy language={language} onSelect={choose}/>
      <section className="section about-section" id="about">
        <div className="shell about-layout"><div><p className="kicker">{t('Ce qui nous anime','What drives us')}</p><h2>{t('La technologie au service de l’humain.','Technology in service of people.')}</h2><p>{t('Teranga IA associe expertise technique, compréhension métier et pédagogie. Notre ambition est de rendre l’intelligence artificielle utile, maîtrisable et accessible aux organisations, de l’Afrique à l’international.','Teranga IA combines technical expertise, business understanding and education. Our ambition is to make artificial intelligence useful, manageable and accessible to organisations in Africa and beyond.')}</p><a className="ghost dark-ghost" href="#contact">{t('Collaborons ensemble','Let’s work together')}</a></div><div className="commitments">{commitments.map(c=><div key={c.title[0]}><span className="commit-mark" aria-hidden="true">✓</span><div><h3>{tr(language,c.title)}</h3><p>{tr(language,c.desc)}</p></div></div>)}</div></div>
      </section>
      <section className="section contact-section" id="contact">
        <div className="shell contact-layout"><div className="contact-intro"><p className="kicker">{t('Parlons de votre projet','Let’s talk about your project')}</p><h2>{t('Et si nous construisions la suite ensemble ?', 'What if we built what’s next, together?')}</h2><p>{t('Un premier échange pour comprendre votre contexte, identifier vos priorités et définir les prochaines étapes.','A first conversation to understand your context, identify priorities and define the next steps.')}</p><a className="contact-email" href={'mailto:'+email}>{email}</a><a className="social-link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div>
        <form className="contact-form" onSubmit={submit} aria-busy={status==='sending'}>
          <div className="form-grid"><label>{t('Nom complet','Full name')} *<input name="name" autoComplete="name" maxLength={150} required placeholder={t('Votre nom','Your name')}/></label><label>{t('E-mail professionnel','Work email')} *<input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="nom@organisation.com"/></label></div>
          <label>{t('Organisation','Organisation')}<input name="company" autoComplete="organization" maxLength={200} placeholder={t('Nom de votre structure','Organisation name')}/></label>
          <label>{t('Objet de votre demande','What can we help with?')}<input name="topic" maxLength={200} value={topic} onChange={e=>setTopic(e.target.value)} placeholder={t('Conseil, développement, formation…','Consulting, development, training…')}/></label>
          <label>{t('Votre message','Your message')} *<textarea name="message" rows={5} maxLength={5000} required placeholder={t('Décrivez votre besoin, vos objectifs ou vos contraintes…','Describe your needs, goals or constraints…')}/></label>
          <p className="privacy-note">{t('Les informations fournies servent à traiter votre demande. Le formulaire est transmis via Formspree. Évitez les données sensibles ou confidentielles.','Your information is used to process your enquiry. The form is delivered via Formspree. Please do not include sensitive or confidential data.')} <a href={privacyPath}>{t('En savoir plus sur vos données','Learn more about your information')}</a>.</p>
          <button className="btn" type="submit" disabled={status==='sending'}>{status==='sending'?t('Envoi en cours…','Sending…'):t('Envoyer ma demande','Send my enquiry')}</button>
          <div role="status" aria-live="polite">{status==='success'&&<p className="form-status success">{t('Merci, votre message a bien été transmis.','Thank you, your message has been sent.')}</p>}{status==='invalid'&&<p className="form-status error">{t('Veuillez renseigner votre nom et votre message avec du texte.','Please enter your name and message.')}</p>}{status==='timeout'&&<p className="form-status error">{t('La confirmation tarde à arriver. Votre message est conservé dans le formulaire ; vérifiez avant de réessayer ou contactez-nous directement.','The confirmation is taking longer than expected. Your message is kept in the form; check before retrying or email us directly.')} <a href={'mailto:'+email}>{email}</a>.</p>}{status==='error'&&<p className="form-status error">{t('L’envoi a échoué. Réessayez ou écrivez-nous directement.','Sending failed. Try again or email us directly.')} <a href={'mailto:'+email}>{email}</a>.</p>}</div>
        </form></div>
      </section>
    </main>
    <footer><div className="shell footer-top"><div><a className="brand" href={language==='fr'?'/':'/en'}><Image unoptimized src="/images/logo-128.webp" width="42" height="42" alt=""/><span>Teranga<span>IA</span><small>AI · DATA · CONSULTING</small></span></a><p>{t('Conseil, ingénierie IA & Data et formation. Des ambitions aux résultats.','AI and data advisory, engineering and training. From ambition to results.')}</p></div><div><h3>{t('Explorer','Explore')}</h3>{navigation.map(n=><a key={n.id} href={'#'+n.id}>{tr(language,n.label)}</a>)}</div><div><h3>{t('Nous contacter','Get in touch')}</h3><a href={'mailto:'+email}>{email}</a><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="#contact">{t('Formulaire de contact','Contact form')}</a><a href={privacyPath}>{t('Confidentialité et données','Privacy and data')}</a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Teranga IA. {t('Tous droits réservés.','All rights reserved.')}</span><div><a href="/" lang="fr">Français</a><a href="/en" lang="en">English</a></div><a href="#main">{t('Retour en haut','Back to top')} ↑</a></div></footer>
  </>;
}
