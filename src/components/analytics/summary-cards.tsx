interface SummaryCardsProps {
  publishedCount: number;
  draftCount: number;
  uniqueTagCount: number;
  avgWordsPerPost: number;
  avgCharsPerPost: number;
}

export default function SummaryCards({
  publishedCount,
  draftCount,
  uniqueTagCount,
  avgWordsPerPost,
  avgCharsPerPost,
}: SummaryCardsProps) {
  const cards = [
    { label: "Published Posts", value: publishedCount },
    { label: "Drafts", value: draftCount },
    { label: "Unique Tags", value: uniqueTagCount },
    { label: "Avg Words/Post", value: avgWordsPerPost },
    { label: "Avg Chars/Post", value: avgCharsPerPost },
  ];

  return (
    <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl bg-white p-6 shadow-sm dark:bg-zinc-900"
        >
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {card.label}
          </p>
          <p className="mt-1 text-3xl font-bold">
            {card.value.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
