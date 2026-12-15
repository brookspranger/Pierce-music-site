import { FOLLOW } from "@/lib/follow";

export function FollowLinks() {
  return (
    <div className="follow-groups">
      {FOLLOW.map((group) => (
        <div key={group.label} className="follow-group">
          <p className="kicker">{group.label}</p>
          <div className="follow">
            {group.links.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
