"use client";
import { useRef, useState } from "react";
import { UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { profile } from "@/data/portfolio";

export function AboutMeDrawer() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <Button variant="secondary" type="button" onClick={(event) => {
        trigger.current = event.currentTarget;
        setOpen(true);
      }} aria-haspopup="dialog" aria-expanded={open}>
        <UserRound size={15} /> About Me
      </Button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="About Me"
        description={profile.aboutMe[0]}
        className="about-sheet"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          trigger.current?.focus();
        }}
      >
        {profile.aboutMe.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </Sheet>
    </>
  );
}
