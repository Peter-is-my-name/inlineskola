"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";

interface Props {
  videoId: string;
  title: string;
  /*
    Vlastní náhled. Bez něj se použije náhled z YouTube — ten ale u starších
    videí často neexistuje v plném rozlišení, takže když máme svůj obrázek
    z knihovny, má přednost.
  */
  poster?: string;
  /** Šířka rámu. Klient si stěžoval, že jsou videa příliš velká. */
  sirka?: "bezna" | "uzka";
}

/*
  Click-to-load YouTube embed, styled identically to the sport pages'
  video section (SportDetail.tsx -> SportVideo): rounded frame, border,
  shadow, 16:9 poster with a green play button. Loads the real iframe
  only after the user clicks, instead of embedding YouTube's player
  (and its JS) up front.
*/
export default function YouTubeVideo({
  videoId,
  title,
  poster,
  sirka = "uzka",
}: Props) {
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section className="relative pb-16 sm:pb-24">
      <div
        className={`relative mx-auto px-4 sm:px-6 lg:px-10 ${
          sirka === "uzka" ? "max-w-[880px]" : "max-w-[1100px]"
        }`}
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative rounded-[28px] overflow-hidden border-[1.5px] border-foreground/90 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] aspect-[16/9] bg-foreground/5"
        >
          {playing ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Přehrát video: ${title}`}
              className="group absolute inset-0 size-full"
            >
              <Image
                src={poster || `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
                alt={title}
                fill
                sizes="(min-width: 880px) 880px, 100vw"
                className="object-cover"
                priority
              />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center size-[88px] sm:size-[104px] rounded-full bg-cta-green border-[2.5px] border-foreground group-hover:scale-105 transition-transform shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)]">
                <Play className="size-9 sm:size-11 fill-foreground text-foreground ml-1" />
              </span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
