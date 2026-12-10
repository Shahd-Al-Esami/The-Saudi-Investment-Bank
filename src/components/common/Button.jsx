const colors = {
  gray: 'bg-saib-cool-gray text-white hover:bg-black',
  yellow: 'bg-saib-yellow text-white hover:bg-saib-yellow-20',
  outLine: 'bg-transparent border-1 border-saib-yellow text-saib-cool-gray hover:bg-saib-yellow hover:text-white ',
}

export default function Button({
  color ,
  href,
 
  className = '',
  children,
  ...rest
}) {
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      {...(href ? { href } : { type: 'button' })}
      className={`inline-flex z-30 cursor-pointer items-center justify-center rounded-normal px-12 py-8
        font-bold transition-colors duration-300 ease-in-out
        ${colors[color]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}