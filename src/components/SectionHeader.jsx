export default function SectionHeader({ number, title }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <div className="text-8xl font-black text-react-blue/30 mb-4">{number}</div>
      <h1 className="text-6xl font-black text-react-blue mb-4">{title}</h1>
    </div>
  )
}
