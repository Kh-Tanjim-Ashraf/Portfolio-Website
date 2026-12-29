export default function RecentComments() {
  const comments = [
    {
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, tenetur. Lorem ipsum dolor sit amet.",
      avatar: "avatar",
      postedAt: "20",
    },
    {
      content: "amet consectetur adipisicing elit. Similique, tenetur. Lorem",
      avatar: "avatar",
      postedAt: "23",
    },
    {
      content: "sit amet consectetur adipisicing elit. Similique,",
      avatar: "avatar",
      postedAt: "25",
    },
    {
      content: "amet consectetur adipisicing elit. Similique, tenetur. Lorem",
      avatar: "avatar",
      postedAt: "23",
    },
  ];

  return (
    <div className="flex flex-col justify-end">
      {comments.map((comment, index) => (
        <div
          key={index}
          className="flex gap-2 items-center border-b border-slate-700/20 py-3"
        >
          {/* Avatar */}
          <span className="rounded-full p-2 bg-fuchsia-200/40">
            {comment.avatar}
          </span>
          {/* Comment */}
          <div className="flex flex-col gap-1">
            {/* Content */}
            <p className="text-sm">{comment.content}</p>
            <p className="text-xs">{comment.postedAt} minutes ago</p>
          </div>
        </div>
      ))}
    </div>
  );
}
