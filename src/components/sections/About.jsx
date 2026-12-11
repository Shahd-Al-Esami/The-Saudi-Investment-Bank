import React, { useState } from 'react'
import Button from '../common/Button'
import Heading from '../common/Heading'
import AwardCard from '../ui/cards/AwardCard'
import { awards } from '../../constants/awards'
import CertCard from '../ui/cards/CertCard'
import { certs } from '../../constants/certs'
import FinanCard from '../ui/cards/FinanCard'
import { financialHighlights } from '../../constants/financialHighlights'

export default function About() {
  const [activeTab, setActiveTab] = useState('glance')

  const tabs = [
    { id: 'glance', label: 'At a Glance' },
    { id: 'review', label: 'Year in Review' },
    { id: 'investment', label: 'Investment Case' },
  ]

  const sharedParagraph =
    "In 2025, SAIB delivered tangible progress across products, funding, digital capability and external recognition. Strong execution, disciplined innovation and continued focus on governance translated into measurable outcomes that strengthened the Bank's market position, diversified its funding base and reinforced trust among customers, partners and regulators. The highlights below capture the milestones that defined the year and signal the Bank's readiness for the next phase of growth."

  return (
    <div className="relative isolate overflow-x-clip pt-70 xl:pt-135">
    <section className="relative">
        <div className="relative mb-[clamp(48px,7.0313vw,135px)] mt-20 xl:mt-40 flex flex-col items-center justify-center gap-[clamp(12px,1.25vw,24px)] ps-[clamp(16px,7.0833vw,136px)] pe-[clamp(16px,7.3438vw,141px)] min-[755px]:flex-row">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <Button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                color={isActive ? undefined : 'outLine'}
                className={`flex min-h-[clamp(44px,3.3333vw,64px)] w-full max-w-304 shrink-0 items-center justify-center px-[clamp(16px,4.349vw,83.5px)]! py-[clamp(8px,0.9115vw,17.5px)]! text-center text-[clamp(14px,1.25vw,24px)] font-bold lh-120 text-nowrap min-[755px]:w-auto min-[755px]:min-w-[clamp(160px,15.8333vw,304px)] ${
                  isActive ? 'bg-saib-yellow text-white' : ''
                }`}
              >
                {tab.label}
              </Button>
            )
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc(100%+67px)] left-1/2 -z-10 w-[clamp(900px,145.8333vw,2800px)] -translate-x-1/2"
          >
            <img
              src="/icones/Vector4.svg"
              alt=""
              className="h-auto w-full max-w-none select-none"
            />
          </div>
        </div>


<div className="flex w-full min-w-0 flex-col !ps-[clamp(16px,7.0833vw,136px)] !pe-[clamp(16px,7.3438vw,141px)]">
  {activeTab === 'glance' && (
    <Heading
      as="h1"
      className="w-full min-w-0 !text-[clamp(20px,2.5vw,48px)] lh-120 text-saib-cool-gray tracking-normal"
      paragraph={sharedParagraph}
    >
      Performance, recognition and momentum
    </Heading>
  )}

  {activeTab === 'review' && (
    <Heading
      as="h1"
      className="w-full min-w-0 !text-[clamp(28px,2.5vw,48px)] lh-120 text-saib-cool-gray"
      paragraph={sharedParagraph}
    >
      Year in Review
    </Heading>
  )}

  {activeTab === 'investment' && (
    <Heading
      as="h1"
      className="w-full min-w-0 !text-[clamp(25px,2.5vw,48px)] font-bold text-saib-cool-gray"
      paragraph={sharedParagraph}
    >
      Investment Case
    </Heading>
  )}
</div>




        <div className=" mt-70 xl:mt-112 max-h-397 bg-saib-cool-gray pt-53.5 ">

          <div className="ps-[clamp(16px,7.0833vw,136px)] pe-[clamp(16px,7.3438vw,141px)]">
            <Heading as="h2" className="text-[clamp(20px,2.083vw,40px)] text-saib-yellow lh-120">
              Awards and Recognition
            </Heading>
          </div>

          <div
            role="region"
            aria-label="Awards"
            tabIndex={0}
            className="group overflow-hidden motion-reduce:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              dir="ltr"
              className="mt-32  xl:mt-72 mb-32 xl:mb-53  flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none"
            >
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 motion-reduce:[&:nth-child(2)]:hidden"
                >
                  {awards.map((award) => (
                    <AwardCard key={award.id}>{award.text}</AwardCard>
                  ))}
                </ul>
              ))}
            </div>
          </div>


        </div>



<div className="mt-40 xl:mt-112">
  <div className="ps-[clamp(16px,7.0833vw,136px)] pe-[clamp(16px,7.3438vw,141px)]">
    <Heading
      as="h2"
      className="text-[clamp(20px,2.083vw,40px)] text-saib-yellow lh-120"
    >
      Certifications and Standards
    </Heading>
 

<ul className="mt-40 xl:mt-72 flex w-full flex-col items-center gap-24 py-12 min-[1100px]:flex-row min-[1100px]:flex-nowrap min-[1100px]:justify-between min-[1100px]:gap-[clamp(12px,2vw,48px)] min-[1100px]:px-28">
  {certs.map((cert) => (
    <CertCard key={cert.id} p={cert.p}>
      {cert.text}
    </CertCard>
  ))}
</ul>

</div> 

</div>




  <div className=" mt-40 xl:mt-112  pt-53.5 mb-50 xl:mb-186">

          <div className="ps-[clamp(16px,7.0833vw,136px)] pe-[clamp(16px,7.3438vw,141px)] ">
            <Heading as="h2" className="text-[clamp(20px,2.083vw,40px)] text-saib-cool-gray lh-120">
             Financial Highlights
            </Heading>

<div className="mt-40 xl:mt-72 grid w-full max-w-1628 grid-cols-1 gap-24 min-[640px]:grid-cols-2 min-[900px]:grid-cols-3 min-[900px]:gap-x-64 min-[900px]:gap-y-40 min-[1920px]:max-w-none min-[1920px]:gap-x-[calc(64px+(100vw-1920px)*0.05)] min-[1920px]:gap-y-[calc(40px+(100vw-1920px)*0.03)]"> 
         {financialHighlights.map((item, index) => {
         
  const isThreeColumns = index % 3 !== 2
  const isTwoColumns = index % 2 !== 1
  const isLastItem = index === financialHighlights.length - 1   
         return (
            <FinanCard
              key={item.id}
              title={item.title}
              value={item.value}
              subtitle={item.subtitle}
              hasCurrencyIcon={item.hasCurrencyIcon}
              // showRightBorder={isNotLastInThreeColRow}
   
      showRightBorder={isThreeColumns}
      showBottomBorder={!isLastItem}
            />
          )
        })}
      </div>
</div>
          </div>

      </section>
    </div>
  )
}