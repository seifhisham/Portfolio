"use client"

import React from 'react'
import SectionHeading from './section-heading'
import { motion } from 'framer-motion'
import { useSectionInView } from "@/lib/hooks";

export default function about() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section 
      ref={ref}
      initial={{ opacity:0, y:100 }}
      animate={{ opacity:1, y:0 }}
      transition={{ delay: 0.175 }}
      id='about'
      className='mb-28 max-w-[50rem] text-center leading-8 sm:mb-40 scroll-mt-28'
    >
      <SectionHeading>About Me</SectionHeading>
      <div className="mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-lg bg-gray-100 dark:bg-gray-900 p-6 shadow-lg"
        >
          <p className="mb-6">
            At <span className="font-medium text-primary">Develop Network</span>, I take
            apps from the first API design through release on Google Play and the
            App Store. I also maintain them after launch. For Ridey, I used Google
            Maps to help renters find nearby cars and Firebase Cloud Messaging to
            keep them updated on bookings and trips.
          </p>
          <p className="italic text-gray-700 dark:text-gray-300">
            I also build custom web apps and CRM systems for freelance clients.
            I work with Next.js, Supabase, NestJS and PostgreSQL, and I design
            apps that people can use in both Arabic and English.
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}
