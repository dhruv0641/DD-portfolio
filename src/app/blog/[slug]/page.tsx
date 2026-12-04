import React from 'react';
import { marked } from 'marked';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogService } from '@/services/blogService';

export const dynamic = 'force-dynamic';
type PageProps = { params: Promise<{slug: string}> };
type Node = {type: string; text?: string; raw?: string; tokens?: Node[]; depth?: number; href?: string; ordered?: boolean; items?: Node[]; header?: Node[]; rows?: Node[][]; task?: boolean; checked?: boolean; start?: number | string};

function safeHref(value?: string) {
  if (!value) return undefined;
  if (/^https?:\/\//i.test(value) || /^mailto:/i.test(value) || /^\/(?!\/)/.test(value) || /^#[\w-]+$/.test(value)) return value;
  return undefined;
}
// Render markdown tokens as React elements. Do not execute database-supplied HTML.
function nodes(tokens: Node[] = []): React.ReactNode[] {
  return tokens.map((token, i) => {
    const inner = token.tokens ? nodes(token.tokens) : token.text;
    switch (token.type) {
      case 'heading': {
        const H = token.depth === 1 || token.depth === 2 ? 'h2' : token.depth === 3 ? 'h3' : 'h4';
        return <H key={i}>{inner}</H>;
      }
      case 'paragraph': return <p key={i}>{inner}</p>;
      case 'text': case 'escape': return <React.Fragment key={i}>{inner}</React.Fragment>;
      case 'strong': return <strong key={i}>{inner}</strong>;
      case 'em': return <em key={i}>{inner}</em>;
      case 'del': return <del key={i}>{inner}</del>;
      case 'codespan': return <code key={i}>{token.text}</code>;
      case 'code': return <pre key={i}><code>{token.text}</code></pre>;
      case 'blockquote': return <blockquote key={i}>{inner}</blockquote>;
      case 'br': return <br key={i}/>;
      case 'hr': return <hr key={i}/>;
      case 'list': {
        const List = token.ordered ? 'ol' : 'ul';
        return <List key={i}>{(token.items || []).map((item, j) => <li key={j}>{item.task ? (item.checked ? '✓ ' : '○ ') : null}{item.tokens ? nodes(item.tokens) : item.text}</li>)}</List>;
      }
      case 'link': {const href = safeHref(token.href); return href ? <a key={i} href={href} rel="noopener noreferrer">{inner}</a> : <span key={i}>{inner}</span>;}
      case 'image': {const href = safeHref(token.href); return href && !href.startsWith('mailto:') && !href.startsWith('#') ? <img key={i} src={href} alt={token.text || ''} loading="lazy" decoding="async"/> : <span key={i}>{token.text}</span>;}
      case 'table': return <div className="pf-table-scroll" key={i}><table><thead><tr>{(token.header || []).map((cell,j) => <th key={j}>{cell.tokens ? nodes(cell.tokens) : cell.text}</th>)}</tr></thead><tbody>{(token.rows || []).map((row,j) => <tr key={j}>{row.map((cell,k) => <td key={k}>{cell.tokens ? nodes(cell.tokens) : cell.text}</td>)}</tr>)}</tbody></table></div>;
      case 'html': return <React.Fragment key={i}>{token.text || token.raw}</React.Fragment>;
      case 'space': return null;
      default: return <React.Fragment key={i}>{inner || token.raw}</React.Fragment>;
    }
  });
}
export default async function BlogPostPage({params}: PageProps) {
  const {slug} = await params;
  const post = await blogService.getPostBySlug(slug);
  if (!post || post.isDraft) notFound();
  const tokens = marked.lexer(post.contentMarkdown || '') as unknown as Node[];
  return <section className="pf-container pf-section">
    <div className="pf-article">
      <Link href="/blog" className="pf-text-link">← Engineering journal</Link>
      <header className="pf-section-heading">
        <p className="pf-kicker">{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}) : 'Article'}{post.readingTime ? ' · ' + post.readingTime + ' min read' : ''}</p>
        <h1 className="pf-journal-title">{post.title}</h1>{post.excerpt && <p>{post.excerpt}</p>}
      </header>
      <article className="pf-prose">{nodes(tokens)}</article>
      <Link href="/blog" className="pf-button">More articles</Link>
    </div>
  </section>;
}
