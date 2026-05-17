import SectionReveal from './SectionReveal'

export default function Statement() {
  return (
    <section className="relative z-10 py-32 px-6">
      <SectionReveal className="max-w-4xl mx-auto text-center">
        <p
          className="text-[0.6rem] tracking-[0.5em] uppercase mb-8 block"
          style={{ color: '#00BCE3', opacity: 0.8 }}
        >
          Our Philosophy
        </p>

        <p
          className="font-light leading-[1.45] text-white/80"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.6rem)',
            fontFamily: "'Playfair Display', serif",
            letterSpacing: '-0.01em',
          }}
        >
          We believe that every{' '}
          <em
            style={{
              fontStyle: 'normal',
              background: 'linear-gradient(135deg, #FF7723, #EFBF04)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            story
          </em>{' '}
          deserves to be told with{' '}
          <strong className="font-semibold text-white">intention</strong>,
          every brand deserves to exist with{' '}
          <strong className="font-semibold text-white">beauty</strong>,
          and every experience deserves to leave a{' '}
          <em
            style={{
              fontStyle: 'normal',
              background: 'linear-gradient(135deg, #00BCE3, #40E0D0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            lasting impression
          </em>{' '}
          on the soul.
        </p>
      </SectionReveal>
    </section>
  )
}
