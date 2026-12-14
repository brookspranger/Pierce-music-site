import { FOLLOW } from "@/lib/follow";

export function FollowLinks() {
  return (
    <div className="follow">
      {FOLLOW.map((item) => (
        <a key={item.href} href={item.href}>
          {item.label}
        </a>
      ))}
    </div>
  );
}
