export default function ThankYouSlide() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-8xl font-black bg-gradient-to-r from-react-blue via-purple-500 to-green-400 bg-clip-text text-transparent mb-8">
        Merci ! 🎉
      </h1>
      <h2 className="text-4xl font-bold text-slate-300 mb-12">
        React : Déclaratif • Composable • Performant
      </h2>
      <div className="p-8 bg-green-500/10 border-2 border-green-500 rounded-2xl max-w-3xl">
        <p className="text-2xl text-slate-200 mb-6">
          Vous êtes maintenant prêts à construire avec React !
        </p>
      </div>
      <p className="text-xl text-green-400 mt-12">
        Mohamed Moukhatri & Khadija Ameksa
      </p>
    </div>
  )
}
