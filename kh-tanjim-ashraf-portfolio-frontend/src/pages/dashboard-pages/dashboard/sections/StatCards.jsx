import Card from "../../../../components/ui/Card";

export default function StatCards() {
  const statCards = [
    {
      header: "Posts",
      figure: "42",
      subtitle: "Total Posts",
      badges: [
        { name: "Published", value: 31, icon: "&" },
        { name: "Drafts", value: 11, icon: "&" },
      ],
    },
    {
      header: "Views • Likes",
      figure: "12.4K",
      subtitle: "views",
      badges: [{ name: "Likes", value: "2,840", icon: "&", iconIsRight: true }],
    },
    {
      header: "Pending Comments",
      figure: "3",
      subtitle: "pending",
      badges: [{ name: "Requires moderation", icon: "•" }],
      isPending: true,
      icon: "•",
    },
    {
      header: "Unread Messages",
      figure: "2",
      subtitle: "unread",
      badges: [{ name: "Inbound inquiries", icon: "•" }],
      isPending: true,
      icon: "•",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 my-4">
        {/* Posts Card */}
        {statCards.map((card, index) => (
          // Task: Change the card's flex architecture, since the dots big size is taking much more space
          <Card
            key={index}
            className="border border-slate-500 flex flex-col gap-5 px-6 py-4 rounded-4xl"
          >
            {/* Card Header */}
            <div className="flex justify-between items-center">
              <h2 className="font-semibold">{card.header}</h2>
              {card?.isPending ? (
                <span className="text-5xl text-red-400">{card?.icon}</span>
              ) : (
                ""
              )}
            </div>
            {/* Stat Figure */}
            <p className="font-bold text-4xl flex flex-col gap-1.5">
              {card.figure}
              {/* Stat Subtitle */}
              <span className="text-slate-800/60 text-sm">{card.subtitle}</span>
            </p>
            {/* Badge/Meta-Data */}
            <div className="flex gap-4">
              {card.badges.map((badge, index) => (
                <div key={index}>
                  <span className="rounded-full px-4 py-2 text-xs font-medium bg-red-500/20 text-slate-800/80">
                    {badge.icon} {badge.value} {badge.name}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
