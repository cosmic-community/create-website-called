import type { ReactNode } from 'react'

interface RichTextProps {
  content: string
  className?: string
}

const INLINE_PATTERN =
  /(!\[[^\]]*\]\([^)\s]+\)|\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*\s][^*]*\*|_[^_\s][^_]*_)/g

function isSafeUrl(url: string): boolean {
  return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(url)
}

function lineAt(lines: string[], index: number): string {
  return lines[index] ?? ''
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(INLINE_PATTERN)
  const nodes: ReactNode[] = []

  parts.forEach((part, index) => {
    if (!part) return
    const key = `${keyPrefix}-${index}`

    const image = part.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)
    const imageAlt = image?.[1] ?? ''
    const imageSrc = image?.[2]
    if (imageSrc && isSafeUrl(imageSrc)) {
      nodes.push(
        <img
          key={key}
          src={imageSrc}
          alt={imageAlt}
          className="my-4 h-auto max-w-full rounded-2xl"
        />
      )
      return
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    const linkText = link?.[1] ?? ''
    const linkHref = link?.[2]
    if (linkHref && isSafeUrl(linkHref)) {
      const external = /^https?:\/\//i.test(linkHref)
      nodes.push(
        <a
          key={key}
          href={linkHref}
          className="font-semibold text-brand-purple underline hover:text-brand-purple-dark"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {renderInline(linkText, key)}
        </a>
      )
      return
    }

    const bold = part.match(/^(?:\*\*|__)([^*_]+)(?:\*\*|__)$/)
    if (bold) {
      nodes.push(<strong key={key}>{bold[1]}</strong>)
      return
    }

    const code = part.match(/^`([^`]+)`$/)
    if (code) {
      nodes.push(
        <code key={key} className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.9em]">
          {code[1]}
        </code>
      )
      return
    }

    const italic = part.match(/^(?:\*|_)([^*_][^*]*)(?:\*|_)$/)
    if (italic) {
      nodes.push(<em key={key}>{italic[1]}</em>)
      return
    }

    nodes.push(part)
  })

  return nodes
}

const HEADING_CLASSES: Record<number, string> = {
  1: 'text-3xl font-extrabold text-slate-900',
  2: 'text-2xl font-bold text-slate-900',
  3: 'text-xl font-bold text-slate-900',
  4: 'text-lg font-semibold text-slate-900',
  5: 'text-base font-semibold text-slate-900',
  6: 'text-sm font-semibold uppercase tracking-wide text-slate-700',
}

const HEADING_PATTERN = /^(#{1,6})\s+(.*)$/
const RULE_PATTERN = /^(-{3,}|\*{3,}|_{3,})$/
const QUOTE_PATTERN = /^>\s?/
const UL_PATTERN = /^\s*[-*+]\s+/
const OL_PATTERN = /^\s*\d+[.)]\s+/
const TOKEN_PATTERN = /^\{\{.*\}\}$/

function startsBlock(trimmed: string): boolean {
  return (
    trimmed.startsWith('```') ||
    HEADING_PATTERN.test(trimmed) ||
    RULE_PATTERN.test(trimmed) ||
    QUOTE_PATTERN.test(trimmed) ||
    UL_PATTERN.test(trimmed) ||
    OL_PATTERN.test(trimmed) ||
    TOKEN_PATTERN.test(trimmed)
  )
}

function renderMarkdown(source: string): ReactNode[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lineAt(lines, i)
    const trimmed = line.trim()
    const key = `b${blocks.length}`

    if (!trimmed || TOKEN_PATTERN.test(trimmed)) {
      i++
      continue
    }

    if (trimmed.startsWith('```')) {
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lineAt(lines, i).trim().startsWith('```')) {
        codeLines.push(lineAt(lines, i))
        i++
      }
      i++
      blocks.push(
        <pre key={key} className="overflow-x-auto rounded-2xl bg-slate-900 p-4 text-sm text-slate-100">
          <code>{codeLines.join('\n')}</code>
        </pre>
      )
      continue
    }

    const heading = trimmed.match(HEADING_PATTERN)
    if (heading) {
      const level = (heading[1] ?? '#').length
      const headingText = heading[2] ?? ''
      const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
      blocks.push(
        <Tag key={key} className={`pt-2 ${HEADING_CLASSES[level] ?? ''}`}>
          {renderInline(headingText, key)}
        </Tag>
      )
      i++
      continue
    }

    if (RULE_PATTERN.test(trimmed)) {
      blocks.push(<hr key={key} className="border-slate-200" />)
      i++
      continue
    }

    if (QUOTE_PATTERN.test(trimmed)) {
      const quoteLines: string[] = []
      while (i < lines.length && QUOTE_PATTERN.test(lineAt(lines, i).trim())) {
        quoteLines.push(lineAt(lines, i).trim().replace(QUOTE_PATTERN, ''))
        i++
      }
      blocks.push(
        <blockquote key={key} className="border-l-4 border-brand-purple pl-4 italic text-slate-600">
          {renderInline(quoteLines.join(' '), key)}
        </blockquote>
      )
      continue
    }

    if (UL_PATTERN.test(line)) {
      const items: string[] = []
      while (i < lines.length && UL_PATTERN.test(lineAt(lines, i))) {
        items.push(lineAt(lines, i).replace(UL_PATTERN, ''))
        i++
      }
      blocks.push(
        <ul key={key} className="list-disc space-y-1 pl-6">
          {items.map((item, idx) => (
            <li key={`${key}-${idx}`}>{renderInline(item, `${key}-${idx}`)}</li>
          ))}
        </ul>
      )
      continue
    }

    if (OL_PATTERN.test(line)) {
      const items: string[] = []
      while (i < lines.length && OL_PATTERN.test(lineAt(lines, i))) {
        items.push(lineAt(lines, i).replace(OL_PATTERN, ''))
        i++
      }
      blocks.push(
        <ol key={key} className="list-decimal space-y-1 pl-6">
          {items.map((item, idx) => (
            <li key={`${key}-${idx}`}>{renderInline(item, `${key}-${idx}`)}</li>
          ))}
        </ol>
      )
      continue
    }

    const paragraphLines: string[] = []
    while (i < lines.length && lineAt(lines, i).trim() && !startsBlock(lineAt(lines, i).trim())) {
      paragraphLines.push(lineAt(lines, i).trim())
      i++
    }
    if (paragraphLines.length === 0) {
      i++
      continue
    }
    blocks.push(<p key={key}>{renderInline(paragraphLines.join(' '), key)}</p>)
  }

  return blocks
}

export default function RichText({ content, className = '' }: RichTextProps) {
  if (!content) {
    return null
  }

  const looksLikeHtml = /<\/?(p|div|h[1-6]|ul|ol|li|br|strong|em|a|img|blockquote)\b[^>]*>/i.test(content)

  if (looksLikeHtml) {
    return (
      <div
        className={`space-y-4 ${className}`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    )
  }

  return <div className={`space-y-4 ${className}`}>{renderMarkdown(content)}</div>
}
