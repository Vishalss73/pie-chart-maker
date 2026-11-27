import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  PieChart as PieIcon,
  HelpCircle,
  Share2,
  Tag,
  ArrowRight,
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '@/data/blogPosts';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: 'Article Not Found | Pie Chart Maker Blog',
      description: 'The requested guide could not be found.',
    };
  }

  const url = `https://pie-chart-maker.org/blog/${post.slug}/`;

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      url: url,
      type: 'article',
      publishedTime: new Date(post.publishDate).toISOString(),
      authors: [post.author.name],
      tags: post.tags,
      siteName: 'Pie Chart Maker',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
  const articleUrl = `https://pie-chart-maker.org/blog/${post.slug}/`;

  // JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        isPartOf: {
          '@type': 'Blog',
          '@id': 'https://pie-chart-maker.org/blog/#blog',
          name: 'Pie Chart Maker Knowledge Hub & Blog',
        },
        headline: post.title,
        description: post.metaDescription,
        url: articleUrl,
        datePublished: new Date(post.publishDate).toISOString(),
        dateModified: new Date(post.publishDate).toISOString(),
        author: {
          '@type': 'Person',
          name: post.author.name,
          jobTitle: post.author.role,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Pie Chart Maker',
          url: 'https://pie-chart-maker.org',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
        keywords: post.tags.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://pie-chart-maker.org/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: 'https://pie-chart-maker.org/blog/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: articleUrl,
          },
        ],
      },
      ...(post.faq && post.faq.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: post.faq.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />
      <article className="min-h-screen bg-slate-50 text-slate-800 pb-20">
        {/* Top Header / Breadcrumb Hero */}
        <section className="bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 border-b border-slate-200/80 pt-10 pb-12 sm:pt-14 sm:pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center space-x-2 text-xs sm:text-sm text-slate-500 mb-6 flex-wrap"
            >
              <Link
                href="/"
                className="hover:text-indigo-600 font-medium transition-colors inline-flex items-center gap-1"
              >
                <span>Home</span>
              </Link>
              <span className="text-slate-400">/</span>
              <Link
                href="/blog/"
                className="hover:text-indigo-600 font-medium transition-colors"
              >
                Blog
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-slate-800 font-semibold truncate max-w-[220px] sm:max-w-xs">
                {post.title}
              </span>
            </nav>

            {/* Back link */}
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 mb-4 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to all articles</span>
            </Link>

            {/* Category & Tags Pill */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                {post.publishDate}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-snug mb-6">
              {post.title}
            </h1>

            {/* Excerpt / Lead */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8 border-l-4 border-indigo-500 pl-4 py-1 italic bg-indigo-50/40 rounded-r-lg">
              {post.excerpt}
            </p>

            {/* Author Card & Tools Quick Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                  {post.author.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">
                    {post.author.name}
                  </div>
                  <div className="text-xs text-slate-500">{post.author.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/#tool-builder"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-sm hover:shadow transition-all"
                >
                  <PieIcon className="w-4 h-4" />
                  <span>Open Free Chart Maker</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Content Container */}
        <div className="max-w-4xl mx-auto px-4 mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Article Content */}
            <div className="lg:col-span-8 space-y-10">
              {/* Key Takeaways Box */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <div className="bg-gradient-to-br from-indigo-50 via-white to-sky-50 border border-indigo-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">
                      Key Takeaways & Quick Highlights
                    </h2>
                  </div>
                  <ul className="space-y-2.5">
                    {post.keyTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Mapped Content Sections */}
              <div className="prose prose-slate max-w-none space-y-8">
                {post.content.map((sec, secIdx) => (
                  <section key={secIdx} className="space-y-4">
                    {sec.sectionTitle && (
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight pt-2 border-b border-slate-100 pb-2">
                        {sec.sectionTitle}
                      </h2>
                    )}

                    {sec.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal"
                      >
                        {p}
                      </p>
                    ))}

                    {/* Bullets if present */}
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2 my-4 pl-1">
                        {sec.bullets.map((bullet, bIdx) => {
                          const [boldPrefix, ...rest] = bullet.split(':');
                          const hasColon = bullet.includes(':');

                          return (
                            <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0 mt-2" />
                              <div>
                                {hasColon ? (
                                  <>
                                    <strong className="text-slate-900 font-semibold">
                                      {boldPrefix}:
                                    </strong>
                                    <span>{rest.join(':')}</span>
                                  </>
                                ) : (
                                  <span>{bullet}</span>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {/* Pro Tip Box if present */}
                    {sec.proTip && (
                      <div className="bg-amber-50/80 border-l-4 border-amber-500 rounded-r-xl p-4 my-5 flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-1">
                            Expert Pro Tip
                          </div>
                          <p className="text-xs sm:text-sm text-amber-800 font-medium">
                            {sec.proTip}
                          </p>
                        </div>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* In-Article Action CTA */}
              <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden my-10">
                <div className="absolute top-0 right-0 -mt-6 -mr-6 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Free Forever • No Sign Up</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    Put This Guide Into Practice
                  </h3>
                  <p className="text-xs sm:text-sm text-indigo-100 max-w-xl leading-relaxed">
                    Generate publication-ready pie and donut charts in seconds. Add custom percentages, pick professional color palettes, and export clean vector SVG or 4x Retina PNG without paying or logging in.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href="/#tool-builder"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-indigo-900 hover:bg-indigo-50 text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all"
                    >
                      <span>Create Free Pie Chart Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/doughnut-chart-maker/"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-700/60 hover:bg-indigo-700 text-white border border-indigo-500/40 text-xs sm:text-sm font-semibold rounded-xl transition-all"
                    >
                      <span>Try Doughnut Chart Maker</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* FAQ Section if present */}
              {post.faq && post.faq.length > 0 && (
                <section className="pt-6 border-t border-slate-200">
                  <div className="flex items-center gap-2 mb-6">
                    <HelpCircle className="w-5 h-5 text-indigo-600" />
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {post.faq.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs"
                      >
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
                          {item.question}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Tags List */}
              <div className="pt-6 border-t border-slate-200 flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-semibold text-slate-500">Topics:</span>
                {post.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 px-2.5 py-1 rounded-md border border-slate-200/80 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Sidebar Sticky Column */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Quick Tools Box */}
              <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  All Chart Generators
                </h3>
                <div className="space-y-2">
                  <Link
                    href="/"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-indigo-50/80 group transition-colors border border-transparent hover:border-indigo-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                        🥧
                      </div>
                      <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600">
                        Pie Chart Maker
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/doughnut-chart-maker/"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-indigo-50/80 group transition-colors border border-transparent hover:border-indigo-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">
                        🍩
                      </div>
                      <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600">
                        Doughnut Chart Maker
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/bar-graph-maker/"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-indigo-50/80 group transition-colors border border-transparent hover:border-indigo-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                        📊
                      </div>
                      <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600">
                        Bar Graph Maker
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/line-graph-maker/"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-indigo-50/80 group transition-colors border border-transparent hover:border-indigo-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center font-bold text-xs">
                        📈
                      </div>
                      <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600">
                        Line Graph Maker
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href="/scatter-chart-maker/"
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-indigo-50/80 group transition-colors border border-transparent hover:border-indigo-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs">
                        ⚬
                      </div>
                      <span className="text-xs font-semibold text-slate-800 group-hover:text-indigo-600">
                        Scatter Chart Maker
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Author Biography Box */}
              <div className="bg-slate-100/80 border border-slate-200 rounded-2xl p-5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  About the Author
                </h3>
                <div className="font-bold text-slate-900 text-sm">{post.author.name}</div>
                <div className="text-xs text-indigo-600 font-medium mb-3">{post.author.role}</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Specializes in statistical visualization, perceptual color mapping, and frictionless web productivity tools. Writes comprehensive guides to data presentation best practices.
                </p>
              </div>

              {/* More Guides Box */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 mb-3">
                  More Free Visualization Guides
                </h3>
                <div className="space-y-3">
                  {otherPosts.map((related) => (
                    <Link
                      key={related.slug}
                      href={`/blog/${related.slug}/`}
                      className="block group"
                    >
                      <div className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 line-clamp-2 leading-snug transition-colors">
                        {related.title}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                        <span>{related.readTime}</span>
                        <span>•</span>
                        <span>{related.category}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
