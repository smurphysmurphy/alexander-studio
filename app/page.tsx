import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Chapter 1 Status */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Chapter 1: I Just Want to Be a Country Singer</h2>
          <span className="px-3 py-1 bg-[#1a1a1a] border border-[#333] rounded-full text-xs text-[#888]">
            In Progress
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StatusCard
            label="Paintings"
            done={8}
            total={15}
            note="Mixed media, transfer prints + crayon grids"
          />
          <StatusCard
            label="Blind Mint NFTs"
            done={0}
            total={150}
            note="100-200 variations via Flux AI"
          />
          <StatusCard
            label="CD Releases"
            done={0}
            total={35}
            note="Small framed collage cases"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatusCard
            label="AI Model Trained"
            done={0}
            total={1}
            note="Flux model on paintings"
          />
          <StatusCard
            label="Music Complete"
            done={0}
            total={1}
            note="Wild west guitar + glitch/IDM + AI George Jones"
          />
          <StatusCard
            label="NEORT Exhibition"
            done={0}
            total={1}
            note="Confirmed, date TBD"
          />
        </div>
      </section>

      {/* Quick Links */}
      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <QuickLink href="/content" label="Content Calendar" emoji="📝" />
          <QuickLink href="/collectors" label="Collector Tracker" emoji="👥" />
          <QuickLink href="https://x.com" label="X / Twitter" emoji="𝕏" external />
          <QuickLink href="https://exchange.art" label="exchange.art" emoji="🎨" external />
        </div>
      </section>

      {/* Pre-Drop Checklist */}
      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4">Pre-Drop Checklist</h2>
        <div className="space-y-2">
          <CheckItem done text="Finish remaining paintings" />
          <CheckItem done text="Train Flux AI model on paintings" />
          <CheckItem text="Generate 100-200 AI variations" />
          <CheckItem text="Finalize and export music/album" />
          <CheckItem text="Create CD collage case artwork" />
          <CheckItem text="Write Chapter 1 announcement thread" />
          <CheckItem text="Post 5 teaser posts to X" />
          <CheckItem text="Build collector waitlist (DM top engagers)" />
          <CheckItem text="Set up mint page on exchange.art" />
          <CheckItem text="Announce blind mint date" />
        </div>
      </section>

      {/* During Drop */}
      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4">During Drop</h2>
        <div className="space-y-2">
          <CheckItem text="Live-post mint counter" />
          <CheckItem text="Feature standout variations" />
          <CheckItem text="Celebrate collectors by handle" />
          <CheckItem text="Announce auction for originals" />
          <CheckItem text="Secondary market monitoring" />
        </div>
      </section>

      {/* Post-Drop */}
      <section className="mb-12">
        <h2 className="text-lg font-semibold mb-4">Post-Drop</h2>
        <div className="space-y-2">
          <CheckItem text="Ship CDs to buyers" />
          <CheckItem text="Follow up with all collectors" />
          <CheckItem text="Document results for Chapter 2 pitch" />
          <CheckItem text="Begin Chapter 2 paintings" />
          <CheckItem text="Submit work to NEORT for next exhibition" />
        </div>
      </section>
    </main>
  );
}

function StatusCard({
  label,
  done,
  total,
  note,
}: {
  label: string;
  done: number;
  total: number;
  note: string;
}) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-[#888]">
          {done}/{total}
        </span>
      </div>
      <div className="w-full bg-[#2a2a2a] rounded-full h-1 mb-2">
        <div
          className="bg-[#e5e5e5] h-1 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-[#666]">{note}</p>
    </div>
  );
}

function QuickLink({
  href,
  label,
  emoji,
  external,
}: {
  href: string;
  label: string;
  emoji: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4 hover:border-[#444] transition-colors flex items-center gap-2"
    >
      <span>{emoji}</span>
      <span className="text-sm">{label}</span>
    </Link>
  );
}

function CheckItem({ done, text }: { done?: boolean; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${
          done ? "bg-[#e5e5e5] border-[#e5e5e5]" : "border-[#333]"
        }`}
      >
        {done && <span className="text-[#0f0f0f] text-xs">✓</span>}
      </div>
      <span className={done ? "text-[#666] line-through" : "text-sm"}>{text}</span>
    </div>
  );
}
