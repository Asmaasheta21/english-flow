export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="section-container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-coral-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="font-semibold text-gray-700">English Flow</span>
          </div>
          <p className="text-sm text-gray-500">Express yourself. One situation at a time.</p>
          <p className="text-sm text-gray-400">Built with ❤️ for confident speakers</p>
        </div>
      </div>
    </footer>
  );
}
