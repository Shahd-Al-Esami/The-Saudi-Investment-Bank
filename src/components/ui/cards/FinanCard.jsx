import React from 'react'

const FinanCard = ({
  title,
  value,
  subtitle,
  hasCurrencyIcon = false,
  showRightBorder = false,
}) => {
  return (
    <article
      className={`p-8  flex flex-col justify-between gap-16  ${
        showRightBorder ? 'min-[900px]:border-e min-[900px]:border-saib-warm-gray' : ''
      }`}
    >
      <h3 className="text-[clamp(14px,1.25vw,24px)] font-bold text-ser lh-120">
        {title}
      </h3>

      <div className="flex items-center gap-8 text-[clamp(22px,2.5vw,48px)]  text-saib-yellow lh-120">
        {hasCurrencyIcon && (
          <img
            src="/icones/sar.svg"
            alt=""
            className="h-[clamp(22px,2.5vw,48px)] w-auto font-normal shrink-0 brightness-0 saturate-100 [filter:brightness(0)_saturate(100%)_invert(76%)_sepia(68%)_saturate(1480%)_hue-rotate(359deg)_brightness(103%)_contrast(104%)]"
          />
        )}
        <span className='font-bold'>{value}</span>
      </div>

      {subtitle && (
        <p className="text-[clamp(12px,1.0417vw,20px)] font-light text-ser lh-120">
          {subtitle}
        </p>
      )}
    </article>
  )
}

export default FinanCard