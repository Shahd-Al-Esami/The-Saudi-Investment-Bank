import Heading from '../common/Heading'
import Button from '../common/Button'
import heroImg from '../../assets/images/hero.jpg'

export default function Hero() {
  return (
    <section id="hero" className="relative w-full">
      <div className="relative isolate h-[clamp(40rem,50.3125vw,67.5rem)] w-full">
        <img
          src={heroImg}
          alt=""
          className="pointer-events-none absolute inset-0 -z-20 size-full object-cover object-bottom"
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-0 -z-10 overflow-hidden ">
          <img
            src="/icones/Vector1.svg"
            alt=""
            aria-hidden="true"
className="
  absolute
  top-[clamp(20rem,38vw,22rem)]
  start-1/2
  -translate-x-1/2
  h-auto
  w-[85vw]
  max-w-[55rem]
  object-contain
  min-[1024px]:top-[clamp(14rem,23.9583vw,22.75rem)]
  min-[1200px]:start-[clamp(13.5rem,27.2396vw,32.6875rem)]
  min-[1200px]:-translate-x-1/2
  min-[1200px]:w-[clamp(22rem,73.125vw,87.65rem)]
  min-[1200px]:max-w-none

  animate-figma-rise
  motion-reduce:animate-none
"          />
        </div>

        {/* <div className="absolute lg:top-[clamp(8rem,18.8021vw,22.5625rem)]  lg:start-[clamp(1.5rem,11.4583vw,13.75rem)] flex flex-col items-center gap-24 p-16"> */}
         <div className="
  absolute
  top-1/2
  start-1/2
  -translate-x-1/2
  -translate-y-1/2

  min-[1200px]:top-[clamp(8rem,18.8021vw,22.5625rem)]
  min-[1200px]:start-[clamp(1.5rem,11.4583vw,13.75rem)]
  min-[1200px]:translate-x-0
  min-[1200px]:translate-y-0

  flex flex-col items-center gap-24 p-16
">
         
          <Heading
            as="h1"
            className="m-0! text-[clamp(2.5rem,6.25vw,7.5rem)]! leading-[1.1]! min-[1200px]:text-white text-saib-cool-gray"
          >
            Overview
          </Heading>

          <Button
            color="gray"
            className="h-[clamp(2.5rem,3.2292vw,3.875rem)] w-[clamp(8.5rem,14.375vw,17.25rem)] items-center justify-center whitespace-nowrap text-[clamp(0.875rem,1.25vw,1.5rem)]!"
          >
            Download PDF
          </Button>
        </div>
      </div>
    </section>
  )
}