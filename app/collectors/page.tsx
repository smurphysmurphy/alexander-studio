export default function CollectorsPage() {
  return (
    <main>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold">Collector Tracker</h2>
          <p className="text-[#666] text-sm mt-1">
            People who engage with your work — past buyers, potential future collectors
          </p>
        </div>
        <span className="px-3 py-1 bg-[#1a1a1a] border border-[#333] rounded-full text-xs text-[#888]">
            0 tracked
        </span>
      </div>

      {/* Previous Collection Buyers */}
      <section className="mb-10">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          From Previous Collection (Summer 2024)
        </h3>
        <p className="text-sm text-[#666] mb-4">
          97 pieces sold. Many were other artists. Add wallet addresses / handles you remember.
        </p>
        <CollectorRow
          handle="@unknown_collector"
          status="buyer"
          notes="Bought during summer 2024 drop. Check transaction history on exchange.art for wallet addresses."
          tier="unknown"
        />
      </section>

      {/* Top Engagers on X */}
      <section className="mb-10">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          Top X Engagers (Your Top Followers)
        </h3>
        <p className="text-sm text-[#666] mb-4">
          People who consistently like/retweet your painting posts. These are warm leads.
        </p>
        <CollectorRow
          handle="@[handle]"
          status="engager"
          notes="Check your top liked posts — these are your 5-10 most consistent engagers."
          tier="warm"
        />
      </section>

      {/* NEORT Network */}
      <section className="mb-10">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          NEORT Collectors / Network
        </h3>
        <CollectorRow
          handle="@[handle]"
          status="potential"
          notes="Connected through NEORT exhibition. Follow up after work is shown."
          tier="warm"
        />
      </section>

      {/* Add New */}
      <section>
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          Add New Collector
        </h3>
        <div className="bg-[#1a1a1a] border border-dashed border-[#333] rounded-lg p-6 text-center">
          <p className="text-sm text-[#666]">
            Add collector handles, wallet addresses, and notes here.
          </p>
          <p className="text-xs text-[#444] mt-2">
            Future: connect to a simple database or CSV for persistent tracking.
          </p>
        </div>
      </section>

      {/* Tier Legend */}
      <div className="mt-8 p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg">
        <h4 className="text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
          Tier Guide
        </h4>
        <div className="flex gap-6 text-xs">
          <span className="text-[#e5e5e5]">🔥 Hot — Minted or bought before</span>
          <span className="text-[#aaa]">🔥 Warm — Engaged, interested</span>
          <span className="text-[#666]">❄️ Cold — Followed, not engaged yet</span>
        </div>
      </div>
    </main>
  );
}

function CollectorRow({
  handle,
  status,
  notes,
  tier,
}: {
  handle: string;
  status: string;
  notes: string;
  tier: "hot" | "warm" | "cold" | "unknown";
}) {
  const tierColors = {
    hot: "text-[#e5e5e5]",
    warm: "text-[#aaa]",
    cold: "text-[#666]",
    unknown: "text-[#888]",
  };

  const statusLabels: Record<string, string> = {
    buyer: "Buyer",
    engager: "Engager",
    potential: "Potential",
    follower: "Follower",
  };

  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4 mb-3">
      <div className="flex items-start justify-between">
        <div>
          <span className={`text-sm font-medium ${tierColors[tier]}`}>{handle}</span>
          <span className="ml-2 text-xs text-[#666]">· {statusLabels[status] || status}</span>
        </div>
        <span className={`text-xs ${tierColors[tier]}`}>{tier}</span>
      </div>
      <p className="text-xs text-[#666] mt-2">{notes}</p>
    </div>
  );
}
