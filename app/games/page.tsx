import { Suspense } from "react";
import GamesClient from "./GamesClient";

export default function GamesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><p className="text-gray-500">Loading games...</p></div>}>
      <GamesClient />
    </Suspense>
  );
}
