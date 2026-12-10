const rotation = {
  up: '-rotate-90',
  prev: 'rotate-180 rtl:rotate-0',
  next: 'rtl:rotate-180',
}

const motion =
  'transition-transform duration-1000 ease-in-out motion-reduce:transition-none'

export default function ArrowButton({ direction = 'next', label, className = '', ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`group size-44 cursor-pointer rounded-full md:size-58
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saib-cool-gray
        disabled:pointer-events-none disabled:opacity-50 ${className}`}
      {...rest}
    >
      <svg
        viewBox="0 0 58 58"
        aria-hidden="true"
        className={`size-full overflow-visible ${rotation[direction]}`}
      >
        {/* الدائرة: بتكبر عند الـ hover */}
        <circle
          cx="28.7919"
          cy="28.7916"
          r="22.5453"
          className={`origin-center fill-white stroke-saib-cool-gray [transform-box:fill-box]
            group-hover:scale-125 group-focus-visible:scale-125 ${motion}`}
        />

        {/* السهم: بينزلق لحافة الدائرة عند الـ hover */}
        <path
          d="M21.6362 21.4286C21.5427 21.3333 21.4315 21.2577 21.309 21.2061C21.1864 21.1545 21.055 21.1279 20.9222 21.1279C20.7895 21.1279 20.658 21.1545 20.5355 21.2061C20.413 21.2577 20.3017 21.3333 20.2083 21.4286L22.4782 19.1082C22.887 18.6915 23.3733 18.3607 23.9092 18.1349C24.4451 17.9092 25.0198 17.793 25.6003 17.793C26.1809 17.793 26.7556 17.9092 27.2915 18.1349C27.8274 18.3607 28.3137 18.6915 28.7225 19.1082L38.2083 28.7914L28.7225 38.4777C28.3137 38.8945 27.8274 39.2253 27.2915 39.451C26.7556 39.6767 26.1809 39.793 25.6003 39.793C25.0198 39.793 24.4451 39.6767 23.9092 39.451C23.3733 39.2253 22.887 38.8945 22.4782 38.4777L20.2083 36.1573C20.3018 36.2525 20.4131 36.328 20.5356 36.3795C20.6581 36.4311 20.7895 36.4576 20.9222 36.4576C21.0549 36.4576 21.1863 36.4311 21.3089 36.3795C21.4314 36.328 21.5427 36.2525 21.6362 36.1573L28.85 28.7935L21.6362 21.4286Z"
          className={`fill-saib-yellow group-hover:translate-x-[28px] group-focus-visible:translate-x-[28px] ${motion}`}
        />
      </svg>
    </button>
  )
}