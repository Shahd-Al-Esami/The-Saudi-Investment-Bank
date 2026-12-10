import React from 'react'
import Button from '../components/common/Button'
import Heading from '../components/common/Heading'

const NotFoundPage = () => {
  return (
    <main className="relative isolate flex min-h-[calc(100dvh-7.125rem)] w-full flex-col justify-center overflow-x-clip py-70 ps-[clamp(16px,7.0833vw,136px)] pe-[clamp(16px,7.3438vw,141px)] xl:py-135">
      {/* الفيكتور الهندسي الخلفي بنفس روح التصميم */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[clamp(900px,145.8333vw,2800px)] -translate-x-1/2 -translate-y-1/2 opacity-80"
      >
        <img
          src="/icones/Vector4.svg"
          alt=""
          className="h-auto w-full max-w-none select-none"
        />
      </div>

      <div className="relative z-10 flex w-full max-w-1628 flex-col items-start gap-24 min-[1920px]:max-w-none min-[1920px]:gap-[calc(24px+(100vw-1920px)*0.02)]">
        {/* شارة الحالة 404 */}
        <span className="inline-flex items-center gap-8 border-s-4 border-saib-yellow bg-saib-cool-gray px-16 py-8 text-[clamp(14px,1.25vw,24px)] font-bold text-saib-yellow lh-120">
          404 Error
        </span>

        {/* العنوان والوصف */}
        <div className="flex max-w-3xl flex-col gap-16 min-[1920px]:max-w-[55vw]">
          <Heading
            as="h1"
            className="w-full min-w-0 !text-[clamp(28px,2.5vw,48px)] font-bold text-saib-cool-gray lh-120 tracking-normal"
            paragraph="The page you are looking for might have been moved, removed, or is temporarily unavailable. Use the actions below to return to the report overview or explore key sections."
          >
            Page not found
          </Heading>
        </div>

        {/* أزرار العودة والتنقل */}
        <div className="mt-16 flex flex-col items-stretch gap-[clamp(12px,1.25vw,24px)] sm:flex-row sm:flex-wrap sm:items-center">
          <a href="/">
            <Button
              type="button"
              className="flex min-h-[clamp(44px,3.3333vw,64px)] w-full shrink-0 items-center justify-center bg-saib-yellow px-[clamp(20px,3vw,56px)]! py-[clamp(8px,0.9115vw,17.5px)]! text-center text-[clamp(14px,1.25vw,24px)] font-bold text-white lh-120 text-nowrap sm:w-auto sm:min-w-[clamp(180px,15.8333vw,304px)]"
            >
              Back to Home
            </Button>
          </a>

        
        </div>
      </div>
    </main>
  )
}

export default NotFoundPage