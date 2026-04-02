"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Chapter = {
  id: string;
  title: string;
  theme: string;
  status: "planned" | "in-progress" | "complete";
  paintings: { done: number; total: number };
  nfts: { done: number; total: number };
  cds: { done: number; total: number };
  notes: string;
};

type Collector = {
  id: string;
  handle: string;
  type: "buyer" | "engager" | "potential" | "follower";
  tier: "hot" | "warm" | "cold";
  source: string;
  notes: string;
  contacted: boolean;
};

type ContentItem = {
  id: string;
  type: "thread" | "teaser" | "dm" | "auction" | "album";
  content: string;
  status: "draft" | "scheduled" | "posted";
  chapter: string;
  scheduledDate?: string;
};

const DEFAULT_CHAPTER: Chapter = {
  id: "ch1",
  title: "I Just Want to Be a Country Singer",
  theme: "False memory, transfer prints, music grids, wild west guitar + glitch/IDM + AI George Jones",
  status: "in-progress",
  paintings: { done: 8, total: 15 },
  nfts: { done: 0, total: 150 },
  cds: { done: 0, total: 35 },
  notes: "Mixed media: pigment inkjet transfers + crayon + colored pencil on raw canvas",
};

const DEFAULT_COLLECTORS: Collector[] = [
  {
    id: "1",
    handle: "@unknown",
    type: "buyer",
    tier: "hot",
    source: "Summer 2024 drop — 97 pieces sold",
    notes: "Check exchange.art tx history for wallet addresses",
    contacted: false,
  },
];

const DEFAULT_CONTENT: ContentItem[] = [
  { id: "t1", type: "thread", content: "Chapter 1 is almost done. It's called 'I Just Want to Be a Country Singer.' A thread about the work 🧵", status: "draft", chapter: "ch1" },
  { id: "t2", type: "thread", content: "The paintings explore false memory. Transfer prints that look like found photos — except they're not anyone's photos. They just feel like memories.", status: "draft", chapter: "ch1" },
  { id: "t3", type: "thread", content: "The grids come from music scores. The music sounds like country if it was haunted by its own ghost. I trained an AI on these paintings so it could hallucinate versions of my non-memories.", status: "draft", chapter: "ch1" },
  { id: "t4", type: "thread", content: "Releasing 150+ unique variations as a blind mint. Nobody knows which one they'll get. None of them are real. All of them feel real.", status: "draft", chapter: "ch1" },
  { id: "t5", type: "teaser", content: "What if your painting could generate infinite versions of itself?", status: "draft", chapter: "ch1" },
  { id: "t6", type: "teaser", content: "[VIDEO: AI generating variations from a painting]", status: "draft", chapter: "ch1" },
  { id: "t7", type: "dm", content: "Hey [name], I've been seeing you engage with the work. I'm dropping a blind mint soon — 150+ AI variations. You'd be on the early list if you're interested.", status: "draft", chapter: "ch1" },
];

function percent(done: number, total: number) {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

export default function Dashboard() {
  const [chapter, setChapter] = useState<Chapter>(DEFAULT_CHAPTER);
  const [collectors, setCollectors] = useState<Collector[]>(DEFAULT_COLLECTORS);
  const [content, setContent] = useState<ContentItem[]>(DEFAULT_CONTENT);
  const [editing, setEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "collectors" | "content">("overview");

  useEffect(() => {
    const saved = localStorage.getItem("alexander_studio_data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.chapter) setChapter(parsed.chapter);
        if (parsed.collectors) setCollectors(parsed.collectors);
        if (parsed.content) setContent(parsed.content);
      } catch {}
    }
  }, []);

  const save = (data: { chapter?: Chapter; collectors?: Collector[]; content?: ContentItem[] }) => {
    const current = {
      chapter: data.chapter ?? chapter,
      collectors: data.collectors ?? collectors,
      content: data.content ?? content,
    };
    localStorage.setItem("alexander_studio_data", JSON.stringify(current));
  };

  const updateChapter = (field: string, value: number) => {
    const updated = { ...chapter };
    if (field in updated) {
      (updated as any)[field] = value;
    } else {
      const [parent, child] = field.split(".");
      ((updated as any)[parent] as any)[child] = value;
    }
    setChapter(updated);
    save({ chapter: updated });
  };

  const startEdit = (id: string, current: string) => {
    setEditing(id);
    setEditValue(current);
  };

  const saveEdit = (id: string) => {
    const updated = content.map((c) => (c.id === id ? { ...c, content: editValue } : c));
    setContent(updated);
    setEditing(null);
    save({ content: updated });
  };

  const toggleContacted = (id: string) => {
    const updated = collectors.map((c) => (c.id === id ? { ...c, contacted: !c.contacted } : c));
    setCollectors(updated);
    save({ collectors: updated });
  };

  const markPosted = (id: string) => {
    const updated = content.map((c) => (c.id === id ? { ...c, status: "posted" as const } : c));
    setContent(updated);
    save({ content: updated });
  };

  const addCollector = () => {
    const newC: Collector = {
      id: Date.now().toString(),
      handle: "@new_collector",
      type: "potential",
      tier: "cold",
      source: "",
      notes: "",
      contacted: false,
    };
    const updated = [...collectors, newC];
    setCollectors(updated);
    save({ collectors: updated });
  };

  const removeCollector = (id: string) => {
    const updated = collectors.filter((c) => c.id !== id);
    setCollectors(updated);
    save({ collectors: updated });
  };

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1a1a1a]">
      {/* Header */}
      <header className="bg-white border-b border-[#e5e5e5] px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Alexander Studio</h1>
            <p className="text-xs text-[#888]">Artist Command Center</p>
          </div>
          <div className="flex gap-1 bg-[#f5f5f5] rounded-lg p-1">
            {(["overview", "collectors", "content"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm rounded-md transition-colors capitalize ${
                  activeTab === tab ? "bg-white shadow-sm font-medium" : "text-[#888] hover:text-[#1a1a1a]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {activeTab === "overview" && (
          <>
            {/* Chapter Status */}
            <section className="mb-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-medium text-[#888] uppercase tracking-wider">Chapter 1</span>
                  <h2 className="text-2xl font-semibold mt-1">{chapter.title}</h2>
                  <p className="text-sm text-[#666] mt-1 max-w-xl">{chapter.theme}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    chapter.status === "complete"
                      ? "bg-[#d1fae5] text-[#065f46]"
                      : chapter.status === "in-progress"
                      ? "bg-[#fef3c7] text-[#92400e]"
                      : "bg-[#f3f4f6] text-[#374151]"
                  }`}
                >
                  {chapter.status.replace("-", " ")}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ProgressCard
                  label="Paintings"
                  done={chapter.paintings.done}
                  total={chapter.paintings.total}
                  note={chapter.notes}
                  onDoneChange={(v) => updateChapter("paintings.done", v)}
                  onTotalChange={(v) => updateChapter("paintings.total", v)}
                />
                <ProgressCard
                  label="Blind Mint NFTs"
                  done={chapter.nfts.done}
                  total={chapter.nfts.total}
                  note="Flux AI variations — 100-200 planned"
                  onDoneChange={(v) => updateChapter("nfts.done", v)}
                  onTotalChange={(v) => updateChapter("nfts.total", v)}
                />
                <ProgressCard
                  label="CD Releases"
                  done={chapter.cds.done}
                  total={chapter.cds.total}
                  note="Small framed collage cases"
                  onDoneChange={(v) => updateChapter("cds.done", v)}
                  onTotalChange={(v) => updateChapter("cds.total", v)}
                />
              </div>
            </section>

            {/* Pre-Drop Checklist */}
            <section className="mb-8">
              <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">Pre-Drop Checklist</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <CheckItem text="Finish remaining paintings" done={chapter.paintings.done >= chapter.paintings.total} />
                <CheckItem text="Train Flux AI model on paintings" done={false} />
                <CheckItem text="Generate 150+ AI variations" done={false} />
                <CheckItem text="Finalize music / album" done={false} />
                <CheckItem text="Create CD collage case artwork" done={false} />
                <CheckItem text="Write announcement thread" done={false} />
                <CheckItem text="Post 5 teaser posts to X" done={false} />
                <CheckItem text="Build collector waitlist" done={false} />
                <CheckItem text="Set up mint page on exchange.art" done={false} />
                <CheckItem text="Announce blind mint date" done={false} />
              </div>
            </section>

            {/* Quick Links */}
            <section>
              <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">Quick Links</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <a href="https://x.com" target="_blank" className="bg-white border border-[#e5e5e5] rounded-lg p-4 hover:border-[#1a1a1a] transition-colors flex items-center gap-2 text-sm font-medium">
                  𝕏 Twitter
                </a>
                <a href="https://exchange.art" target="_blank" className="bg-white border border-[#e5e5e5] rounded-lg p-4 hover:border-[#1a1a1a] transition-colors flex items-center gap-2 text-sm font-medium">
                  exchange.art
                </a>
                <a href="https://two.neort.io" target="_blank" className="bg-white border border-[#e5e5e5] rounded-lg p-4 hover:border-[#1a1a1a] transition-colors flex items-center gap-2 text-sm font-medium">
                  NEORT
                </a>
                <a href="https://github.com/smurphysmurphy/alexander-studio" target="_blank" className="bg-white border border-[#e5e5e5] rounded-lg p-4 hover:border-[##1a1a1a] transition-colors flex items-center gap-2 text-sm font-medium">
                  GitHub
                </a>
              </div>
            </section>
          </>
        )}

        {activeTab === "collectors" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">Collector Tracker</h2>
                <p className="text-sm text-[#666] mt-1">{collectors.length} collectors tracked</p>
              </div>
              <button
                onClick={addCollector}
                className="px-4 py-2 bg-[#1a1a1a] text-white text-sm font-medium rounded-lg hover:bg-[#333] transition-colors"
              >
                + Add Collector
              </button>
            </div>

            <div className="space-y-3">
              {collectors.map((c) => (
                <div key={c.id} className="bg-white border border-[#e5e5e5] rounded-xl p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">{c.handle}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          c.tier === "hot" ? "bg-[#fef3c7] text-[#92400e]" :
                          c.tier === "warm" ? "bg-[#e0f2fe] text-[#0369a1]" :
                          "bg-[#f3f4f6] text-[#6b7280]"
                        }`}>{c.tier}</span>
                        <span className="text-xs text-[#888] capitalize">{c.type}</span>
                        {c.contacted && <span className="text-xs text-[#888]">· contacted</span>}
                      </div>
                      <p className="text-sm text-[#666] mb-2">{c.source}</p>
                      <p className="text-sm text-[#888]">{c.notes}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button onClick={() => toggleContacted(c.id)} className={`text-xs px-3 py-1 rounded-md border transition-colors ${c.contacted ? "bg-[#d1fae5] border-[#065f46] text-[#065f46]" : "border-[#e5e5e5] text-[#888] hover:border-[#1a1a1a]"}`}>
                        {c.contacted ? "✓ Contacted" : "Mark Contacted"}
                      </button>
                      <button onClick={() => removeCollector(c.id)} className="text-xs px-3 py-1 rounded-md border border-[#e5e5e5] text-[#888] hover:border-red-500 hover:text-red-500 transition-colors">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "content" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">Content Calendar</h2>
                <p className="text-sm text-[#666] mt-1">Draft tweets, threads & DM templates</p>
              </div>
              <span className="text-xs text-[#888]">{content.filter((c) => c.status === "posted").length}/{content.length} posted</span>
            </div>

            <div className="space-y-3">
              {content.map((item) => (
                <div key={item.id} className="bg-white border border-[#e5e5e5] rounded-xl p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        item.type === "thread" ? "bg-[#ede9fe] text-[#5b21b6]" :
                        item.type === "teaser" ? "bg-[#fef3c7] text-[#92400e]" :
                        item.type === "dm" ? "bg-[#dbeafe] text-[#1e40af]" :
                        "bg-[#f3f4f6] text-[#374151]"
                      }`}>{item.type}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        item.status === "posted" ? "bg-[#d1fae5] text-[#065f46]" :
                        item.status === "scheduled" ? "bg-[#fef3c7] text-[#92400e]" :
                        "bg-[#f3f4f6] text-[#6b7280]"
                      }`}>{item.status}</span>
                    </div>
                    <div className="flex gap-2">
                      {item.status !== "posted" && (
                        <button onClick={() => markPosted(item.id)} className="text-xs px-3 py-1 rounded-md border border-[#e5e5e5] text-[#888] hover:border-[#1a1a1a] transition-colors">
                          Mark Posted
                        </button>
                      )}
                    </div>
                  </div>

                  {editing === item.id ? (
                    <div>
                      <textarea
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-full p-3 border border-[#e5e5e5] rounded-lg text-sm leading-relaxed resize-none focus:outline-none focus:border-[#1a1a1a]"
                        rows={3}
                        autoFocus
                      />
                      <div className="flex gap-2 mt-2">
                        <button onClick={() => saveEdit(item.id)} className="px-3 py-1 bg-[#1a1a1a] text-white text-xs font-medium rounded-md">Save</button>
                        <button onClick={() => setEditing(null)} className="px-3 py-1 border border-[#e5e5e5] text-xs rounded-md">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed text-[#333] cursor-pointer hover:text-[#1a1a1a]" onClick={() => startEdit(item.id, item.content)}>
                      {item.content}
                    </p>
                  )}
                  <p className="text-xs text-[#bbb] mt-2">Click to edit</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[#e5e5e5] mt-12 py-6 text-center">
        <p className="text-xs text-[#bbb]">Alexander Studio · Changes save automatically to your browser</p>
      </footer>
    </div>
  );
}

function ProgressCard({
  label,
  done,
  total,
  note,
  onDoneChange,
  onTotalChange,
}: {
  label: string;
  done: number;
  total: number;
  note: string;
  onDoneChange: (v: number) => void;
  onTotalChange: (v: number) => void;
}) {
  const pct = percent(done, total);
  return (
    <div className="bg-white border border-[#e5e5e5] rounded-xl p-5">
      <div className="flex justify-between items-start mb-3">
        <span className="font-medium text-sm">{label}</span>
        <div className="flex items-center gap-1">
          <input
            type="number"
            value={done}
            onChange={(e) => onDoneChange(Math.max(0, Math.min(total, parseInt(e.target.value) || 0)))}
            className="w-12 text-right text-sm font-medium bg-transparent border-none focus:outline-none text-[#1a1a1a]"
          />
          <span className="text-[#888] text-sm">/</span>
          <input
            type="number"
            value={total}
            onChange={(e) => onTotalChange(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-12 text-sm bg-transparent border-none focus:outline-none text-[#888]"
          />
        </div>
      </div>
      <div className="w-full bg-[#f0f0f0] rounded-full h-2 mb-3">
        <div
          className="h-2 rounded-full transition-all bg-[#1a1a1a]"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-[#888] leading-relaxed">{note}</p>
    </div>
  );
}

function CheckItem({ text, done }: { text: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <div className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center ${done ? "bg-[#1a1a1a] border-[#1a1a1a]" : "border-[#ccc]"}`}>
        {done && <span className="text-white text-xs">✓</span>}
      </div>
      <span className={`text-sm ${done ? "text-[#aaa] line-through" : "text-[#333]"}`}>{text}</span>
    </div>
  );
}
