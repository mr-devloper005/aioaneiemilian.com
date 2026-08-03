import Link from 'next/link'
import {
  ArrowRight, Bookmark, Building2, Camera, ChevronRight, FileText, Image as ImageIcon,
  MapPin, Megaphone, MessageSquare, Search, Share2, Star, Tag, ThumbsUp, TrendingUp,
  UserRound, Users,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditablePostImage, postHref, toPlainText } from '@/editable/cards/PostCards'
import { EditableHeroCollage } from '@/editable/sections/EditableHeroCollage'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const taskIcon: Record<TaskKey, typeof FileText> = {
  article: FileText,
  listing: Building2,
  classified: Megaphone,
  image: ImageIcon,
  sbm: Bookmark,
  pdf: FileText,
  profile: UserRound,
}

function taskLabel(task: TaskKey) {
  return SITE_CONFIG.tasks.find((item) => item.key === task)?.label || task
}

function getExcerpt(post?: SitePost | null, limit = 130) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

function categoryOf(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || ''
}

function hashStr(value: string) {
  let h = 0
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0
  return h
}

function ratingOf(post: SitePost) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const real = Number(content.rating)
  if (real >= 1 && real <= 5) return Math.round(real * 10) / 10
  const h = hashStr(post.slug || post.id || post.title || 'x')
  return Math.round((3.7 + (h % 13) / 10) * 10) / 10
}

function reviewsOf(post: SitePost) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const real = Number(content.reviewCount ?? content.reviews)
  if (real > 0) return Math.floor(real)
  return 6 + (hashStr((post.slug || post.title || 'x') + 'r') % 480)
}

function Stars({ rating, className = 'h-4 w-4' }: { rating: number; className?: string }) {
  const rounded = Math.round(rating)
  return (
    <span className="inline-flex items-center gap-[3px]" aria-label={`${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={`${className} ${i < rounded ? 'fill-[#f0a020] text-[#f0a020]' : 'fill-[var(--editable-border)] text-[var(--editable-border)]'}`}
        />
      ))}
    </span>
  )
}

function RatingRow({ post }: { post: SitePost }) {
  const rating = ratingOf(post)
  return (
    <div className="mt-2 flex items-center gap-2">
      <Stars rating={rating} className="h-4 w-4" />
      <span className="text-sm font-semibold text-[var(--slot4-page-text)]">{rating.toFixed(1)}</span>
      <span className="text-sm text-[var(--slot4-muted-text)]">({reviewsOf(post)})</span>
    </div>
  )
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

function latestPostImages(posts: SitePost[], max = 8) {
  const seen = new Set<string>()
  const out: string[] = []
  for (const post of posts) {
    const img = getEditablePostImage(post)
    if (!img || img.includes('placeholder') || seen.has(img)) continue
    seen.add(img)
    out.push(img)
    if (out.length >= max) break
  }
  return out
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

/* ----------------------------- Hero banner ----------------------------- */

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)])
  const heroImages = latestPostImages(pool)
  const heroTitle = pagesContent.home.hero.title?.join(' ') || `Discover the best of ${SITE_CONFIG.name}`
  const categories = SITE_CONFIG.tasks.filter((t) => t.enabled)

  const steps = [
    'Browse categories to find what you need',
    'Read quality content from trusted sources',
    'Discover, compare, and connect easily',
  ]

  return (
    <section className="relative">
      <div className="relative w-full overflow-hidden" style={{ height: 520 }}>
        {/* Background collage */}
        <EditableHeroCollage images={heroImages} />
        <div className="absolute inset-0 bg-black/50" />

        {/* Centered overlay content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-4">
          {/* Dark box with title + form */}
          <div className="w-full max-w-2xl px-6 py-8 sm:px-10" style={{ background: 'rgba(0,0,0,0.65)' }}>
            <h1 className="text-balance text-center text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {heroTitle}
            </h1>

            <form action="/search" className="mt-5 flex w-full overflow-hidden">
              <select
                name="category"
                className="flex-1 cursor-pointer border-r border-gray-200 bg-white px-4 py-4 text-sm text-gray-700 outline-none"
                style={{ minWidth: 0 }}
              >
                <option value="">Select a Category</option>
                {categories.map((task) => (
                  <option key={task.key} value={task.key}>{task.label}</option>
                ))}
              </select>
              <button
                type="submit"
                className="shrink-0 px-8 py-4 text-base font-extrabold text-white transition hover:brightness-95"
                style={{ background: '#f0a020' }}
              >
                Get Started
              </button>
            </form>
          </div>

          {/* Numbered steps */}
          <div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-3">
            {steps.map((text, i) => (
              <div key={i} className="flex items-start gap-3">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ background: '#f0a020' }}
                >
                  {i + 1}
                </span>
                <span className="max-w-[190px] text-sm text-white/90">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------- Why Use (feature strip) ----------------------- */

const WHY_FEATURES = [
  { Icon: TrendingUp, title: 'Competitive Quality', desc: 'Get the best content for your interests' },
  { Icon: ThumbsUp,  title: 'Trusted Sources',     desc: 'Verified authors and quality posts' },
  { Icon: Users,     title: 'Multiple Categories', desc: 'We cover diverse topics and niches' },
  { Icon: Tag,       title: 'Free to Use',         desc: 'No obligation, always free to browse' },
]

export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  return (
    <section style={{ background: '#74715e' }}>
      <div className={`py-12 sm:py-14 ${container}`}>
        <h2 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
          Why use {SITE_CONFIG.name}?
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {WHY_FEATURES.map(({ Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-3 text-center">
              <Icon className="h-12 w-12" style={{ color: '#f0a020' }} />
              <h3 className="text-base font-bold text-white">{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.78)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------- Recent activity --------------------------- */

function ActivityCard({ post, href }: { post: SitePost; href: string }) {
  const category = categoryOf(post)
  const image = getEditablePostImage(post)
  return (
    <article className="flex flex-col overflow-hidden border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(0,0,0,0.12)]">
      {category ? (
        <p className="border-b border-[var(--editable-border)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f0a020]">
          {category}
        </p>
      ) : null}
      <Link href={href} className="group block">
        <div className="relative aspect-[3/2] overflow-hidden bg-[var(--slot4-media-bg)]">
          <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-4 py-4">
        <Link href={href} className="text-lg font-bold leading-snug tracking-[-0.01em] text-[var(--slot4-page-text)] hover:text-[#f0a020]">
          {post.title}
        </Link>
        <RatingRow post={post} />
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-[var(--slot4-muted-text)]">{getExcerpt(post, 140)}</p>
        <Link href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#f0a020] hover:underline">
          Read more
        </Link>
      </div>
      <div className="flex items-center gap-6 border-t border-[var(--editable-border)] px-4 py-3 text-[var(--slot4-muted-text)]">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium"><ThumbsUp className="h-4 w-4" /> Helpful</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium"><MessageSquare className="h-4 w-4" /> Comment</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium"><Share2 className="h-4 w-4" /> Share</span>
      </div>
    </article>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const activity = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)]).slice(0, 9)
  if (!activity.length) return null
  return (
    <section className="bg-white">
      <div className={`py-14 sm:py-16 ${container}`}>
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl">Recent activity</h2>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--slot4-muted-text)]">
            The latest posts, reviews and finds from across {SITE_CONFIG.name}.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activity.map((post) => (
            <ActivityCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href={primaryRoute}
            className="inline-flex items-center gap-2 border border-[var(--editable-border)] bg-white px-6 py-3 text-sm font-bold text-[var(--slot4-page-text)] transition hover:border-[#f0a020] hover:text-[#f0a020]"
          >
            View more articles <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* --------------------- Time-based discovery sections -------------------- */

function CompactCard({ post, href }: { post: SitePost; href: string }) {
  const category = categoryOf(post)
  const image = getEditablePostImage(post)
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(0,0,0,0.12)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-[var(--slot4-media-bg)]">
        <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
        {category ? (
          <span className="absolute left-3 top-3 bg-white/95 px-3 py-1 text-[11px] font-bold text-[var(--slot4-page-text)] shadow-sm">{category}</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-[-0.01em] text-[var(--slot4-page-text)] group-hover:text-[#f0a020]">
          {post.title}
        </h3>
        <RatingRow post={post} />
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-[var(--slot4-muted-text)]">{getExcerpt(post, 110)}</p>
      </div>
    </Link>
  )
}

const sectionCopy: Record<string, { eyebrow: string; title: string }> = {
  spotlight: { eyebrow: 'Fresh this week', title: 'New in the last 7 days' },
  browse:    { eyebrow: 'Trending now',    title: 'Popular this month' },
  index:     { eyebrow: 'Evergreen',       title: 'From the archive' },
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8),  href: primaryRoute },
          { key: 'browse',    posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index',     posts: posts.slice(16, 24),href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((s) => s.posts.length)
  if (!visible.length) return null

  return (
    <>
      {visible.map((section, index) => {
        const copy = sectionCopy[section.key] || { eyebrow: 'Discover', title: 'More to explore' }
        return (
          <section key={section.key} className={index % 2 === 0 ? 'bg-[var(--slot4-surface-bg)]' : 'bg-[var(--slot4-warm)]'}>
            <div className={`py-12 sm:py-14 ${container}`}>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f0a020]">{copy.eyebrow}</p>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.01em] sm:text-3xl">{copy.title}</h2>
                </div>
                <Link href={section.href || primaryRoute} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#f0a020] hover:underline">
                  See all <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {section.posts.slice(0, 8).map((post) => (
                  <CompactCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

/* -------------------------------- CTA band ------------------------------ */

export function EditableHomeCta() {
  return (
    <section id="get-app" className="scroll-mt-24" style={{ background: '#2b2b2b' }}>
      <div className={`flex flex-col items-center gap-5 py-16 text-center sm:py-20 ${container}`}>
        <h2 className="max-w-3xl text-3xl font-extrabold text-white sm:text-4xl">
          Over <span style={{ color: '#f0a020' }}>10,000+</span> posts and listings in our directory
        </h2>
        <p className="max-w-xl text-base sm:text-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
          Make sure your content is listed — it&apos;s free!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white transition hover:brightness-95"
            style={{ background: '#f0a020' }}
          >
            Get Listed Now
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-white/30 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
