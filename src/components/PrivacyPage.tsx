/* eslint-disable @next/next/no-html-link-for-pages -- Full document navigation intentionally preserves the correct HTML language. */
import Head from 'next/head';
import Image from 'next/image';
import type { Language } from './siteContent';

const domain = 'https://teranga-ia.com';
const email = 'contact@teranga-ia.com';

export default function PrivacyPage({ language }: { language: Language }) {
  const fr = language === 'fr';
  const t = (a: string, b: string) => fr ? a : b;
  const title = t('Confidentialité et données | Teranga IA', 'Privacy and data | Teranga IA');
  return <>
    <Head>
      <title>{title}</title><link rel="preload" href="/fonts/Roboto-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <meta name="description" content={t('Informations sur les données transmises lors d’une demande de contact à Teranga IA.', 'Information about data submitted through Teranga IA’s contact form.')}/>
      <link rel="canonical" href={domain+(fr?'/confidentialite':'/en/privacy')}/>
      <link rel="alternate" href={domain+'/confidentialite'} hrefLang="fr"/>
      <link rel="alternate" href={domain+'/en/privacy'} hrefLang="en"/>
      <link rel="alternate" href={domain+'/confidentialite'} hrefLang="x-default"/>
    </Head>
    <a className="skip" href="#main">{t('Aller au contenu','Skip to content')}</a>
    <header className="masthead"><div className="shell nav-inner"><a className="brand" href={fr?'/':'/en'} ><Image unoptimized src="/images/logo-128.webp" width="42" height="42" alt=""/><span>Teranga<span>IA</span><small>AI · DATA · CONSULTING</small></span></a><div className="languages" role="group" aria-label={t('Langue','Language')}><a href="/confidentialite" lang="fr" aria-current={fr?'page':undefined}>FR</a><a href="/en/privacy" lang="en" aria-current={!fr?'page':undefined}>EN</a></div></div></header>
    <main id="main" className="section privacy-page"><div className="shell">
      <h1>{t('Confidentialité et données','Privacy and data')}</h1>
      <p>{t('Cette page explique comment les informations que vous saisissez dans le formulaire de contact sont utilisées.','This page explains how the information you enter in the contact form is used.')}</p>
      <h2>{t('Informations transmises','Information submitted')}</h2>
      <p>{t('Le formulaire demande votre nom, votre adresse e-mail et votre message. L’organisation et l’objet sont facultatifs. Merci de ne pas y inclure de données sensibles, de mots de passe ou de documents confidentiels.','The form requests your name, email address and message. Organisation and subject are optional. Please do not include sensitive data, passwords or confidential documents.')}</p>
      <h2>{t('Finalité et destinataires','Purpose and recipients')}</h2>
      <p>{t('Les informations sont transmises pour traiter votre demande, répondre à vos questions et organiser les échanges nécessaires. Le service Formspree assure la transmission du formulaire. Le site est hébergé par Vercel.','Information is submitted to handle your enquiry, answer questions and arrange any necessary follow-up. Formspree delivers the contact form. The site is hosted by Vercel.')}</p>
      <h2>{t('Questions et demandes relatives à vos données','Questions and requests about your data')}</h2>
      <p>{t('Pour obtenir des précisions sur le traitement, la conservation de vos informations ou demander leur rectification ou suppression, contactez-nous à l’adresse suivante :','To ask about processing, retention, or request correction or deletion of your information, contact us at:')} <a href={'mailto:'+email}>{email}</a>.</p>
      <div className="privacy-actions"><a className="btn" href={fr?'/#contact':'/en#contact'}>{t('Nous contacter','Contact us')}</a><a className="ghost" href={fr?'/':'/en'}>{t('Retour à l’accueil','Back to home')}</a></div>
    </div></main>
    <footer><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Teranga IA</span><a href={fr?'/':'/en'}>{t('Accueil','Home')}</a></div></footer>
  </>;
}
