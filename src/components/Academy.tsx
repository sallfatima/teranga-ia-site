import type { Language } from './siteContent';
import { courseGroups, courses, tr } from './siteContent';

// The full catalogue and programme templates are rendered at build time.
// A small browser controller provides filtering and the native dialog.
export default function Academy({ language }: { language: Language }) {
  const t = (fr: string, en: string) => language === 'fr' ? fr : en;
  const groupName = (key: string) => {
    const group = courseGroups.find(g => g.key === key);
    return group ? tr(language, group.label) : key;
  };
  return <section className="section academy-section" id="academy">
    <span id="formations" className="legacy-anchor"/>
    <div className="shell">
      <div className="section-head academy-heading">
        <div><p className="kicker">Teranga IA Academy</p><h2>{t('Apprenez. Pratiquez. Transformez.','Learn. Build. Transform.')}</h2></div>
        <p>{t('Des formations opérationnelles pour les métiers, managers et équipes techniques. En présentiel ou à distance, en français ou en anglais.','Practical training for business professionals, managers and technical teams. In person or remote, in French or English.')}</p>
      </div>
      <div className="academy-format">
        <div><span className="format-symbol" aria-hidden="true">◎</span><strong>{t('Présentiel & à distance','In-person & remote')}</strong></div>
        <div><span className="format-symbol" aria-hidden="true">◇</span><strong>{t('Ateliers & projets pratiques','Workshops & practical projects')}</strong></div>
        <div><span className="format-symbol" aria-hidden="true">FR / EN</span><strong>{t('Formations bilingues','Bilingual training')}</strong></div>
      </div>
      <div className="academy-toolbar">
        <label className="course-search">
          <span>{t('Rechercher une formation','Search for a course')}</span>
          <span className="search-field"><span className="search-icon" aria-hidden="true"/><input type="search" placeholder={t('Ex. Power BI, RAG, Python…','e.g. Power BI, RAG, Python…')}/></span>
        </label>
        <div className="academy-count" role="status" aria-live="polite">
          <strong data-course-count>{courses.length}</strong> <span data-count-label data-singular={t('formation proposée','course found')} data-plural={t('formations proposées','courses found')}>{t('formations proposées','courses found')}</span>
          <button hidden type="button" className="reset-courses" data-course-reset>{t('Réinitialiser','Reset')}</button>
        </div>
      </div>
      <div className="filter-bar academy-filters" role="group" aria-label={t('Filtrer les formations','Filter courses')}>
        {courseGroups.map(g => <button type="button" className={g.key==='all'?'active':''} key={g.key} aria-pressed={g.key==='all'} data-course-filter={g.key}>{tr(language,g.label)} <span className="filter-count">{courses.filter(c => g.key==='all' || c.category===g.key).length}</span></button>)}
      </div>
      <div className="course-grid academy-grid">
        {courses.map((c,i) => <article key={c.id} data-course-id={c.id} data-category={c.category} data-search={[tr(language,c.title),tr(language,c.desc),tr(language,c.level),...c.topics,...c.modules.map(m=>tr(language,m))].join(' ')} className={'course-card academy-course category-'+c.category} style={{animationDelay:Math.min(i*45,180)+'ms'}}>
          <div className="course-banner">
            <span className="course-category">{groupName(c.category)}</span><strong className="course-mark" aria-hidden="true">{c.mark}</strong>
          </div>
          <div className="course-content">
            <span className="level">{tr(language,c.level)}</span>
            <h3>{tr(language,c.title)}</h3><p>{tr(language,c.desc)}</p>
            <div className="tags">{c.topics.map(topic=><span key={topic}>{topic}</span>)}</div>
            <button type="button" className="course-details" data-open-course={c.id} aria-label={t('Voir le programme : ','View syllabus: ')+tr(language,c.title)}>{t('Voir le programme','View syllabus')}</button>
          </div>
        </article>)}
      </div><div className="course-empty" hidden><h3>{t('Aucune formation trouvée','No courses found')}</h3><p>{t('Essayez un autre mot-clé ou explorez tous nos parcours.','Try another keyword or explore all programmes.')}</p><button className="btn" type="button" data-course-reset>{t('Voir toutes les formations','View all courses')}</button></div>
      <div className="academy-call"><div><strong>{t('Un parcours conçu pour votre équipe ?', 'A learning path designed for your team?')}</strong><p>{t('Ateliers pratiques, accompagnement de projets et programmes adaptés à vos besoins.','Practical workshops, project coaching and programmes tailored to your needs.')}</p></div><a className="btn" href="#contact" data-topic={t('Formation sur mesure','Custom training')}>{t('Construire mon parcours','Build my programme')}</a></div>
    </div>
    <dialog className="course-dialog" aria-labelledby="course-dialog-title"/>
    {courses.map(selected => <template key={selected.id} data-course-template={selected.id}><div className={'dialog-inner category-'+selected.category}>
        <div className="dialog-header">
          <div><p className="kicker">{groupName(selected.category)}</p><h2 id="course-dialog-title">{tr(language,selected.title)}</h2><span className="dialog-level">{tr(language,selected.level)}</span></div>
          <button type="button" className="dialog-close" data-close-course aria-label={t('Fermer la fiche','Close course details')}>×</button>
        </div>
        <div className="dialog-content">
          <p className="dialog-description">{tr(language,selected.desc)}</p>
          <section><h3>{t('À qui s’adresse cette formation ?','Who is this course for?')}</h3><p>{tr(language,selected.audience)}</p></section>
          <section><h3>{t('Programme proposé','Proposed syllabus')}</h3><ol className="module-list">{selected.modules.map((m,i)=><li key={m[0]}><span>{String(i+1).padStart(2,'0')}</span><strong>{tr(language,m)}</strong></li>)}</ol></section>
          <section className="course-project"><h3>{t('Mise en pratique','Hands-on project')}</h3><p>{tr(language,selected.project)}</p></section>
          <p className="course-note">{t('Le contenu, la durée et les modalités sont ajustés selon votre niveau, votre équipe et vos objectifs.','Content, duration and delivery are tailored to your level, team and goals.')}</p>
        </div>
        <div className="dialog-actions"><button type="button" data-close-course className="course-details">{t('Retour au catalogue','Back to catalogue')}</button><a className="btn" href="#contact" data-topic={tr(language,selected.title)} data-close-course>{t('Demander cette formation','Enquire about this course')}</a></div>
      </div></template>)}
  </section>;
}
