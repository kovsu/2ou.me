interface ProjectRecordProps {
  title: string
  link: string
  description?: string
}

export function ProjectRecord({
  title,
  link,
  description,
}: ProjectRecordProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="-mx-3 flex min-h-12 flex-col rounded-surface px-3 py-3 no-underline transition-colors duration-150 [@media(hover:hover)]:hover:bg-foreground/[0.04]"
    >
      <h3 className="text-copy-16 font-normal leading-6 text-foreground">
        {title}
      </h3>

      {description ? (
        <p className="text-copy-16 leading-6 text-foreground/55">
          {description}
        </p>
      ) : null}
    </a>
  )
}
