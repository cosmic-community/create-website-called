interface RichTextProps {
  content: string
  className?: string
}

export default function RichText({ content, className = '' }: RichTextProps) {
  if (!content) {
    return null
  }

  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(content)

  if (looksLikeHtml) {
    return (
      <div
        className={`space-y-4 ${className}`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    )
  }

  return <div className={`space-y-4 whitespace-pre-line ${className}`}>{content}</div>
}