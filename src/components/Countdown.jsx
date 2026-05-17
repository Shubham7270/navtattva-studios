// import { motion } from 'framer-motion'
// import SectionReveal from './SectionReveal'
// import { useCountdown } from '../hooks/useCountdown'
// import { LAUNCH_DATE } from '../data/brand'

// function CountUnit({ value, label, index }) {
//   const display = String(value).padStart(2, '0')

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
//       className="flex flex-col items-center min-w-[90px]"
//     >
//       <span
//         className="font-bold leading-none block tabular-nums"
//         style={{
//           fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
//           background: 'linear-gradient(135deg, #ffffff, rgba(255,255,255,0.55))',
//           WebkitBackgroundClip: 'text',
//           WebkitTextFillColor: 'transparent',
//           backgroundClip: 'text',
//         }}
//       >
//         {display}
//       </span>
//       <span className="text-[0.55rem] tracking-[0.3em] uppercase text-white/30 mt-2 block">
//         {label}
//       </span>
//     </motion.div>
//   )
// }

// const UNITS = [
//   { key: 'days',    label: 'Days' },
//   { key: 'hours',   label: 'Hours' },
//   { key: 'minutes', label: 'Minutes' },
//   { key: 'seconds', label: 'Seconds' },
// ]

// export default function Countdown() {
//   const timeLeft = useCountdown(LAUNCH_DATE)
//   const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

//   return (
//     <section className="relative z-10 py-32 px-6 text-center overflow-hidden">
//       {/* Background glow */}
//       <div
//         className="absolute inset-0 pointer-events-none"
//         style={{
//           background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(19,80,41,0.18), transparent)',
//         }}
//       />

//       <SectionReveal>
//         <p
//           className="text-[0.6rem] tracking-[0.5em] uppercase mb-6 block"
//           style={{ color: '#EFBF04', opacity: 0.85 }}
//         >
//           The Launch
//         </p>

//         <h2
//           className="font-bold tracking-tight mb-16"
//           style={{ fontSize: 'clamp(2.5rem,6vw,5rem)' }}
//         >
//           Launching Soon
//         </h2>

//         {/* Countdown grid */}
//         <div className="flex items-center justify-center gap-3 flex-wrap mb-16">
//           {UNITS.map((u, i) => (
//             <div key={u.key} className="flex items-center gap-3">
//               <CountUnit value={timeLeft[u.key]} label={u.label} index={i} />
//               {i < UNITS.length - 1 && (
//                 <span
//                   className="text-3xl font-light mt-[-1rem]"
//                   style={{ color: 'rgba(255,119,35,0.35)' }}
//                 >
//                   :
//                 </span>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* CTA */}
//         <motion.button
//           whileHover={{ borderColor: '#FF7723', color: '#FF7723' }}
//           transition={{ duration: 0.25 }}
//           onClick={scrollToContact}
//           data-cursor-hover
//           className="inline-block px-10 py-3.5 text-[0.75rem] tracking-[0.18em] uppercase rounded font-light transition-all duration-300"
//           style={{
//             border: '1px solid rgba(255,255,255,0.14)',
//             color: 'rgba(255,255,255,0.5)',
//             background: 'transparent',
//             cursor: 'none',
//           }}
//         >
//           Notify Me On Launch
//         </motion.button>
//       </SectionReveal>
//     </section>
//   )
// }

import { motion, AnimatePresence } from "framer-motion";
import SectionReveal from "./SectionReveal";
import { useCountdown } from "../hooks/useCountdown";
import { LAUNCH_DATE } from "../data/brand";

function FlipNumber({ value }) {
  const display = String(value).padStart(2, "0");
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={display}
        initial={{ y: -28, opacity: 0, filter: "blur(4px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        exit={{ y: 28, opacity: 0, filter: "blur(4px)" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="font-bold leading-none tabular-nums"
        style={{
          fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
          background:
            "linear-gradient(135deg, #ffffff, rgba(255,255,255,0.55))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {display}
      </motion.span>
    </AnimatePresence>
  );
}

function CountUnit({ value, label, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex flex-col items-center"
      style={{ minWidth: "90px" }}
    >
      <div
        style={{
          position: "relative",
          height: "clamp(3rem, 6vw, 5.5rem)",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <FlipNumber value={value} />
      </div>
      <span
        className="text-[0.55rem] tracking-[0.3em] uppercase mt-2 block"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        {label}
      </span>
    </motion.div>
  );
}

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export default function Countdown() {
  const timeLeft = useCountdown(LAUNCH_DATE);
  const scrollToContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

  const launchLabel = LAUNCH_DATE.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  return (
    <section className="relative z-10 py-32 px-6 text-center overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(19,80,41,0.18), transparent)",
        }}
      />

      <SectionReveal>
        <p
          className="text-[0.6rem] tracking-[0.5em] uppercase mb-4 block"
          style={{ color: "#EFBF04", opacity: 0.85 }}
        >
          The Launch
        </p>

        <h2
          className="font-bold tracking-tight mb-3"
          style={{ fontSize: "clamp(2.5rem,6vw,5rem)" }}
        >
          Launching Soon
        </h2>

        <p
          className="mb-14 uppercase"
          style={{
            fontSize: "0.65rem",
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "0.25em",
          }}
        >
          {launchLabel}
        </p>

        <div className="flex items-center justify-center gap-2 flex-wrap mb-16">
          {UNITS.map((u, i) => (
            <div key={u.key} className="flex items-center gap-2">
              <CountUnit value={timeLeft[u.key]} label={u.label} index={i} />
              {i < UNITS.length - 1 && (
                <span
                  className="text-3xl font-light self-start mt-2"
                  style={{ color: "rgba(255,119,35,0.35)" }}
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>

        <motion.button
          whileHover={{ borderColor: "#FF7723", color: "#FF7723" }}
          transition={{ duration: 0.25 }}
          onClick={scrollToContact}
          data-cursor-hover
          className="inline-block px-10 py-3.5 text-[0.75rem] tracking-[0.18em] uppercase rounded font-light transition-all duration-300"
          style={{
            border: "1px solid rgba(255,255,255,0.14)",
            color: "rgba(255,255,255,0.5)",
            background: "transparent",
            cursor: "none",
          }}
        >
          Notify Me On Launch
        </motion.button>
      </SectionReveal>
    </section>
  );
}
