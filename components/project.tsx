"use client";

import { useRef } from "react";
import { projectsData } from "@/lib/data";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

type ProjectProps = (typeof projectsData)[number];

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  links,
}: ProjectProps) {
  const isIcon = imageUrl.width === imageUrl.height;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="group mb-3 sm:mb-8 last:mb-0"
    >
      <section className="bg-white dark:bg-gray-800/40 max-w-[42rem]
        border border-black/5 dark:border-white/5 rounded-lg overflow-hidden
        relative
        hover:bg-gray-100 dark:hover:bg-gray-700/50
        transition-colors duration-300
        sm:pr-8 sm:group-even:pl-8">
        <Image
          src={imageUrl}
          alt={title}
          sizes={isIcon ? "(min-width: 640px) 208px, 128px" : "(min-width: 640px) 452px, 100vw"}
          className={isIcon
            ? "mx-auto mt-6 w-32 rounded-[22%] shadow-lg sm:absolute sm:top-1/2 sm:right-[9%] sm:mt-0 sm:w-52 sm:-translate-y-1/2 sm:group-even:left-[9%] sm:group-even:right-auto transition-transform group-hover:scale-105"
            : "mt-5 mx-auto w-[calc(100%-2.5rem)] rounded-lg shadow-xl sm:absolute sm:mt-0 sm:top-8 sm:-right-40 sm:w-[28.25rem] sm:group-even:right-auto sm:group-even:-left-40 sm:transition-all sm:duration-300 sm:group-hover:scale-[1.04] sm:group-hover:-translate-x-3 sm:group-hover:translate-y-3 sm:group-hover:-rotate-2 sm:group-even:group-hover:translate-x-3 sm:group-even:group-hover:rotate-2"}
        />
        <div className="pt-4 pb-7 px-5 sm:pl-10 sm:pt-10 flex flex-col h-full sm:pr-2 sm:max-w-[50%] sm:group-even:ml-[18rem]">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">
            {description}
          </p>
          {links.length > 0 && (
            <div className="mt-4 mb-2 sm:mb-2 flex flex-wrap gap-3">
              {links.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center rounded-md px-4 py-2 text-sm font-medium text-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${label === "GitHub" ? "bg-gray-900 hover:bg-black dark:bg-gray-700 dark:hover:bg-gray-800" : "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"}`}
                >
                  {label}
                </a>
              ))}
            </div>
          )}
          <ul className="flex flex-wrap mt-2 gap-2">
            {tags.map((tag, index) => (
              <li
                className="bg-gray-900 dark:bg-gray-700 px-3 py-1 text-[0.7rem]
                  uppercase tracking-wider text-white dark:text-gray-200
                  rounded-full shadow-sm hover:shadow-md transition-shadow
                  duration-300"
                key={index}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

      </section>
    </motion.div>
  );
}