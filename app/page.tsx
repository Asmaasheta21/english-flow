import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <section className="max-w-5xl mx-auto py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            English Flow
          </h1>
          <p className="text-lg text-gray-600">
            Practice English with situations, vocabulary, games, speaking, and daily challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/situations" className="bg-white rounded-2xl p-6 shadow border">
            <h2 className="text-xl font-bold mb-2">Situations</h2>
            <p className="text-gray-600">Practice real-life English conversations.</p>
          </Link>

          <Link href="/vocabulary" className="bg-white rounded-2xl p-6 shadow border">
            <h2 className="text-xl font-bold mb-2">Vocabulary</h2>
            <p className="text-gray-600">Learn words, idioms, and expressions.</p>
          </Link>

          <Link href="/games" className="bg-white rounded-2xl p-6 shadow border">
            <h2 className="text-xl font-bold mb-2">Games</h2>
            <p className="text-gray-600">Play quick English learning games.</p>
          </Link>

          <Link href="/challenges" className="bg-white rounded-2xl p-6 shadow border">
            <h2 className="text-xl font-bold mb-2">Daily Challenges</h2>
            <p className="text-gray-600">Build your streak and practice daily.</p>
          </Link>

          <Link href="/speak" className="bg-white rounded-2xl p-6 shadow border">
            <h2 className="text-xl font-bold mb-2">Speak</h2>
            <p className="text-gray-600">Practice your speaking and pronunciation.</p>
          </Link>

          <Link href="/progress" className="bg-white rounded-2xl p-6 shadow border">
            <h2 className="text-xl font-bold mb-2">Progress</h2>
            <p className="text-gray-600">Track your XP and achievements.</p>
          </Link>
        </div>
      </section>
    </main>
  );
}
