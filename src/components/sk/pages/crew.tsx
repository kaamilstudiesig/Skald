"use client";

import { useState } from "react";
import { CardSwap } from "@/components/bits/CardSwap";

type Member = { name: string; role: string };

function CrewCard({ member }: { member: Member }) {
  return (
    <div className="sk-person">
      <div className="sk-person__photo">
        <span aria-hidden>{member.role.charAt(0)}</span>
        {/* TODO(client): team photo */}
      </div>
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </div>
  );
}

export function Crew({ members }: { members: Member[] }) {
  const [active, setActive] = useState(0);
  const cards = members.map((member) => <CrewCard key={member.role} member={member} />);

  return (
    <>
      <div className="sk-only-wide">
        <div className="sk-crew">{cards}</div>
      </div>
      <div className="sk-only-narrow sk-inner-crew">
        <CardSwap className="sk-inner-crew__deck" active={active} onActiveChange={setActive} label="Crew members">
          {cards}
        </CardSwap>
        <p className="sk-inner-crew__hint">
          Swipe to browse <span aria-live="polite">· {active + 1} / {members.length}</span>
        </p>
      </div>
    </>
  );
}
