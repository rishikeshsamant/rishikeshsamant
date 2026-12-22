import {ArrowLeft, ArrowRight, ExternalLink} from 'lucide-react';
import {MediaImage} from '../components/MediaImage.jsx';
import {formatPostDate} from '../data/loader.js';

function isSafeUrl(url) {
  if (typeof url !== 'string') return false;
  return /^(https?:\/\/|mailto:)/i.test(url.trim());
}

/**
 * Safely renders inline markdown-like tokens inside plain strings:
 *   [Label](https://example.com)   → link
 *   **bold text**                  → strong
 *   `inline code`                  → code
 */
function renderInline(text) {
  if (typeof text !== 'string') return text;
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = text.split(pattern);

  return parts.map((part, index) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (isSafeUrl(href)) {
        return (
          <a
            key={index}
            href={href.trim()}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 text-black hover:opacity-70 transition-opacity"
          >
            {label}
          </a>
        );
      }
      return <span key={index}>{label}</span>;
    }

    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={index} className="font-semibold text-black">
          {boldMatch[1]}
        </strong>
      );
    }

    const codeMatch = part.match(/^`([^`]+)`$/);
    if (codeMatch) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 bg-[#edf0f2] font-mono-editorial text-[0.9em] text-black"
        >
          {codeMatch[1]}
        </code>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

function renderBlock(block, index, postTitle) {
  if (typeof block === 'string') {
    return (
      <p key={index} className="leading-relaxed text-neutral-800">
        {renderInline(block)}
      </p>
    );
  }

  if (!block || typeof block !== 'object') return null;

  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index} className="leading-relaxed text-neutral-800">
          {renderInline(block.text)}
        </p>
      );
    case 'heading':
      return (
        <h2
          key={index}
          className="font-mono-editorial text-[24px] sm:text-[28px] font-normal text-black pt-4"
        >
          {block.text}
        </h2>
      );
    case 'list':
      return (
        <ul key={index} className="list-disc pl-6 space-y-2 text-neutral-800">
          {(block.items || []).map((item, i) => (
            <li key={i} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote
          key={index}
          className="my-6 px-5 py-4 bg-[#edf0f2] font-jura italic text-[17px] text-neutral-900"
        >
          {renderInline(block.text)}
        </blockquote>
      );
    case 'code':
      return (
        <pre
          key={index}
          className="my-5 p-4 bg-[#edf0f2] text-neutral-900 font-mono-editorial text-[14px] overflow-x-auto border border-neutral-200"
        >
          <code>{block.code}</code>
        </pre>
      );
    case 'image':
      if (!block.src) return null;
      return (
        <figure key={index} className="my-6">
          <div className="overflow-hidden border border-neutral-200">
            <MediaImage
              src={block.src}
              alt={block.alt || postTitle}
              className="w-full max-h-[460px] object-cover"
              fallbackLabel={block.alt || postTitle}
            />
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-center font-jura text-sm text-neutral-600">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case 'link':
      if (!isSafeUrl(block.url)) return null;
      return (
        <p key={index}>
          <a
            href={block.url.trim()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-jura text-[16px] text-black underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            <span>{block.label || block.url}</span>
            <ExternalLink size={14} />
          </a>
        </p>
      );
    default:
      return null;
  }
}

export function PostPage({collection, slug, onNavigate}) {
  const index = collection.items.findIndex((item) => item.slug === slug);
  const post = index >= 0 ? collection.items[index] : null;

  if (!post) {
    return (
      <section className="max-w-[760px] mx-auto px-6 sm:px-10 py-20 text-center">
        <h1 className="font-mono-editorial text-3xl text-black mb-3">
          Post not found
        </h1>
        <p className="font-jura text-[17px] text-neutral-700 mb-6">
          This {collection.singular.toLowerCase()} could not be found.
        </p>
        <button
          type="button"
          onClick={() => onNavigate(collection.route)}
          className="inline-flex items-center gap-2 font-jura text-[16px] text-black underline underline-offset-4 hover:opacity-70"
        >
          <ArrowLeft size={16} />
          <span>Back to {collection.label}</span>
        </button>
      </section>
    );
  }

  const newerPost = index > 0 ? collection.items[index - 1] : null;
  const olderPost =
    index < collection.items.length - 1 ? collection.items[index + 1] : null;
  const safeLinks = (post.links || []).filter((link) => isSafeUrl(link.url));
  const formattedDate = formatPostDate(post.date);

  return (
    <article className="max-w-[760px] mx-auto px-6 sm:px-10 py-8 sm:py-12">
      <button
        type="button"
        onClick={() => onNavigate(collection.route)}
        className="inline-flex items-center gap-2 font-jura text-[16px] text-neutral-700 hover:text-black hover:underline underline-offset-4 mb-8 transition-colors"
      >
        <ArrowLeft size={16} />
        <span>Back to {collection.label}</span>
      </button>

      <header className="pb-6 border-b border-neutral-300">
        <p className="font-jura text-[14px] text-neutral-600 mb-2">
          <span>{collection.singular}</span>
          {formattedDate && (
            <>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{formattedDate}</span>
            </>
          )}
          {post.stack && (
            <>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{post.stack}</span>
            </>
          )}
        </p>

        <h1 className="font-mono-editorial text-[36px] sm:text-[48px] font-normal text-black leading-tight">
          {post.title}
        </h1>

        {post.summary && (
          <p className="mt-4 font-jura text-[18px] sm:text-[20px] leading-relaxed text-neutral-800">
            {post.summary}
          </p>
        )}

        {safeLinks.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-5">
            {safeLinks.map((link) => (
              <a
                key={link.label + link.url}
                href={link.url.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-jura text-[16px] text-black underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                <span>{link.label}</span>
                <ExternalLink size={14} />
              </a>
            ))}
          </div>
        )}
      </header>

      {post.image && (
        <div className="mt-8 overflow-hidden border border-neutral-200">
          <MediaImage
            src={post.image}
            alt={post.title}
            className="w-full max-h-[440px] object-cover"
            fallbackLabel={post.title}
          />
        </div>
      )}

      <div className="mt-8 space-y-5 font-jura text-[17px]">
        {post.content.map((block, i) => renderBlock(block, i, post.title))}
      </div>

      {(newerPost || olderPost) && (
        <nav
          aria-label="Adjacent posts"
          className="mt-14 pt-6 border-t border-neutral-300 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 font-jura"
        >
          {newerPost ? (
            <button
              type="button"
              onClick={() => onNavigate(collection.route, newerPost.slug)}
              className="flex items-center gap-2 text-left text-black hover:underline underline-offset-4"
            >
              <ArrowLeft size={16} className="shrink-0" />
              <span>
                <span className="block text-xs text-neutral-500">Newer</span>
                <span className="text-[16px]">{newerPost.title}</span>
              </span>
            </button>
          ) : (
            <span />
          )}

          {olderPost && (
            <button
              type="button"
              onClick={() => onNavigate(collection.route, olderPost.slug)}
              className="flex items-center justify-end gap-2 text-right text-black hover:underline underline-offset-4 sm:ml-auto"
            >
              <span>
                <span className="block text-xs text-neutral-500">Older</span>
                <span className="text-[16px]">{olderPost.title}</span>
              </span>
              <ArrowRight size={16} className="shrink-0" />
            </button>
          )}
        </nav>
      )}
    </article>
  );
}
