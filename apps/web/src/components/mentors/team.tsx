import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import { teamGroups } from "./data";
import type { TeamMember } from "./data";

const TITLE_PREFIX = /^(?:mr|mrs|ms|dr|prof)\.?\s+/iu;
const WHITESPACE = /\s+/u;
const HAS_LETTER = /\p{L}/u;
const MAX_INITIALS = 2;

const getInitials = (name: string): string =>
  name
    .replace(TITLE_PREFIX, "")
    .split(WHITESPACE)
    .filter((part) => HAS_LETTER.test(part))
    .slice(-MAX_INITIALS)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

const MemberCard = ({ member }: { member: TeamMember }) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  // An image that settled before hydration never fires onLoad/onError.
  useEffect(() => {
    const image = imageRef.current;
    if (!image?.complete) {
      return;
    }
    if (image.naturalWidth === 0) {
      setFailed(true);
      return;
    }
    setLoaded(true);
  }, []);

  return (
    <li className="group relative isolate aspect-[4/5] overflow-hidden rounded-[22px] border border-[rgba(185,245,208,0.1)] bg-[radial-gradient(70%_60%_at_50%_30%,rgba(8,122,85,0.35),transparent_70%),#04140F] transition-[transform,border-color,box-shadow] duration-[350ms] hover:-translate-y-1 hover:border-[rgba(82,255,61,0.4)] hover:shadow-[0_18px_48px_-18px_rgba(82,255,61,0.25)]">
      {loaded ? null : (
        <span
          aria-hidden="true"
          className="font-display text-volt/40 absolute inset-0 flex items-center justify-center text-[clamp(56px,7vw,88px)] font-semibold tracking-[-0.04em]"
        >
          {getInitials(member.name)}
        </span>
      )}

      {failed ? null : (
        <img
          alt={member.name}
          className="absolute inset-x-0 top-12 bottom-0 -z-10 h-[calc(100%-3rem)] w-full object-cover object-top transition-transform duration-[600ms] group-hover:scale-[1.04]"
          decoding="async"
          height={853}
          loading="lazy"
          onError={() => setFailed(true)}
          onLoad={() => setLoaded(true)}
          ref={imageRef}
          src={member.photo}
          width={640}
        />
      )}

      <span className="text-volt absolute top-4 left-4 rounded-full border border-[rgba(82,255,61,0.35)] bg-[rgba(2,8,7,0.72)] px-3 py-1.5 font-mono text-[12px] font-semibold tracking-[0.14em] uppercase backdrop-blur-md">
        {member.badge}
      </span>

      <div className="absolute inset-x-0 bottom-0 grid gap-1.5 bg-gradient-to-t from-[#020807] via-[rgba(2,8,7,0.88)] to-transparent px-5 pt-16 pb-5">
        <span
          aria-hidden="true"
          className="bg-volt mb-1 h-[3px] w-9 rounded-full"
        />
        <h3 className="font-display m-0 text-[clamp(18px,1.6vw,21px)] leading-[1.2] font-semibold tracking-[-0.01em]">
          {member.name}
        </h3>
        {member.designation ? (
          <p className="text-muted m-0 text-[14px] leading-[1.4]">
            {member.designation}
          </p>
        ) : null}
      </div>
    </li>
  );
};

export const Team = () => (
  <section
    className="px-[clamp(20px,5vw,64px)] pb-[clamp(48px,6vw,80px)]"
    id="team"
  >
    <div className="mx-auto grid max-w-[1280px] gap-[clamp(48px,6vw,88px)]">
      {teamGroups.map((group) => {
        const columnCount = Math.max(...group.rows.map((row) => row.length));
        return (
          <div id={group.id} key={group.id}>
            <div className="text-volt font-mono text-[13px] tracking-[0.16em]">
              {group.kicker}
            </div>
            <h2 className="mt-3 mb-8 text-[clamp(26px,3vw,40px)] leading-[1.05] tracking-[-0.03em]">
              {group.title}
            </h2>
            <div className="grid gap-[clamp(14px,2vw,24px)]">
              {group.rows.map((row) => (
                <ul
                  className="m-0 grid list-none grid-cols-1 gap-[clamp(14px,2vw,24px)] p-0 sm:grid-cols-2 lg:[grid-template-columns:repeat(var(--columns),minmax(0,1fr))]"
                  key={row.map((member) => member.name).join("|")}
                  style={{ "--columns": columnCount } as CSSProperties}
                >
                  {row.map((member) => (
                    <MemberCard key={member.name} member={member} />
                  ))}
                </ul>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </section>
);
