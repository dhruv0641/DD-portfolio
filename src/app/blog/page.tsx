import Link from 'next/link';
import { blogService } from '@/services/blogService';

export const revalidate = 60;
export const metadata = { title: 'Engineering Journal | Dhruvkumar Dobariya', description: 'Technical writing about AI engineering, software development and cybersecurity.' };

export default async function BlogIndex() {
  const posts = await blogService.getBlogPosts(false);
  return <section className="pf-container pf-section">
    <header className="pf-section-heading"><Link href="/" className="pf-text-link">← Portfolio</Link><p className="pf-kicker">ENGINEERING JOURNAL</p><h1 className="pf-journal-title">Learning in public.</h1><p>Technical notes on AI, automation, software engineering and security.</p></header>
    {posts.length === 0 ? <p className="pf-card">New articles will appear here when published.</p> : <div className="pf-project-grid">{posts.map(post => <article key={post.slug} className="pf-card pf-project">
      <p className="pf-kicker">{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-GB',{month:'short',year:'numeric'}) : 'Article'}</p>
      <h3>{post.title}</h3>{post.excerpt && <p>{post.excerpt}</p>}
      <Link href={'/blog/' + encodeURIComponent(post.slug)} className="pf-text-link">Read article ↗</Link>
    </article>)}</div>}
  </section>;
}
