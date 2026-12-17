import { useEffect, useRef, useState } from 'react';
import type { Course, Language } from './siteContent';
import { courseGroups, searchCourses, tr } from './siteContent';

export default function Academy({ language, onSelect }: { language: Language; onSelect: (topic: string) => void }) {
  const t = (fr: string, en: string) => language === 'fr' ? fr : en;
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Course | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = searchCourses(language, category, query);

  useEffect(() => {
    const element = dialog.current;
    if (selected && element && !element.open) element.showModal();
  }, [selected]);

  const close = () => {
    dialog.current?.close();
    setSelected(null);
  };
  const groupName = (key: string) => {
    const group = courseGroups.find(g => g.key === key);
    return group ? tr(language, group.label) : key;
  };
  const clear = () => { setCategory('all'); setQuery(''); };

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
          <span className="search-field"><span className="search-icon" aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('Ex. Power BI, RAG, Python…','e.g. Power BI, RAG, Python…')}/></span>
        </label>
        <div className="academy-count" role="status" aria-live="polite">
          <strong>{results.length}</strong> {results.length === 1 ? t('formation proposée','course found') : t('formations proposées','courses found')}
          {(query || category !== 'all') && <button type="button" className="reset-courses" onClick={clear}>{t('Réinitialiser','Reset')}</button>}
        </div>
      </div>
      <div className="filter-bar academy-filters" role="group" aria-label={t('Filtrer les formations','Filter courses')}>
        {courseGroups.map(g => <button type="button" className={category===g.key?'active':''} key={g.key} aria-pressed={category===g.key} onClick={()=>setCategory(g.key)}>{tr(language,g.label)} <span className="filter-count">{searchCourses(language,g.key,query).length}</span></button>)}
      </div>
      {results.length > 0 ? <div className="course-grid academy-grid">
        {results.map((c,i) => <article key={c.id} className={'course-card academy-course category-'+c.category} style={{animationDelay:Math.min(i*45,180)+'ms'}}>
          <div className="course-banner">
            <span className="course-category">{groupName(c.category)}</span><strong className="course-mark" aria-hidden="true">{c.mark}</strong>
          </div>
          <div className="course-content">
            <span className="level">{tr(language,c.level)}</span>
            <h3>{tr(language,c.title)}</h3><p>{tr(language,c.desc)}</p>
            <div className="tags">{c.topics.map(topic=><span key={topic}>{topic}</span>)}</div>
            <button type="button" className="course-details" onClick={()=>setSelected(c)} aria-label={t('Voir le programme : ','View syllabus: ')+tr(language,c.title)}>{t('Voir le programme','View syllabus')}</button>
          </div>
        </article>)}
      </div> : <div className="course-empty"><h3>{t('Aucune formation trouvée','No courses found')}</h3><p>{t('Essayez un autre mot-clé ou explorez tous nos parcours.','Try another keyword or explore all programmes.')}</p><button className="btn" type="button" onClick={clear}>{t('Voir toutes les formations','View all courses')}</button></div>}
      <div className="academy-call"><div><strong>{t('Un parcours conçu pour votre équipe ?', 'A learning path designed for your team?')}</strong><p>{t('Ateliers pratiques, accompagnement de projets et programmes adaptés à vos besoins.','Practical workshops, project coaching and programmes tailored to your needs.')}</p></div><a className="btn" href="#contact" onClick={()=>onSelect(t('Formation sur mesure','Custom training'))}>{t('Construire mon parcours','Build my programme')}</a></div>
    </div>
    <dialog ref={dialog} className="course-dialog" aria-labelledby="course-dialog-title" onClose={()=>setSelected(null)} onClick={e=>{if(e.target===e.currentTarget) close();}}>
      {selected && <div className={'dialog-inner category-'+selected.category}>
        <div className="dialog-header">
          <div><p className="kicker">{groupName(selected.category)}</p><h2 id="course-dialog-title">{tr(language,selected.title)}</h2><span className="dialog-level">{tr(language,selected.level)}</span></div>
          <button type="button" className="dialog-close" onClick={close} aria-label={t('Fermer la fiche','Close course details')}>×</button>
        </div>
        <div className="dialog-content">
          <p className="dialog-description">{tr(language,selected.desc)}</p>
          <section><h3>{t('À qui s’adresse cette formation ?','Who is this course for?')}</h3><p>{tr(language,selected.audience)}</p></section>
          <section><h3>{t('Programme proposé','Proposed syllabus')}</h3><ol className="module-list">{selected.modules.map((m,i)=><li key={m[0]}><span>{String(i+1).padStart(2,'0')}</span><strong>{tr(language,m)}</strong></li>)}</ol></section>
          <section className="course-project"><h3>{t('Mise en pratique','Hands-on project')}</h3><p>{tr(language,selected.project)}</p></section>
          <p className="course-note">{t('Le contenu, la durée et les modalités sont ajustés selon votre niveau, votre équipe et vos objectifs.','Content, duration and delivery are tailored to your level, team and goals.')}</p>
        </div>
        <div className="dialog-actions"><button type="button" onClick={close} className="course-details">{t('Retour au catalogue','Back to catalogue')}</button><a className="btn" href="#contact" onClick={()=>{onSelect(tr(language,selected.title));close();}}>{t('Demander cette formation','Enquire about this course')}</a></div>
      </div>}
    </dialog>
  </section>;
}
