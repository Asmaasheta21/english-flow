"use client";

import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  startTime?: number; // seconds
}

export default function YouTubeEmbed({ videoId, title, startTime = 0 }: YouTubeEmbedProps) {
  const [showVideo, setShowVideo] = useState(false);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?start=${startTime}&autoplay=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}&t=${startTime}s`;

  if (!showVideo) {
    return (
      <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video cursor-pointer group"
        onClick={() => setShowVideo(true)}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 text-white ml-1" fill="white" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-white font-medium text-sm">{title}</p>
          <p className="text-gray-300 text-xs">Click to watch the scene</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-xl overflow-hidden aspect-video">
      <iframe
        src={embedUrl}
        title={title}
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      <a href={watchUrl} target="_blank" rel="noopener noreferrer"
        className="absolute top-2 right-2 p-2 bg-black/50 rounded-lg text-white hover:bg-black/70 transition-colors">
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}
