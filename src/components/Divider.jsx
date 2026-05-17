export default function Divider() {
  return (
    <div
      className="relative z-10 mx-8 md:mx-12"
      style={{
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.07), transparent)',
      }}
    />
  )
}
