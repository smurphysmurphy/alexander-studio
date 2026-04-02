export default function ContentPage() {
  return (
    <main>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold">Content Calendar</h2>
          <p className="text-[#666] text-sm mt-1">
            Draft tweets and threads for Chapter 1 drop
          </p>
        </div>
        <span className="px-3 py-1 bg-[#1a1a1a] border border-[#333] rounded-full text-xs text-[#888]">
            Drafts
          </span>
      </div>

      {/* Announcement Thread */}
      <section className="mb-12">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          Thread — Chapter 1 Announcement
        </h3>
        <div className="space-y-4">
          <TweetDraft
            text="Chapter 1 is almost done. It's called 'I Just Want to Be a Country Singer.' A thread about the work 🧵"
            note="Hook — establishes something is coming"
          />
          <TweetDraft
            text="The paintings in this series explore false memory. The way you can't tell if a moment actually happened or if your brain invented it. Transfer prints that look like found photos — except they're not anyone's photos. They just feel like memories."
            note="Sets up the conceptual framework"
          />
          <TweetDraft
            text="The grids come from music scores. The music sounds like country music if country music was haunted by its own ghost. I trained an AI on these paintings so it could hallucinate versions of my non-memories."
            note="Introduces the AI layer"
          />
          <TweetDraft
            text="I'm releasing 150+ unique variations as a blind mint. Nobody knows which one they'll get. Some of them look more real than the originals. None of them are real. All of them feel real."
            note="The hook — blind mint concept"
          />
          <TweetDraft
            text="The original paintings will be auctioned separately. And there's an album — physical CDs with collage cases. Wild west guitar + IDM glitch + a drunk AI ghost of country music."
            note="Three tiers — NFT, auction, CD"
          />
          <TweetDraft
            text="Blind mint opens [DATE]. 200 spots. First look: [link]"
            note="CTA — final tweet in thread"
          />
        </div>
      </section>

      {/* Pre-Drop Teasers */}
      <section className="mb-12">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          Pre-Drop Teasers (5 posts)
        </h3>
        <div className="space-y-4">
          <TweetDraft
            text="What if your painting could generate infinite versions of itself?"
            note="Teaser 1 — philosophical hook"
          />
          <TweetDraft
            text="[VIDEO CLIP: AI generating variations from a painting]"
            note="Teaser 2 — visual proof"
          />
          <TweetDraft
            text="Memory: real or constructed? I've been thinking about this for months. The paintings are almost done."
            note="Teaser 3 — personal reflection"
          />
          <TweetDraft
            text="[AUDIO CLIP: 30 sec of the George Jones glitch piece]"
            note="Teaser 4 — audio reveal"
          />
          <TweetDraft
            text="Chapter 1: I Just Want to Be a Country Singer. Coming soon to [platform]."
            note="Teaser 5 — direct announcement"
          />
        </div>
      </section>

      {/* During Drop Posts */}
      <section className="mb-12">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          During Drop
        </h3>
        <div className="space-y-4">
          <TweetDraft
            text="Mint is live. 200 spots. Blind. No one knows which variation they'll get. [link]"
            note="Drop live post"
          />
          <TweetDraft
            text="127/200 spoken for. [screenshot of mint counter]"
            note="Urgency post #1"
          />
          <TweetDraft
            text="This variation went to [handle]. Look at what the model hallucinated from the paintings."
            note="Feature standout mints"
          />
          <TweetDraft
            text="Sold out. The reveal is happening. [link]"
            note="Sold out + reveal"
          />
        </div>
      </section>

      {/* Auction Posts */}
      <section className="mb-12">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          Auction Announcement
        </h3>
        <div className="space-y-4">
          <TweetDraft
            text="The originals are going to auction. The paintings that trained the model. Each one comes with a 1/1 NFT certificate. 48 hour auction, [DATE]."
            note="Auction announcement thread hook"
          />
          <TweetDraft
            text="This is [Painting Name]. Oil, transfer print, crayon on canvas. The original. The one the AI learned from."
            note="Individual painting posts (x5-10)"
          />
          <TweetDraft
            text="Auction closes in 24 hours. [link to bid]"
            note="Urgency"
          />
        </div>
      </section>

      {/* Album Release */}
      <section className="mb-12">
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          Album / CD Release
        </h3>
        <div className="space-y-4">
          <TweetDraft
            text="The album that exists because of the paintings. Music made from the same visual language. Limited to 35 physical copies. Each one is a collage."
            note="Album announcement"
          />
          <TweetDraft
            text="[PHOTO: The CD case — physical collage artwork]"
            note="Visual reveal"
          />
          <TweetDraft
            text="Every CD includes a special NFT not available anywhere else. Physical + digital. The way the work should be experienced."
            note="NFT bonus"
          />
        </div>
      </section>

      {/* DM Templates */}
      <section>
        <h3 className="text-sm font-semibold text-[#888] uppercase tracking-wider mb-4">
          Collector DM Templates
        </h3>
        <div className="space-y-4">
          <DMTemplate
            title="Early Access — Top Engager"
            text="Hey [name], I've been seeing you engage with the work and I really appreciate it. I'm dropping a blind mint collection soon — 150+ AI variations from my paintings. You'd be on the early list if you're interested. No pressure at all."
          />
          <DMTemplate
            title="Collector Outreach — Previous Buyer"
            text="Hey [name], you bought [piece] a while back and I wanted to let you know — Chapter 1 is dropping soon. It's a blind mint + originals auction + physical CDs. If that's your world, you're the first person I wanted to tell."
          />
          <DMTemplate
            title="New Collector — Someone Who Liked Work"
            text="Hey [name], your stuff caught my eye and I thought you might be into this — I'm releasing a collection that ties together paintings, AI-generated variations, and music. Blind mint, starts [DATE]. Would love to have you in it."
          />
        </div>
      </section>
    </main>
  );
}

function TweetDraft({ text, note }: { text: string; note: string }) {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
      <p className="text-sm mb-2">{text}</p>
      <p className="text-xs text-[#666] italic">{note}</p>
    </div>
  );
}

function DMTemplate({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
      <h4 className="text-sm font-medium mb-2">{title}</h4>
      <p className="text-sm text-[#aaa]">{text}</p>
    </div>
  );
}
