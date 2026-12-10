import React from 'react'

const CertCard = ({ children, p }) => {
  return (
    <li className="flex min-h-[clamp(180px,22vw,230px)] w-full shrink-0 items-center gap-[clamp(18px,2.5vw,32px)] border-b border-saib-warm-gray bg-saib-cool-gray py-[clamp(28px,4vw,57px)] ps-[clamp(16px,2.5vw,33px)] pe-16 transition-transform duration-1000 ease-in-out hover:scale-[1.03] min-[1100px]:min-h-[clamp(125px,11.3333vw,170px)] min-[1100px]:w-[clamp(290px,27vw,405px)] min-[1100px]:gap-32 min-[1100px]:py-[clamp(30px,3.8vw,57px)] min-[1100px]:ps-33 min-[1100px]:pe-16 min-[1100px]:hover:scale-[1.142]">
      <img
        src="/icones/cert.svg"
        alt=""
        className="h-[clamp(60px,8vw,96px)] w-[clamp(74px,10vw,118px)] shrink-0 min-[1100px]:h-[clamp(40px,3.7333vw,56px)] min-[1100px]:w-[clamp(50px,4.6vw,69px)]"
      />

      <div className="flex min-h-69 w-full flex-col  min-[1100px]:w-[clamp(165px,15.8287vw,237.43px)] min-[1100px]:max-w-[clamp(165px,15.8287vw,237.43px)] min-[1100px]:shrink-0">
        <p className="text-[clamp(16px,2.5vw,26px)] font-light text-white lh-120 min-[1100px]:text-[clamp(15px,1.2967vw,19.45px)]">
          {children}
        </p>
        {p && (
          <p className="text-[clamp(16px,2.5vw,26px)] font-light text-white lh-120 min-[1100px]:text-[clamp(15px,1.2967vw,19.45px)]">
            {p}
          </p>
        )}
      </div>
    </li>
  )
}

export default CertCard