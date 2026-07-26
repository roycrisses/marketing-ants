"use client";

import { motion, useReducedMotion } from "motion/react";
import { Star, Camera, Music, Play, Phone } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

function RatingStars() {
  return (
    <div className="flex items-center justify-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
        Rating: 5/5
      </span>
      <span className="flex" role="img" aria-label="Rated 5 out of 5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-[#f2731d] text-[#f2731d]" />
        ))}
      </span>
    </div>
  );
}

function SocialBadgeCluster() {
  return (
    <span className="relative inline-flex items-center align-middle" aria-hidden="true">
      <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#e1306c] ring-2 ring-white md:h-8 md:w-8">
        <Camera className="h-3.5 w-3.5 text-white md:h-4 md:w-4" />
      </span>
      <span className="relative z-20 -ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#111] ring-2 ring-white md:h-8 md:w-8">
        <Music className="h-3.5 w-3.5 text-white md:h-4 md:w-4" />
      </span>
      <span className="relative z-30 -ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#ff0000] ring-2 ring-white md:h-8 md:w-8">
        <Play className="h-3.5 w-3.5 text-white md:h-4 md:w-4" />
      </span>
      <span className="relative z-40 -ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#1877f2] ring-2 ring-white md:h-8 md:w-8">
        <span className="text-xs font-bold text-white md:text-sm">f</span>
      </span>
    </span>
  );
}

function CTAButton({
  variant = "default",
  icon: Icon,
  href,
  children,
}: {
  variant?: "default" | "ghost";
  icon?: React.ElementType;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-full px-7 text-sm font-semibold uppercase tracking-[0.05em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2731d] focus-visible:ring-offset-2",
        variant === "default"
          ? "bg-[#0b0a0f] text-white hover:bg-[#0b0a0f]/90"
          : "border border-[#d8d8dc] bg-transparent text-[#0b0a0f] hover:border-[#0b0a0f]/30 hover:bg-black/5"
      )}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </Link>
  );
}

function RawSvg({ html, className }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function FloatingIcon({
  className,
  children,
  delay,
  size = 36,
}: {
  className: string;
  children: React.ReactNode;
  delay: number;
  size?: number;
}) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={`absolute ${className}`}
      initial={reducedMotion ? undefined : { y: 0 }}
      animate={
        reducedMotion
          ? undefined
          : {
              y: [0, -6, 0],
            }
      }
      transition={{
        y: {
          duration: 3,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      style={{ width: size, height: size }}
    >
      {children}
    </motion.div>
  );
}

const reducedMotionAnim = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const noMotionAnim = {};

export default function HeroSocial() {
  const reducedMotion = useReducedMotion() ?? false;
  const anim = reducedMotion ? noMotionAnim : reducedMotionAnim;

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-white px-6">
      <div className="mx-auto max-w-3xl text-center">
        {/* Rating */}
        <motion.div
          {...anim}
          transition={{ duration: 0.5 }}
        >
          <RatingStars />
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...anim}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-[clamp(1.75rem,5vw,2.75rem)] font-extrabold leading-[1.15] tracking-tight text-[#0b0a0f]"
        >
          Social media{" "}
          <SocialBadgeCluster />{" "}
          that
          <br className="hidden sm:block" /> actually drives growth
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...anim}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-5 max-w-[480px] text-[15px] leading-relaxed text-[#6b6b76]"
        >
          We help brands turn attention into results with content, strategy, and
          consistent execution across every platform.
        </motion.p>

        {/* Special offer toast */}
        <div className="relative mx-auto mt-8 max-w-max">
          {/* Swirly dashed lines pointing to toast */}
          <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
            <svg
              className="absolute -left-[120px] -top-10 h-20 w-28 sm:-left-[160px] sm:-top-12 sm:h-24 sm:w-36"
              viewBox="0 0 144 96"
              fill="none"
            >
              <motion.path
                d="M144,48 C100,48 80,20 50,30 C30,36 20,48 0,48"
                stroke="#e8590c"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
              />
            </svg>
            <svg
              className="absolute -right-[120px] -top-10 h-20 w-28 sm:-right-[160px] sm:-top-12 sm:h-24 sm:w-36"
              viewBox="0 0 144 96"
              fill="none"
            >
              <motion.path
                d="M0,48 C44,48 64,20 94,30 C114,36 124,48 144,48"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 1.5, delay: 1.0, ease: "easeInOut" }}
              />
            </svg>
          </div>

          <motion.a
            href="#pricing"
            {...anim}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="shiny-toast group relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#0b0a0f] shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.03]"
          >
            <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-secondary-400 text-[9px] font-bold text-white">
              🎉
            </span>
            <span className="relative z-10">
              Get a <strong>free website with hosting</strong> in our{" "}
              <span className="font-semibold text-brand-500">Special Deluxe</span> package
            </span>
            <span className="relative z-10 ml-1 text-brand-500 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </motion.a>
        </div>

        {/* CTA row */}
        <motion.div
          {...anim}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <CTAButton href="#contact" icon={Phone}>
            Book a call
          </CTAButton>
          <CTAButton href="#pricing" variant="ghost">
            See pricing
          </CTAButton>
        </motion.div>
      </div>

      {/* Floating platform logos */}
      <div className="pointer-events-none absolute inset-0 overflow-visible max-md:hidden" aria-hidden="true">
        <FloatingIcon className="left-[3%] top-[18%]" delay={0.2} size={40}>
          <svg xmlns="http://www.w3.org/2000/svg" width="256" height="171" preserveAspectRatio="xMidYMid" viewBox="0 0 256 171"><defs><linearGradient id="a" x1="13.878%" x2="89.144%" y1="55.934%" y2="58.694%"><stop offset="0%" stop-color="#0064E1"/><stop offset="40%" stop-color="#0064E1"/><stop offset="83%" stop-color="#0073EE"/><stop offset="100%" stop-color="#0082FB"/></linearGradient><linearGradient id="b" x1="54.315%" x2="54.315%" y1="82.782%" y2="39.307%"><stop offset="0%" stop-color="#0082FB"/><stop offset="100%" stop-color="#0064E0"/></linearGradient></defs><path fill="#0081FB" d="M27.651 112.136c0 9.775 2.146 17.28 4.95 21.82 3.677 5.947 9.16 8.466 14.751 8.466 7.211 0 13.808-1.79 26.52-19.372 10.185-14.092 22.186-33.874 30.26-46.275l13.675-21.01c9.499-14.591 20.493-30.811 33.1-41.806C161.196 4.985 172.298 0 183.47 0c18.758 0 36.625 10.87 50.3 31.257C248.735 53.584 256 81.707 256 110.729c0 17.253-3.4 29.93-9.187 39.946-5.591 9.686-16.488 19.363-34.818 19.363v-27.616c15.695 0 19.612-14.422 19.612-30.927 0-23.52-5.484-49.623-17.564-68.273-8.574-13.23-19.684-21.313-31.907-21.313-13.22 0-23.859 9.97-35.815 27.75-6.356 9.445-12.882 20.956-20.208 33.944l-8.066 14.289c-16.203 28.728-20.307 35.271-28.408 46.07-14.2 18.91-26.324 26.076-42.287 26.076-18.935 0-30.91-8.2-38.325-20.556C2.973 139.413 0 126.202 0 111.148l27.651.988Z"/><path fill="url(#a)" d="M21.802 33.206C34.48 13.666 52.774 0 73.757 0 85.91 0 97.99 3.597 110.605 13.897c13.798 11.261 28.505 29.805 46.853 60.368l6.58 10.967c15.881 26.459 24.917 40.07 30.205 46.49 6.802 8.243 11.565 10.7 17.752 10.7 15.695 0 19.612-14.422 19.612-30.927l24.393-.766c0 17.253-3.4 29.93-9.187 39.946-5.591 9.686-16.488 19.363-34.818 19.363-11.395 0-21.49-2.475-32.654-13.007-8.582-8.083-18.615-22.443-26.334-35.352l-22.96-38.352C118.528 64.08 107.96 49.73 101.845 43.23c-6.578-6.988-15.036-15.428-28.532-15.428-10.923 0-20.2 7.666-27.963 19.39L21.802 33.206Z"/><path fill="url(#b)" d="M73.312 27.802c-10.923 0-20.2 7.666-27.963 19.39-10.976 16.568-17.698 41.245-17.698 64.944 0 9.775 2.146 17.28 4.95 21.82L9.027 149.482C2.973 139.413 0 126.202 0 111.148 0 83.772 7.514 55.24 21.802 33.206 34.48 13.666 52.774 0 73.757 0l-.445 27.802Z"/></svg>
        </FloatingIcon>
        <FloatingIcon className="left-[8%] top-[55%]" delay={0.7} size={32}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 666.667 666.667"><defs><clipPath id="a" clipPathUnits="userSpaceOnUse"><path d="M0 700h700V0H0Z"/></clipPath></defs><g clip-path="url(#a)" transform="matrix(1.33333 0 0 -1.33333 -133.333 800)"><path d="M0 0c0 138.071-111.929 250-250 250S-500 138.071-500 0c0-117.245 80.715-215.622 189.606-242.638v166.242h-51.552V0h51.552v32.919c0 85.092 38.508 124.532 122.048 124.532 15.838 0 43.167-3.105 54.347-6.211V81.986c-5.901.621-16.149.932-28.882.932-40.993 0-56.832-15.528-56.832-55.9V0h81.659l-14.028-76.396h-67.631v-171.773C-95.927-233.218 0-127.818 0 0" fill="#0866ff" fillOpacity="1" fillRule="nonzero" stroke="none" transform="translate(600 350)"/><path d="m0 0 14.029 76.396H-67.63v27.019c0 40.372 15.838 55.899 56.831 55.899 12.733 0 22.981-.31 28.882-.931v69.253c-11.18 3.106-38.509 6.212-54.347 6.212-83.539 0-122.048-39.441-122.048-124.533V76.396h-51.552V0h51.552v-166.242a250.559 250.559 0 0 1 60.394-7.362c10.254 0 20.358.632 30.288 1.831V0Z" fill="#fff" fillOpacity="1" fillRule="nonzero" stroke="none" transform="translate(447.918 273.604)"/></g></svg>
        </FloatingIcon>
        <FloatingIcon className="left-[2%] top-[76%]" delay={1.2} size={30}>
          <svg fill="#4285F4" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Google AdSense</title><path d="M22.056 8.447a3.894 3.894 0 0 0-5.313 1.419l-3.889 6.72a3.874 3.874 0 0 0 1.415 5.293l.01.005a3.894 3.894 0 0 0 5.312-1.42l3.889-6.718a3.875 3.875 0 0 0-1.416-5.294l-.008-.005m-14.7 12.168c-1.08 1.888-3.514 2.583-5.384 1.493-1.87-1.09-2.533-3.455-1.453-5.343s3.494-2.586 5.365-1.496c1.87 1.09 2.554 3.457 1.474 5.344m4.131-19.228a3.935 3.935 0 0 0-3.267 2.189l-3.67 6.279a4.638 4.638 0 0 0-.227.387l-2.746 4.737c1.345-.86 3.09-.993 4.55-.143a4.456 4.456 0 0 1 2.22 4.041l2.77-4.763c.082-.124.157-.252.224-.385l3.67-6.281a3.86 3.86 0 0 0-1.283-5.55 3.958 3.958 0 0 0-2.24-.511z"/></svg>
        </FloatingIcon>
        <FloatingIcon className="left-[11%] top-[38%]" delay={0.9} size={28}>
          <svg fill="#673DE6" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Hostinger</title><path d="M16.415 0v7.16l5.785 3.384V2.949L16.415 0ZM1.8 0v11.237h18.815L14.89 8.09l-7.457-.003V3.024L1.8 0Zm14.615 20.894v-5.019l-7.514-.005c.007.033-5.82-3.197-5.82-3.197l19.119.091V24l-5.785-3.106ZM1.8 13.551v7.343l5.633 2.949v-6.988L1.8 13.551Z"/></svg>
        </FloatingIcon>

        {/* Right side */}
        <FloatingIcon className="right-[4%] top-[14%]" delay={0.4} size={36}>
          <svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 352.28 398.67"><g id="Layer_1-2"><path d="M137.17 156.98v-15.56c-5.34-.73-10.76-1.18-16.29-1.18C54.23 140.24 0 194.47 0 261.13c0 40.9 20.43 77.09 51.61 98.97-20.12-21.6-32.46-50.53-32.46-82.31 0-65.7 52.69-119.28 118.03-120.81Z" fill="#25f4ee"/><path d="M140.02 333c29.74 0 54-23.66 55.1-53.13l.11-263.2h48.08c-1-5.41-1.55-10.97-1.55-16.67h-65.67l-.11 263.2c-1.1 29.47-25.36 53.13-55.1 53.13-9.24 0-17.95-2.31-25.61-6.34C105.3 323.9 121.6 333 140.02 333ZM333.13 106V91.37c-18.34 0-35.43-5.45-49.76-14.8 12.76 14.65 30.09 25.22 49.76 29.43Z" fill="#25f4ee"/><path d="M283.38 76.57c-13.98-16.05-22.47-37-22.47-59.91h-17.59c4.63 25.02 19.48 46.49 40.06 59.91ZM120.88 205.92c-30.44 0-55.21 24.77-55.21 55.21 0 21.2 12.03 39.62 29.6 48.86-6.55-9.08-10.45-20.18-10.45-32.2 0-30.44 24.77-55.21 55.21-55.21 5.68 0 11.13.94 16.29 2.55v-67.05c-5.34-.73-10.76-1.18-16.29-1.18-.96 0-1.9.05-2.85.07v51.49c-5.16-1.61-10.61-2.55-16.29-2.55Z" fill="#fe2c55"/><path d="M333.13 106v51.04c-34.05 0-65.61-10.89-91.37-29.38v133.47c0 66.66-54.23 120.88-120.88 120.88-25.76 0-49.64-8.12-69.28-21.91 22.08 23.71 53.54 38.57 88.42 38.57 66.66 0 120.88-54.23 120.88-120.88V144.33c25.76 18.49 57.32 29.38 91.37 29.38v-65.68c-6.57 0-12.97-.71-19.14-2.03Z" fill="#fe2c55"/><path d="M241.76 261.13V127.66c25.76 18.49 57.32 29.38 91.37 29.38V106c-19.67-4.21-37-14.77-49.76-29.43-20.58-13.42-35.43-34.88-40.06-59.91h-48.08l-.11 263.2c-1.1 29.47-25.36 53.13-55.1 53.13-18.42 0-34.72-9.1-44.75-23.01-17.57-9.25-29.6-27.67-29.6-48.86 0-30.44 24.77-55.21 55.21-55.21 5.68 0 11.13.94 16.29 2.55v-51.49C71.83 158.5 19.14 212.08 19.14 277.78c0 31.78 12.34 60.71 32.46 82.31C71.23 373.87 95.12 382 120.88 382c66.65 0 120.88-54.23 120.88-120.88Z" fill="#fff"/></g></svg>
        </FloatingIcon>
        <FloatingIcon className="right-[9%] top-[42%]" delay={0.6} size={30}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 360 362"><path fill="#25D366" fill-rule="evenodd" d="M307.546 52.566C273.709 18.684 228.706.017 180.756 0 81.951 0 1.538 80.404 1.504 179.235c-.017 31.594 8.242 62.432 23.928 89.609L0 361.736l95.024-24.925c26.179 14.285 55.659 21.805 85.655 21.814h.077c98.788 0 179.21-80.413 179.244-179.244.017-47.898-18.608-92.926-52.454-126.807v-.008Zm-126.79 275.788h-.06c-26.73-.008-52.952-7.194-75.831-20.765l-5.44-3.231-56.391 14.791 15.05-54.981-3.542-5.638c-14.912-23.721-22.793-51.139-22.776-79.286.035-82.14 66.867-148.973 149.051-148.973 39.793.017 77.198 15.53 105.328 43.695 28.131 28.157 43.61 65.596 43.593 105.398-.035 82.149-66.867 148.982-148.982 148.982v.008Zm81.719-111.577c-4.478-2.243-26.497-13.073-30.606-14.568-4.108-1.496-7.09-2.243-10.073 2.243-2.982 4.487-11.568 14.577-14.181 17.559-2.613 2.991-5.226 3.361-9.704 1.117-4.477-2.243-18.908-6.97-36.02-22.226-13.313-11.878-22.304-26.54-24.916-31.027-2.613-4.486-.275-6.91 1.959-9.136 2.011-2.011 4.478-5.234 6.721-7.847 2.244-2.613 2.983-4.486 4.478-7.469 1.496-2.991.748-5.603-.369-7.847-1.118-2.243-10.073-24.289-13.812-33.253-3.636-8.732-7.331-7.546-10.073-7.692-2.613-.13-5.595-.155-8.586-.155-2.991 0-7.839 1.118-11.947 5.604-4.108 4.486-15.677 15.324-15.677 37.361s16.047 43.344 18.29 46.335c2.243 2.991 31.585 48.225 76.51 67.632 10.684 4.615 19.029 7.374 25.535 9.437 10.727 3.412 20.49 2.931 28.208 1.779 8.604-1.289 26.498-10.838 30.228-21.298 3.73-10.46 3.73-19.433 2.613-21.298-1.117-1.865-4.108-2.991-8.586-5.234l.008-.017Z" clip-rule="evenodd"/></svg>
        </FloatingIcon>
        <FloatingIcon className="right-[5%] top-[66%]" delay={1.0} size={34}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 399.42"><g fill="none" fill-rule="evenodd"><g fill-rule="nonzero"><path fill="#4285f4" d="M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"/><path fill="#34a853" d="M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"/><path fill="#fbbc04" d="M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"/></g><path fill="#ea4335" d="M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"/><path fill="#c5221f" fill-rule="nonzero" d="M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"/></g></svg>
        </FloatingIcon>
        <FloatingIcon className="right-[13%] top-[80%]" delay={1.4} size={26}>
          <svg fill="#FF642D" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Semrush</title><path d="M20.698 11.911c0 .444-.226.516-.79.516-.596 0-.706-.1-.77-.554-.118-1.152-.896-2.13-2.201-2.24-.418-.034-.518-.19-.518-.706 0-.48.074-.708.446-.708 2.265.01 3.833 1.832 3.833 3.69v.002zm3.3 0c0-3.456-2.338-7.11-7.74-7.11H5.52c-.218 0-.354.11-.354.31 0 .109.082.209.156.26.388.31.97.654 1.73 1.036.743.372 1.323.616 1.903.852.246.1.336.208.336.344 0 .19-.136.308-.4.308H.372c-.254 0-.372.164-.372.326 0 .136.044.254.162.372.69.726 1.796 1.596 3.4 2.604 1.466.91 2.98 1.74 4.533 2.492.236.11.308.236.308.372-.008.154-.126.28-.4.28H4.1c-.216 0-.344.12-.344.3 0 .1.08.226.19.326.888.808 2.311 1.688 4.207 2.494 2.53 1.08 5.094 1.721 7.98 1.721 5.465 0 7.867-4.087 7.867-7.289l-.002.002zm-7.133 5.104c-2.794 0-5.132-2.276-5.132-5.114 0-2.794 2.33-5.04 5.132-5.04 2.863 0 5.111 2.24 5.111 5.04a5.086 5.086 0 0 1-5.111 5.114z"/></svg>
        </FloatingIcon>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .shiny-toast {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: linear-gradient(135deg, #fff, #f0f9ff);
          animation: toast-float 3s ease-in-out infinite;
        }

        .shiny-toast::before {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          background: conic-gradient(
            from 0deg,
            #38bdf8,
            #7dd3fc,
            #e8590c,
            #fbbf24,
            #38bdf8,
            transparent 60%,
            #38bdf8
          );
          z-index: -1;
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask-composite: exclude;
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          padding: 2.5px;
          animation: border-spin 2.5s linear infinite;
        }

        .shiny-toast::after {
          content: "";
          position: absolute;
          inset: -4px;
          border-radius: 9999px;
          background: conic-gradient(
            from 120deg,
            transparent,
            rgba(56, 189, 248, 0.35) 20%,
            rgba(232, 89, 12, 0.25) 40%,
            transparent 60%
          );
          z-index: -2;
          filter: blur(8px);
          animation: border-spin 3.5s linear infinite reverse;
        }

        .shiny-toast .shimmer-sweep {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: linear-gradient(
            105deg,
            transparent 30%,
            rgba(255, 255, 255, 0.6) 45%,
            rgba(56, 189, 248, 0.15) 50%,
            rgba(255, 255, 255, 0.6) 55%,
            transparent 70%
          );
          background-size: 200% 100%;
          animation: sweep 2.5s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes border-spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes sweep {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        @keyframes toast-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }
      ` }} />
    </section>
  );
}
