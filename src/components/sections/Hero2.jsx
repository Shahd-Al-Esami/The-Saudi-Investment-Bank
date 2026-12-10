import Heading from '../common/Heading'
import Button from '../common/Button'
import heroImg from '../../assets/images/sanstainability.jpg'

export default function Hero2() {
  return (
    <section id="hero" className="relative w-full">
      <div className="relative isolate min-h-640 h-[clamp(40rem,56.25vw,67.5rem)] w-full">
        {/* طبقة الخلفية */}
        <div className="pointer-events-none absolute inset-0 -z-20 overflow-x-clip">
          <img
            src={heroImg}
            alt=""
            className="size-full object-cover"
          />
        </div>

        {/* حاوية المثلث */}
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-0 -z-10 overflow-x-clip overflow-hidden">
          <img
            src="/icones/Vector1.svg"
            alt=""
            aria-hidden="true"
            className="absolute top-[clamp(14rem,23.9583vw,28.75rem)] start-[clamp(13.5rem,27.2396vw,32.6875rem)] -translate-x-1/2 h-auto w-[clamp(22rem,73.125vw,87.65rem)] max-w-none object-contain animate-figma-rise motion-reduce:animate-none"
          />
        </div>

<div className="absolute top-[clamp(14rem,25.5729vw,30.6875rem)] start-[clamp(1.5rem,12.2917vw,14.75rem)] flex flex-col items-start gap-24 ">
  {/* الهيدنغ Overview: يسار 236px، أسفل 457px */}
  <Heading
    as="h1"
    className="m-0 text-[clamp(2.5rem,6.25vw,7.5rem)] lh-110 text-white "
  >
Sustainability Review 
  </Heading>


</div>
      </div>
    </section>
  )
}