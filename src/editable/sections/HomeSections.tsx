import Link from 'next/link'
import { ArrowRight, CalendarDays, Search, Sparkles } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type Props = { primaryTask: TaskKey; primaryRoute: string; posts: SitePost[]; timeSections: HomeTimeSection[] }
const wrap = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

function unique(posts: SitePost[]) {
  return Array.from(new Map(posts.filter(Boolean).map((post) => [post.slug || post.id || post.title, post])).values())
}

function PostMeta({ post }: { post: SitePost }) {
  return <p className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[var(--slot4-muted-text)]"><CalendarDays className="h-3.5 w-3.5" /> Recently added <span>•</span> {getEditableCategory(post)}</p>
}

function Feature({ post, href }: { post: SitePost; href: string }) {
  return <Link href={href} className="editorial-feature group relative min-h-[420px] overflow-hidden bg-[var(--slot4-dark-bg)] text-white lg:min-h-[510px]">
    <img src={getEditablePostImage(post)} alt={post.title || 'Featured post'} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(8,15,24,.92)_100%)]" />
    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
      <span className="inline-flex bg-[var(--slot4-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em]">Editor’s pick</span>
      <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.05] sm:text-5xl">{post.title || 'Fresh ideas and local discoveries'}</h2>
      {getEditableExcerpt(post) ? <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">{getEditableExcerpt(post, 170)}</p> : null}
    </div>
  </Link>
}

function ImageCard({ post, href }: { post: SitePost; href: string }) {
  return <Link href={href} className="group block min-w-0 border-b-2 border-transparent bg-white pb-5 transition hover:border-[var(--slot4-accent)]">
    <div className="aspect-[16/10] overflow-hidden bg-[var(--slot4-media-bg)]"><img src={getEditablePostImage(post)} alt={post.title || 'Post image'} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /></div>
    <span className="mt-4 inline-flex rounded-sm bg-[var(--slot4-accent)] px-2 py-1 text-[10px] font-bold uppercase text-white">{getEditableCategory(post)}</span>
    <h3 className="mt-3 line-clamp-2 text-xl font-bold leading-tight group-hover:text-[var(--slot4-accent-strong)]">{post.title || 'Untitled post'}</h3>
    {getEditableExcerpt(post) ? <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 110)}</p> : null}
    <PostMeta post={post} />
  </Link>
}

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: Props) {
  const pool = unique([...posts, ...timeSections.flatMap((item) => item.posts)])
  const lead = pool[0]
  const side = pool.slice(1, 3)
  return <>
    <section className="hero-grid relative overflow-hidden bg-[var(--slot4-ink)] text-white">
      <div className={`${wrap} relative py-14 sm:py-20`}>
        <div className="max-w-3xl">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.22em] text-[var(--slot4-accent)]"><Sparkles className="h-4 w-4" /> Independent articles and ideas</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[.98] sm:text-6xl lg:text-7xl">Ideas worth reading.<br/><span className="text-[var(--slot4-accent)]">Stories worth sharing.</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">Explore practical guides, thoughtful perspectives and timely articles organized for clear, enjoyable reading.</p>
          <form action="/search" className="mt-8 flex max-w-2xl bg-white p-1.5 shadow-2xl">
                <Search className="ml-4 h-5 w-5 self-center text-slate-500" /><input name="q" aria-label="Search" placeholder="Search articles, topics or authors" className="min-w-0 flex-1 px-3 py-3 text-sm text-slate-900 outline-none"/><button className="bg-[var(--slot4-accent)] px-5 text-sm font-bold text-white sm:px-8">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap gap-2"><Link href="/article" className="border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/80 hover:border-[var(--slot4-accent)] hover:text-white">Latest articles</Link><Link href="/search" className="border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/80 hover:border-[var(--slot4-accent)] hover:text-white">Explore topics</Link></div>
        </div>
      </div>
    </section>
    {lead ? <section className={`${wrap} grid gap-4 py-8 lg:grid-cols-[1.45fr_.75fr]`}><Feature post={lead} href={postHref(primaryTask, lead, primaryRoute)} /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">{side.map(p=><ImageCard key={p.id||p.slug} post={p} href={postHref(primaryTask,p,primaryRoute)}/>)}</div></section> : null}
  </>
}

export function EditableStoryRail({ primaryRoute, primaryTask, posts, timeSections }: Props) {
  const pool=unique([...posts,...timeSections.flatMap(s=>s.posts)]).slice(0,10); if(!pool.length)return null
  return <section className="border-y border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] py-8"><div className={wrap}><div className="mb-5 flex items-end justify-between"><div><p className="section-kicker">Now trending</p><h2 className="section-title">The quick read</h2></div><Link href={primaryRoute} className="text-sm font-bold text-[var(--slot4-accent-strong)]">View all →</Link></div><div className="auto-rail"><div className="auto-rail-track">{[...pool,...pool].map((p,i)=><Link key={`${p.id||p.slug}-${i}`} href={postHref(primaryTask,p,primaryRoute)} className="flex w-[300px] shrink-0 gap-3 border-r border-[var(--editable-border)] bg-white p-3"><img src={getEditablePostImage(p)} alt="" className="h-20 w-24 object-cover"/><div><span className="text-[10px] font-bold uppercase text-[var(--slot4-accent-strong)]">{getEditableCategory(p)}</span><h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug">{p.title||'Untitled post'}</h3></div></Link>)}</div></div></div></section>
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: Props) {
 const pool=unique([...posts,...timeSections.flatMap(s=>s.posts)]).slice(3,12); if(!pool.length)return null
 return <section className={`${wrap} py-12`}><div className="mb-7 flex items-end justify-between"><div><p className="section-kicker">Latest dispatches</p><h2 className="section-title">Read, compare, decide</h2></div></div><div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{pool.map(p=><ImageCard key={p.id||p.slug} post={p} href={postHref(primaryTask,p,primaryRoute)}/>)}</div></section>
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: Props) {
 const pool=unique(timeSections.flatMap(s=>s.posts).length?timeSections.flatMap(s=>s.posts):posts).slice(0,8); if(!pool.length)return null
 return <section className="bg-[var(--slot4-ink)] py-14 text-white"><div className={wrap}><div className="grid gap-8 lg:grid-cols-[.65fr_1.35fr]"><div><p className="section-kicker">From the archive</p><h2 className="mt-2 text-4xl font-extrabold leading-tight">More thoughtful reading, selected for you.</h2><p className="mt-4 text-sm leading-7 text-white/65">Continue exploring useful articles, fresh perspectives and evergreen guides from across the archive.</p><Link href="/article" className="mt-6 inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-5 py-3 text-sm font-bold">Browse articles <ArrowRight className="h-4 w-4"/></Link></div><div className="grid gap-px bg-white/15 sm:grid-cols-2">{pool.slice(0,6).map((p,i)=><Link key={p.id||p.slug} href={postHref(primaryTask,p,primaryRoute)} className="group flex gap-4 bg-[var(--slot4-ink)] p-4 hover:bg-white/5"><span className="text-3xl font-black text-white/15">{String(i+1).padStart(2,'0')}</span><div><span className="text-[10px] font-bold uppercase text-[var(--slot4-accent)]">{getEditableCategory(p)}</span><h3 className="mt-1 line-clamp-2 font-bold leading-snug">{p.title||'Untitled article'}</h3></div></Link>)}</div></div></div></section>
}

export function EditableHomeCta(){return <section className="bg-[var(--slot4-accent)]"><div className={`${wrap} flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center`}><div><h2 className="text-3xl font-extrabold text-white">Have an idea worth sharing?</h2><p className="mt-2 text-sm text-white/80">Publish an article and connect your perspective with new readers.</p></div><Link href="/create" className="inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-bold text-[var(--slot4-ink)]">Create an article <ArrowRight className="h-4 w-4"/></Link></div></section>}
