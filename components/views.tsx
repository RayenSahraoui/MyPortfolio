import Link from 'next/link'
import { articles, awards, certifications, expertises, method, profile, results, skills, story, testimonials } from '@/content/profile'
import { journey, stations } from '@/content/journey'
import { families, inFamily, projects, tagNames } from '@/content/projects'
import { pick, type Credential, type Lang, type Project, type T, type Tag } from '@/content/types'
import { linkTo, type Route } from '@/lib/routes'
import { ChangeChoice } from './analytics'
import { ContactForm } from './contact-form'
import { avatar, avatarBox } from '@/lib/avatar'
import { stopX } from '@/lib/scene'
import { Panorama, Picture } from './scene'
import { Hero, Invitation, Page } from './shell'

type Props = { route: Route; lang: Lang }
const say = (lang: Lang) => (fr: string, en: string) => (lang === 'fr' ? fr : en)
/** English writes 87%, French writes 87 %. */
const figure = (value: string, lang: Lang) => (lang === 'en' ? value.replace(/\s%/, '%') : value)
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`)

/** Rayen drawn head to toe, waving. */
function Portrait({ lang, className }: { lang: Lang; className: string }) {
  return (
    <svg viewBox={avatarBox} role="img" aria-label={say(lang)('Rayen Sahraoui dessiné en pied, qui salue de la main', 'Rayen Sahraoui drawn full length, waving hello')}
      className={`portrait ${className}`} dangerouslySetInnerHTML={{ __html: avatar('portrait') }} />
  )
}

function StudyCard({ project: p, lang }: { project: Project; lang: Lang }) {
  return (
    <Link className="card" href={linkTo('study', lang, p.id)} data-track="project">
      <Picture name={p.study.art} />
      <h4 className="mt-5">{p.title[lang]}</h4>
      <p className="mt-2 max-w-[52ch]">{p.summary[lang]}</p>
      <p className="mt-2 text-soft">{pick(p.org, lang)}, {p.year}</p>
      <p className="mt-3 font-bold underline">{lang === 'fr' ? 'Voir le projet' : 'See the project'}</p>
    </Link>
  )
}

/** Professional projects on one side, academic ones on the other, each with the same space. */
function Families({ lang, only }: { lang: Lang; only?: string[] }) {
  return (
    <div className="families">
      {families.map((f) => (
        <section key={f.id} id={f.anchor[lang]} className={f.id}>
          <header><h3>{f.title[lang]}</h3><p>{f.intro[lang]}</p></header>
          {inFamily(f.id).filter((p) => !only || only.includes(p.id)).map((p) => <article key={p.id} data-tags={p.tags.join(' ')}><StudyCard project={p} lang={lang} /></article>)}
        </section>
      ))}
    </div>
  )
}

function Testimonials({ lang }: { lang: Lang }) {
  if (!testimonials.length) return null
  return (
    <section className="wrap band">
      <h2>{say(lang)('Ils ont travaillé avec moi', 'They worked with me')}</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {testimonials.map((q) => (
          <figure key={q.name}><blockquote className="text-xl">{q.quote[lang]}</blockquote>
            <figcaption className="mt-3 text-soft">{q.name}, {q.role[lang]}, {q.company}</figcaption></figure>
        ))}
      </div>
    </section>
  )
}

export function Home({ lang }: Props) {
  const t = say(lang)
  const home = { view: 'home', path: { fr: '', en: '' } } as Route
  return (
    <Page route={home} lang={lang}>
      <div className="sky">
        <div className="home wrap front grid items-center gap-x-8 gap-y-6 pt-2 pb-4 md:pt-1 md:pb-0">
          <div>
            <Portrait lang={lang} className="float-right ml-3 w-[clamp(100px,32vw,128px)] md:w-[210px] lg:hidden" />
            <h1>{profile.name}</h1>
            <p className="mt-4 font-title text-[clamp(20px,2vw,26px)] font-bold">{profile.job}, Paris</p>
            <p className="lead mt-1">{profile.promise[lang]}</p>
            <p className="mt-5 flex flex-wrap items-center gap-3">
              <Link className="btn main" href={linkTo('projects', lang)} data-track="cta_projects">{t('Voir mes projets', 'View my work')}</Link>
              <Link className="btn" href={linkTo('contact', lang)} data-track="cta_contact">{t('Me contacter', 'Contact me')}</Link>
              <span className="font-semibold">{profile.availability[lang]}</span>
            </p>
          </div>
        </div>
      </div>
      <nav className="pano" aria-label={t('Les étapes de mon parcours', 'The stops of my career')}>
        {/* The tram drives to the stop being pointed at. */}
        <style>{stations.map((_, i) => `.pano:has(a[data-i="${i}"]:is(:hover,:focus-visible)){--at:${stopX[i]}}`).join('')}</style>
        <div>
          <Panorama label={t('Panorama illustré : maisons blanches de Tunis à gauche, Rayen qui salue au bout du pont qui traverse la mer, puis les toits de Paris à droite', 'Illustrated panorama: the white houses of Tunis on the left, Rayen waving at the end of the bridge over the sea, then the rooftops of Paris on the right')} />
          <div className="stops">
            {stations.map((s, i) => (
              <Link key={s.year} data-i={i} className={i === 6 ? 'now' : ''} style={i === 4 ? { gridColumn: 6 } : undefined}
                href={s.anchor ? `${linkTo('journey', lang)}#${s.anchor}` : linkTo('contact', lang)}>
                <b>{s.year}</b><b>{s.title[lang]}</b><small>{pick(s.place, lang)}</small>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div>
        <section className="wrap band">
          <h2>{t('Ce que cela a changé', 'What it changed')}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {results.map((r) => (
              <div key={r.org}><p className="figure">{figure(r.value, lang)}</p><p className="mt-3 max-w-[30ch]">{r.label[lang]}</p><p className="text-soft">{r.org}</p></div>
            ))}
          </div>
        </section>
        <section className="wrap pb-20 md:pb-28">
          <div className="flex flex-wrap items-baseline justify-between gap-4"><h2>{t('Projets choisis', 'Selected work')}</h2>
            <Link className="more" href={linkTo('projects', lang)}>{t('Voir les huit projets', 'See all eight projects')}</Link></div>
          <Families lang={lang} only={['tf-bank', 'medianet', 'medicines', 'trading-floor']} />
        </section>
        <section className="sky late"><div className="wrap band">
          <p className="max-w-[26ch] font-title text-[clamp(28px,4vw,52px)] leading-[1.15] font-bold">{story[1]![lang]}</p>
          <p className="mt-5 max-w-[60ch]">{story[0]![lang]}</p>
          <p className="mt-5"><Link className="more" href={linkTo('about', lang)}>{t('Lire mon histoire', 'Read my story')}</Link></p>
        </div></section>
        <section className="wrap band">
          <h2>{t('Ce que je peux faire dans votre équipe', 'What I can do in your team')}</h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {expertises.map((e) => (
              <li key={e.id} className="border-t-2 border-ink py-6"><h3><Link className="no-underline hover:underline" href={`${linkTo('expertise', lang)}#${e.id}`}>{e.title[lang]}</Link></h3><p className="mt-2 max-w-[52ch]">{e.problem[lang]}</p></li>
            ))}
          </ul>
        </section>
        <Testimonials lang={lang} />
      </div>
      <Invitation lang={lang} />
    </Page>
  )
}

export function Projects({ route, lang }: Props) {
  const t = say(lang)
  const tags = Object.keys(tagNames) as Tag[]
  return (
    <Page route={route} lang={lang} tone="noon">
      <Hero tone="noon" crop="sea" title={t('Projets', 'Projects')}>
        <p className="lead mt-5">{t('Des données de banque, de bourse, de contrats et de santé. Chaque fois, une décision à éclairer.', 'Data from banking, stock markets, contracts and health. Each time, a decision to inform.')}</p>
        <p className="mt-6 flex flex-wrap gap-3 md:hidden">{families.map((f) => <a key={f.id} className="btn" href={`#${f.anchor[lang]}`}>{f.title[lang]}</a>)}</p>
      </Hero>
      <div className="wrap band list">
        <h2 className="sr-only">{t('Tous les projets', 'All projects')}</h2>
        <fieldset className="filter"><legend className="sr-only">{t('Filtrer par domaine', 'Filter by field')}</legend>
          <label><input type="radio" name="tag" value="all" defaultChecked />{t('Tous', 'All')}</label>
          {tags.map((tag) => <label key={tag}><input type="radio" name="tag" value={tag} />{tagNames[tag][lang]}</label>)}
        </fieldset>
        <Families lang={lang} />
      </div>
      <Invitation lang={lang} />
    </Page>
  )
}

export function Study({ route, lang }: Props) {
  const t = say(lang)
  const p = projects.find((x) => x.id === route.id)!
  const family = families.find((f) => f.id === p.family)!
  const siblings = inFamily(p.family)
  const next = siblings[(siblings.indexOf(p) + 1) % siblings.length]!
  const { study } = p
  const extra: [string, T | undefined][] = [[t('Difficultés', 'Challenges'), study.challenges], [t("Ce que j'ai appris", 'What I learned'), study.lessons]]
  return (
    <Page route={route} lang={lang} tone="noon">
      <div className="sky noon">
        <div className="wrap grid items-center gap-10 pt-8 pb-16 md:grid-cols-2 md:gap-16 md:pt-12 md:pb-24">
          <div>
            <p><Link className="font-semibold" href={`${linkTo('projects', lang)}#${family.anchor[lang]}`}>{family.title[lang]}</Link></p>
            <h1 className="mt-4 text-[clamp(38px,5vw,66px)]">{p.title[lang]}</h1>
            <p className="lead mt-5">{p.summary[lang]}</p>
            <p className="mt-4 font-semibold">{pick(p.org, lang)}, {p.year}</p>
          </div>
          <Picture name={study.art} />
        </div>
      </div>
      <div>
        {study.results.length > 0 && (
          <section className="wrap band pb-0!"><h2 className="sr-only">{t('Résultats', 'Results')}</h2>
            <div className="grid gap-10 md:grid-cols-3">{study.results.map((r) => { const v = figure(pick(r.value, lang), lang); return (
              <div key={v}><p className={`figure ${/\d/.test(v) ? '' : 'word'}`}>{v}</p><p className="mt-3 max-w-[30ch]">{r.label[lang]}</p></div>) })}</div>
          </section>
        )}
        <div className="wrap band grid gap-12 md:grid-cols-2 md:gap-16">
          <section><h2>{t('Le besoin', 'The need')}</h2><p className="mt-5 max-w-[58ch]">{study.context[lang]}</p></section>
          <section><h2>{t('Mon rôle', 'My role')}</h2><p className="mt-5 max-w-[58ch]">{study.role[lang]}</p><p className="mt-4 text-soft">{p.tools.map((x) => pick(x, lang)).join(', ')}</p></section>
        </div>
        <section className="wrap pb-20 md:pb-28"><h2>{t('Comment ça marche', 'How it works')}</h2>
          <ol className="line mt-10 max-w-[760px]">{study.steps.map((s) => <li key={s.title.fr} className="pb-9!"><h3>{s.title[lang]}</h3><p className="mt-1">{s.text[lang]}</p></li>)}</ol>
        </section>
        {extra.some(([, v]) => v) && <div className="wrap grid gap-12 pb-20 md:grid-cols-2">{extra.map(([title, v]) => v && <section key={title}><h2>{title}</h2><p className="mt-5 max-w-[58ch]">{v[lang]}</p></section>)}</div>}
        {study.links && <p className="wrap flex flex-wrap gap-3 pb-20">{study.links.map((l) => <a key={l.href} className="btn plain" href={l.href} data-track="project_link">{l.label[lang]}</a>)}</p>}
        <p className="wrap pb-20 text-lg">{t('Projet suivant : ', 'Next project: ')}<Link className="more" href={linkTo('study', lang, next.id)}>{next.title[lang]}</Link></p>
      </div>
      <Invitation lang={lang} />
    </Page>
  )
}

export function Expertise({ route, lang }: Props) {
  const t = say(lang)
  return (
    <Page route={route} lang={lang} tone="noon">
      <Hero tone="noon" crop="paris" title={t('Expertises', 'Expertise')}>
        <p className="lead mt-5">{t("L'informatique m'apprend à construire. La finance m'apprend ce qui compte.", 'Engineering taught me how to build. Finance taught me what matters.')}</p>
      </Hero>
      <div>
        <div className="wrap band">
          {expertises.map((e) => (
            <section key={e.id} id={e.id} className="grid gap-x-16 gap-y-5 border-t-2 border-ink py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div><h2 className="text-[clamp(28px,3.2vw,42px)]">{e.title[lang]}</h2></div>
              <div><p className="max-w-[56ch] text-lg">{e.problem[lang]}</p>
                <ul className="mt-4 grid list-disc gap-1 pl-5">{e.delivers.map((d) => <li key={d.fr}>{d[lang]}</li>)}</ul>
                <p className="mt-5">{t('En pratique : ', 'In practice: ')}{e.projects.map((id, i) => <span key={id}>{i > 0 && ', '}<Link className="more" href={linkTo('study', lang, id)}>{projects.find((p) => p.id === id)?.title[lang]}</Link></span>)}</p></div>
            </section>
          ))}
        </div>
        <section className="sky late"><div className="wrap band"><h2>{t('Ma façon de travailler', 'How I work')}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{method.map((m) => <li key={m.title.fr} className="border-t-[6px] border-current pt-4"><h3>{m.title[lang]}</h3><p className="mt-2">{m.text[lang]}</p></li>)}</ol>
        </div></section>
      </div>
      <Invitation lang={lang} />
    </Page>
  )
}

function Credentials({ title, items, lang }: { title: string; items: Credential[]; lang: Lang }) {
  if (!items.length) return null
  return (
    <section className="wrap pb-20"><h2>{title}</h2>
      <ul className="mt-8">{items.map((c) => <li key={c.title.fr} className="border-t border-rule py-4"><b>{c.href ? <a href={c.href}>{c.title[lang]}</a> : c.title[lang]}</b><br /><span className="text-soft">{c.issuer}, {c.date}</span></li>)}</ul>
    </section>
  )
}

export function Journey({ route, lang }: Props) {
  const t = say(lang)
  return (
    <Page route={route} lang={lang} tone="late">
      <Hero tone="late" crop="tunis" title={t('De Tunis à Paris', 'From Tunis to Paris')}>
        <p className="lead mt-5">{t('Développement, analyse de données, machine learning, puis IA générative.', 'Development, data analysis, machine learning, then generative AI.')}</p>
        <p className="mt-7"><a className="btn main" href={`/cv-rayen-sahraoui-${lang}.pdf`} data-track="cv">{t('Télécharger le CV (PDF)', 'Download CV (PDF)')}</a></p>
      </Hero>
      <div>
        <section className="wrap band"><h2>{t('Expériences et formation', 'Experience and education')}</h2>
          <ol className="line mt-12">
            {journey.map((s) => (
              <li key={s.id} id={s.id} className={s.kind}>
                <div className="grid gap-x-12 gap-y-3 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                  <div><p className="font-title text-xl font-bold">{s.org}</p><p className="text-soft">{s.dates[lang]}{s.place && <><br />{pick(s.place, lang)}</>}</p></div>
                  <div><h3>{pick(s.title, lang)}</h3>
                    {s.points.length > 0 && <ul className="mt-3 grid max-w-[68ch] list-disc gap-2 pl-5">{s.points.map((p) => <li key={p.fr}>{p[lang]}</li>)}</ul>}
                    {s.tools && <p className="mt-3 text-soft">{s.tools.map((x) => pick(x, lang)).join(', ')}</p>}
                    {projects.some((x) => x.id === s.id) && <p className="mt-3"><Link className="more" href={linkTo('study', lang, s.id)}>{t("Lire l'étude de cas", 'Read the case study')}</Link></p>}
                    {s.id === 'esprit' && <p className="mt-3"><Link className="more" href={`${linkTo('projects', lang)}#${families[1]!.anchor[lang]}`}>{t('Voir mes projets académiques', 'See my academic projects')}</Link></p>}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="wrap pb-20 md:pb-28"><h2>{t('Compétences', 'Skills')}</h2>
          <dl className="mt-10 grid gap-x-12 md:grid-cols-2">{skills.map((s) => <div key={s.group.fr} className="border-t border-rule py-4"><dt className="font-title text-lg font-bold">{s.group[lang]}</dt><dd>{s.items.map((x) => pick(x, lang)).join(', ')}</dd></div>)}</dl>
        </section>
        <Credentials title="Certifications" items={certifications} lang={lang} />
        <Credentials title={t('Distinctions', 'Awards')} items={awards} lang={lang} />
      </div>
      <Invitation lang={lang} />
    </Page>
  )
}

export function About({ route, lang }: Props) {
  const t = say(lang)
  return (
    <Page route={route} lang={lang}>
      <Hero tone="" crop="tunis" title={t('Rendre visible ce qui est déjà là', 'Making the hidden visible')} />
      <div>
        <div className="wrap band grid gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
          <Portrait lang={lang} className="w-[230px] md:w-full md:max-w-[350px]" />
          <div className="grid max-w-[62ch] content-start gap-6 text-[clamp(19px,1.8vw,22px)] leading-[1.55]">
            {story.map((p, i) => <p key={p.fr} className={i === 1 ? 'font-title text-[clamp(26px,3vw,38px)] leading-[1.15] font-bold' : ''}>{p[lang]}</p>)}
          </div>
        </div>
        <section className="sky late"><div className="wrap band"><h2>{t('Ma façon de travailler', 'How I work')}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{method.map((m) => <li key={m.title.fr} className="border-t-[6px] border-current pt-4"><h3>{m.title[lang]}</h3><p className="mt-2">{m.text[lang]}</p></li>)}</ol>
        </div></section>
        <section className="wrap band"><h2>{t('Au-delà du code', 'Beyond the code')}</h2>
          <p className="mt-5 max-w-[60ch] text-lg">{t("Je suis l'actualité de l'IA et de la data, je mène des projets personnels, et j'ai été chef d'équipe dans une association. J'y ai appris à répartir le travail et à faire avancer un groupe.", 'I follow AI and data news, work on personal projects, and have led a team in an association, where I learned to share out work and move a group forward.')}</p>
        </section>
      </div>
      <Invitation lang={lang} />
    </Page>
  )
}

export function Contact({ route, lang }: Props) {
  const t = say(lang)
  const direct = Boolean(process.env.RESEND_API_KEY || process.env.FORM_PREVIEW)
  return (
    <Page route={route} lang={lang} tone="night">
      <Hero tone="night" crop="paris" title={t('Parlons de la suite', "Let's talk about what's next")}>
        <p className="lead mt-5">{sentence(profile.availability[lang])}</p>
      </Hero>
      <div className="wrap band grid gap-14 md:grid-cols-2 md:gap-20">
        <section><h2>{t('Écrivez-moi', 'Write to me')}</h2>
          <p className="mt-5"><a className="font-title text-[clamp(20px,2.4vw,30px)] font-bold [overflow-wrap:anywhere]" href={`mailto:${profile.email}`} data-track="email">{profile.email}</a></p>
          <p className="mt-5 max-w-[46ch]">{t('Un poste en data ou en IA, une question sur un projet, un entretien à fixer : dites-moi simplement ce qui vous amène.', 'A data or AI role, a question about a project, an interview to schedule: just tell me what brings you here.')}</p>
          <p className="mt-7 flex flex-wrap gap-3"><a className="btn plain" href={profile.linkedin} data-track="linkedin">LinkedIn</a><a className="btn plain" href={profile.github} data-track="github">GitHub</a><a className="btn plain" href={`/cv-rayen-sahraoui-${lang}.pdf`} data-track="cv">CV (PDF)</a></p>
        </section>
        <section aria-label={t('Formulaire de contact', 'Contact form')}><ContactForm lang={lang} direct={direct} to={profile.email} /></section>
      </div>
    </Page>
  )
}

export function Privacy({ route, lang }: Props) {
  const t = say(lang)
  const stats = Boolean(process.env.NEXT_PUBLIC_GA_ID)
  const direct = Boolean(process.env.RESEND_API_KEY || process.env.FORM_PREVIEW)
  return (
    <Page route={route} lang={lang} tone="noon">
      <Hero tone="noon" crop="sea" title={t('Confidentialité', 'Privacy')} />
      <div className="wrap band grid max-w-[1240px] gap-10">
        <section><h2>{t('Vos messages', 'Your messages')}</h2><p className="mt-4 max-w-[62ch]">{direct ? t("Le formulaire m'envoie votre nom, votre e-mail et votre message, par le service Resend. Ils servent seulement à vous répondre.", 'The form sends me your name, email and message through the Resend service. They are only used to reply to you.') : t("Le formulaire prépare un e-mail dans votre propre messagerie. Ce site n'enregistre rien ; je reçois seulement l'e-mail que vous choisissez d'envoyer, et il sert à vous répondre.", 'The form prepares an email in your own mail app. This site stores nothing; I only receive the email you choose to send, and I use it to reply to you.')}</p></section>
        <section><h2>{t('Statistiques', 'Statistics')}</h2>
          <p className="mt-4 max-w-[62ch]">{stats ? t("Google Analytics compte les visites uniquement si vous l'acceptez. Il n'y a pas de publicité.", 'Google Analytics counts visits only if you agree. There is no advertising.') : t("Ce site ne mesure pas vos visites et n'utilise pas de cookies.", 'This site does not track your visits and uses no cookies.')}</p>
          {stats && <p className="mt-5"><ChangeChoice lang={lang} /></p>}</section>
        <section><h2>{t('Hébergement et contact', 'Hosting and contact')}</h2><p className="mt-4 max-w-[62ch]">{t('Ce site est publié par Rayen Sahraoui et hébergé par Vercel Inc. (États-Unis). Pour toute demande sur vos données, écrivez à ', 'This site is published by Rayen Sahraoui and hosted by Vercel Inc. (United States). For any request about your data, write to ')}<a href={`mailto:${profile.email}`}>{profile.email}</a>.</p></section>
      </div>
    </Page>
  )
}

export function Articles({ route, lang }: Props) {
  return (
    <Page route={route} lang={lang} tone="noon">
      <Hero tone="noon" crop="sea" title="Articles" />
      <div className="wrap band">{articles.map((a) => (
        <article key={a.slug.fr} className="border-t-2 border-ink py-7"><h2><Link href={linkTo('article', lang, a.slug.fr)}>{a.title[lang]}</Link></h2><p className="mt-2">{a.description[lang]}</p><p className="text-soft"><time dateTime={a.date}>{a.date}</time></p></article>
      ))}</div>
      <Invitation lang={lang} />
    </Page>
  )
}

export function ArticlePage({ route, lang }: Props) {
  const a = articles.find((x) => x.slug.fr === route.id)!
  return (
    <Page route={route} lang={lang} tone="noon">
      <Hero tone="noon" crop="sea" title={a.title[lang]} />
      <div className="wrap band"><article className="grid max-w-[66ch] gap-5 text-lg"><p className="text-soft"><time dateTime={a.date}>{a.date}</time></p>
        {a.body.map((b) => <section key={b.text.fr}>{b.heading && <h2>{b.heading[lang]}</h2>}<p className="mt-3">{b.text[lang]}</p></section>)}</article></div>
      <Invitation lang={lang} />
    </Page>
  )
}
