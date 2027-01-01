import Card from "../../../../components/ui/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { faInbox } from "@fortawesome/free-solid-svg-icons";

export default function StatCards() {
  const statCards = [
    {
      header: "Posts / Published / Drafts",
      figure: "42",
      subtitle: "Total Posts",
      badges: [
        { name: "Published", value: 31, icon: faArrowTrendUp },
        { name: "Drafts", value: 11, icon: faArrowTrendUp },
      ],
    },
    {
      header: "Views • Likes",
      figure: "12.4K",
      subtitle: "views",
      badges: [
        { name: "Likes", value: "2,840", icon: faEye, iconIsRight: true },
      ],
    },
    {
      header: "Pending Comments",
      figure: "3",
      subtitle: "pending",
      badges: [{ name: "Requires moderation", icon: faCircleExclamation }],
      isPending: true,
    },
    {
      header: "Unread Messages",
      figure: "2",
      subtitle: "unread",
      badges: [{ name: "Inbound inquiries", icon: faInbox }],
      isPending: true,
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 mt-4 mb-8">
        {/* Posts Card */}
        {statCards.map((card, index) => (
          // Task: Change the card's flex architecture, since the dots big size is taking much more space
          <Card
            key={index}
            className="border border-slate-500/30 flex items-start px-6 py-4 rounded-4xl"
          >
            {/* Card Content */}
            <div className="grow flex flex-col gap-5">
              {/* Card Header */}
              <h2 className="font-semibold">{card.header}</h2>
              {/* Stat Figure */}
              <p className="font-bold text-4xl flex flex-col gap-1.5">
                {card.figure}
                {/* Stat Subtitle */}
                <span className="text-slate-800/60 text-base font-medium">
                  {card.subtitle}
                </span>
              </p>
              {/* Badge/Meta-Data */}
              <div className="flex gap-2">
                {card.badges.map((badge, index) => (
                  <div key={index}>
                    <span className="rounded-full px-4 py-2 text-xs font-medium bg-red-500/20 text-slate-800/80 flex items-center gap-1">
                      <FontAwesomeIcon icon={badge.icon} />
                      <span>{badge.value}</span>
                      <span>{badge.name}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {/* Notification Dot */}
            <div className="flex">
              {card?.isPending ? (
                <span className="text-red-400">
                  <FontAwesomeIcon icon={faCircle} size="sm" />
                </span>
              ) : (
                ""
              )}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
