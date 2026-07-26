"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import Image from "next/image";
import { useRef } from "react";

const testimonials = [
  {
    quote: "Marketing Ants transformed our social presence. Our engagement is up 300% and our community has never been more active.",
    name: "Guillermo Rauch",
    role: "CEO of Enigma",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop",
    featured: true,
  },
  {
    quote: "We've seen incredible results with Marketing Ants. Their expertise and dedication exceeded all expectations.",
    name: "Rika Shinoda",
    role: "CEO of Kintsugi",
    image: "https://images.unsplash.com/photo-1512485694743-9c9538b4e6e0?w=200&h=200&fit=crop",
    color: "bg-[#FFB5A7]/40",
  },
  {
    quote: "Their team is highly professional, and their innovative solutions have truly transformed the way we operate.",
    name: "Reacher",
    role: "CEO of OdeaoLabs",
    image: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=200&h=200&fit=crop",
    dark: true,
  },
  {
    quote: "We're extremely satisfied with Marketing Ants. Their expertise and dedication have exceeded our expectations.",
    name: "John",
    role: "CEO of Labsbo",
    image: "https://images.unsplash.com/photo-1615109398623-88346a601842?w=200&h=200&fit=crop",
    dark: true,
  },
  {
    quote: "Their customer support is absolutely exceptional. They are always available and incredibly helpful.",
    name: "Steven Sunny",
    role: "CEO of Boxefi",
    image: "https://images.unsplash.com/photo-1740102074295-c13fae3e4f8a?w=200&h=200&fit=crop",
    dark: true,
  },
  {
    quote: "Marketing Ants has been a key partner in our growth journey. Highly recommended.",
    name: "Paul Brauch",
    role: "CTO of Spectrum",
    image: "https://images.unsplash.com/photo-1590086782957-93c06ef21604?w=200&h=200&fit=crop",
    color: "bg-[#C9B8E8]/40",
  },
  {
    quote: "Marketing Ants has been a true game-changer for us. Their exceptional service, combined with their deep expertise and commitment to excellence, has made a significant impact on our business.",
    name: "Paul Brauch",
    role: "CTO of Spectrum",
    image: "https://images.unsplash.com/photo-1590086782957-93c06ef21604?w=200&h=200&fit=crop",
    featured: true,
  },
];

export default function ClientFeedback() {
  const testimonialRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { delay: i * 0.4, duration: 0.5 },
    }),
    hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
  };

  return (
    <section className="bg-[#FFFAF7] py-20" ref={testimonialRef} id="testimonials">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <TimelineContent
            as="h2"
            animationNum={0}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
            className="text-3xl font-display text-[#3D3D3D] md:text-4xl"
          >
            Trusted by startups and the world&apos;s largest companies
          </TimelineContent>
          <TimelineContent
            as="p"
            animationNum={1}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
            className="text-sm text-[#7A7A7A]"
          >
            Here&apos;s what our clients say about working with us
          </TimelineContent>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            <TimelineContent
              as="div"
              animationNum={2}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
              <article className="relative mt-auto">
                <p className="text-sm leading-relaxed text-[#7A7A7A]">
                  &ldquo;{testimonials[0].quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#3D3D3D]">
                      {testimonials[0].name}
                    </h3>
                    <p className="text-xs text-[#7A7A7A]">{testimonials[0].role}</p>
                  </div>
                  <Image
                    src={testimonials[0].image}
                    alt={testimonials[0].name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              as="div"
              animationNum={3}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-[#FFB5A7]/30 p-6"
            >
              <article className="mt-auto">
                <p className="text-sm leading-relaxed text-[#3D3D3D]/80">
                  &ldquo;{testimonials[1].quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#3D3D3D]">
                      {testimonials[1].name}
                    </h3>
                    <p className="text-xs text-[#7A7A7A]">{testimonials[1].role}</p>
                  </div>
                  <Image
                    src={testimonials[1].image}
                    alt={testimonials[1].name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>

          {/* Center column */}
          <div className="flex flex-col gap-4">
            {testimonials.slice(2, 5).map((t, i) => (
              <TimelineContent
                key={t.name + i}
                as="div"
                animationNum={4 + i}
                customVariants={revealVariants}
                timelineRef={testimonialRef}
                className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-[#111] p-6 text-white"
              >
                <article className="mt-auto">
                  <p className="text-sm leading-relaxed text-gray-300">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold">{t.name}</h3>
                      <p className="text-xs text-gray-400">{t.role}</p>
                    </div>
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-xl object-cover"
                    />
                  </div>
                </article>
              </TimelineContent>
            ))}
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <TimelineContent
              as="div"
              animationNum={7}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-[#C9B8E8]/30 p-6"
            >
              <article className="mt-auto">
                <p className="text-sm leading-relaxed text-[#3D3D3D]/80">
                  &ldquo;{testimonials[5].quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#3D3D3D]">
                      {testimonials[5].name}
                    </h3>
                    <p className="text-xs text-[#7A7A7A]">{testimonials[5].role}</p>
                  </div>
                  <Image
                    src={testimonials[5].image}
                    alt={testimonials[5].name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>

            <TimelineContent
              as="div"
              animationNum={8}
              customVariants={revealVariants}
              timelineRef={testimonialRef}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
              <article className="relative mt-auto">
                <p className="text-sm leading-relaxed text-[#7A7A7A]">
                  &ldquo;{testimonials[6].quote}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#3D3D3D]">
                      {testimonials[6].name}
                    </h3>
                    <p className="text-xs text-[#7A7A7A]">{testimonials[6].role}</p>
                  </div>
                  <Image
                    src={testimonials[6].image}
                    alt={testimonials[6].name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                </div>
              </article>
            </TimelineContent>
          </div>
        </div>
      </div>
    </section>
  );
}
