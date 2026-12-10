export default function Heading({
  as: Tag = 'h2',
  bold = true,
  className = '',
  paragraph = '',
  paragraphClassName = '',
  children,
  ...rest
}) {
  return (
    <>
      <Tag
        className={`${bold ? 'font-bold' : 'font-light'} ${className}`}
        {...rest}
      >
        {children}
      </Tag>

      {paragraph && (
        <p
          className={`text-saib-cool-gray text-lg lh-120 font-light font-weight-300 mt-24 min-h-72 w-full max-w-1643 ${paragraphClassName}`}
        >
          {paragraph}
        </p>
      )}
    </>
  )
}