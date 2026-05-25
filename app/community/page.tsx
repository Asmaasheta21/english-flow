"use client";

import { useState } from "react";
import { Users, Plus, ThumbsUp, MessageCircle, Share2, Filter, Search, Sparkles } from "lucide-react";

interface CommunityPost {
  id: number;
  author: string;
  avatar: string;
  category: string;
  title: string;
  content: string;
  likes: number;
  comments: number;
  tags: string[];
  date: string;
}

const samplePosts: CommunityPost[] = [
  {
    id: 1, author: "Asmaa", avatar: "👩‍💻", category: "Situation",
    title: "How I handled a difficult client call",
    content: "Yesterday I had to tell a client we missed a deadline. I used 'I want to be transparent' and offered a discount. They actually appreciated the honesty!",
    likes: 24, comments: 8, tags: ["work", "transparency", "client"], date: "2 hours ago"
  },
  {
    id: 2, author: "Omar", avatar: "👨‍🎓", category: "Word Web",
    title: "New collocations for 'get' I discovered",
    content: "I found these in a podcast: 'get the gist', 'get a grip', 'get real'. All super useful for casual conversations!",
    likes: 18, comments: 5, tags: ["get", "podcast", "collocations"], date: "5 hours ago"
  },
  {
    id: 3, author: "Laila", avatar: "👩‍🏫", category: "Movie",
    title: "Friends scene that helped me greet confidently",
    content: "The 'How you doin'?' scene taught me that confidence is 90% delivery. I practiced it in the mirror and now I use it as a joke with friends.",
    likes: 32, comments: 12, tags: ["friends", "greeting", "confidence"], date: "1 day ago"
  },
  {
    id: 4, author: "Karim", avatar: "👨‍💼", category: "Challenge",
    title: "Day 7: The apology challenge changed how I email",
    content: "Instead of 'Sorry for the delay' I now write 'Thank you for your patience.' The difference in how people respond is incredible.",
    likes: 45, comments: 15, tags: ["challenge", "email", "apology"], date: "2 days ago"
  },
  {
    id: 5, author: "Nour", avatar: "👩‍🎨", category: "Tip",
    title: "My trick for thinking in English",
    content: "I narrate my morning routine in English. 'I'm making coffee. The water is boiling. I need to grind the beans.' Sounds silly but it works!",
    likes: 56, comments: 20, tags: ["thinking", "routine", "tips"], date: "3 days ago"
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState(samplePosts);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", content: "", category: "Tip", tags: "" });

  const filtered = filter === "all" ? posts : posts.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  const handleSubmit = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;
    const post: CommunityPost = {
      id: posts.length + 1,
      author: "You",
      avatar: "🌟",
      category: newPost.category,
      title: newPost.title,
      content: newPost.content,
      likes: 0,
      comments: 0,
      tags: newPost.tags.split(",").map(t => t.trim()).filter(Boolean),
      date: "Just now"
    };
    setPosts([post, ...posts]);
    setNewPost({ title: "", content: "", category: "Tip", tags: "" });
    setShowForm(false);
  };

  const likePost = (id: number) => {
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-teal-100 dark:bg-teal-900/30 rounded-xl flex items-center justify-center">
                <Users className="w-7 h-7 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Community</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Share your wins, discoveries, and tips</p>
              </div>
            </div>
            <button onClick={() => setShowForm(!showForm)} className="btn-teal flex items-center gap-2">
              <Plus className="w-5 h-5" /> {showForm ? "Cancel" : "Share Something"}
            </button>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="max-w-3xl mx-auto">
          {/* New Post Form */}
          {showForm && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 mb-6 animate-in fade-in slide-in-from-top-2">
              <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-500" /> Share with the community
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                  <select value={newPost.category} onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="mt-1 w-full p-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-800 dark:text-gray-100">
                    <option>Tip</option>
                    <option>Situation</option>
                    <option>Word Web</option>
                    <option>Movie</option>
                    <option>Challenge</option>
                    <option>Question</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                  <input value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    placeholder="What did you learn?"
                    className="mt-1 w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-800 dark:text-gray-100" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Story</label>
                  <textarea value={newPost.content} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    placeholder="Share what happened, what you learned, or what you're struggling with..."
                    className="mt-1 w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-800 dark:text-gray-100 min-h-[100px]" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tags (comma separated)</label>
                  <input value={newPost.tags} onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                    placeholder="work, confidence, email"
                    className="mt-1 w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-800 dark:text-gray-100" />
                </div>
                <button onClick={handleSubmit} className="btn-teal w-full">Post to Community</button>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <Filter className="w-4 h-4 text-gray-400" />
            {["all", "tip", "situation", "challenge", "movie", "word web"].map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === f ? "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {filtered.map((post) => (
              <div key={post.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-3xl">{post.avatar}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900 dark:text-gray-100">{post.author}</span>
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">{post.category}</span>
                      <span className="text-xs text-gray-400">{post.date}</span>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 mt-1">{post.title}</h3>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4">{post.content}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1 rounded-full">#{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={() => likePost(post.id)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-coral-600 transition-colors">
                    <ThumbsUp className="w-4 h-4" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-teal-600 transition-colors">
                    <MessageCircle className="w-4 h-4" /> {post.comments}
                  </button>
                  <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-purple-600 transition-colors">
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No posts in this category yet. Be the first!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
