'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { asset } from '@/lib/asset'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-12 md:py-16 relative bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-teal-content font-medium mb-3">
              About
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-teal-dark mb-6 leading-tight">
              From developer to the sole designer shipping data-heavy products.
            </h1>
            <p className="text-teal-dark/80 leading-relaxed text-lg">
              I spent twelve years as a Java developer building enterprise systems. Since 2023 I have been the only designer at Dynamon, shipping telematics and fleet products where the interface has to hold real operational data.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative h-72 md:h-96 lg:h-[440px] rounded-lg overflow-hidden"
          >
            <Image
              src={asset('/girlriver.jpg')}
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 50, filter: 'blur(8px)' }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-14 md:mt-20"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-teal-content font-medium mb-2">Career</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-teal-dark mb-8">From Code to Canvas</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            <div className="rounded-xl overflow-hidden ring-1 ring-slate-200 bg-slate-50 flex min-h-[100px]">
              <div className="relative w-[38%] shrink-0 bg-slate-800 border-r border-slate-900/40">
                <Image
                  src={asset('/logocpg.png')}
                  alt="CPG Logistics"
                  fill
                  className="object-contain p-5"
                  sizes="(max-width: 768px) 38vw, 300px"
                />
              </div>
              <div className="flex-1 px-6 py-5 flex flex-col justify-center">
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400 mb-1.5">
                  Java Development · 2012 – 2023
                </p>
                <h3 className="text-lg md:text-xl font-serif font-bold text-teal-dark mb-1.5">
                  Java Developer
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  A logistics technology company specialising in transport management systems. Built enterprise-grade systems developing deep foundations in problem-solving and technical rigour.
                </p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden ring-1 ring-teal-light/40 bg-teal-light/10 flex min-h-[100px]">
              <div className="relative w-[38%] shrink-0 bg-white/70 border-r border-teal-light/20">
                <Image
                  src={asset('/DynamonLogo.svg')}
                  alt="Dynamon"
                  fill
                  className="object-contain p-5"
                  sizes="(max-width: 768px) 38vw, 300px"
                />
              </div>
              <div className="flex-1 px-6 py-5 flex flex-col justify-center">
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-teal-content/70 mb-1.5">
                  UX / UI Design · 2023 – Present
                </p>
                <h3 className="text-lg md:text-xl font-serif font-bold text-teal-dark mb-1.5">
                  UX / UI Designer
                </h3>
                <p className="text-teal-dark/60 text-sm leading-relaxed">
                  A fleet intelligence platform delivering real-time telematics and analytics. Sole designer shipping multiple data-heavy products, bringing a technical lens to every user experience decision.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
