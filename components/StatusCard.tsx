import type { ReactNode } from "react";

type StatusCardProps = {
  emoji: string;
  title: string;
  children?: ReactNode;
  /** Buttons or links shown under the message. */
  actions?: ReactNode;
  /** Spins the emoji, for waiting states. */
  spinning?: boolean;
  role?: "status" | "alert";
};

/** A centered card for the loading, error and empty faces of the game. */
export default function StatusCard({ emoji, title, children, actions, spinning, role = "status" }: StatusCardProps) {
  return (
    <section
      role={role}
      className="animate-slide-in mx-auto mt-16 max-w-md rounded-3xl border-[3px] border-ink bg-paper p-8 text-center shadow-chunky-lg"
    >
      <div
        aria-hidden
        className={`mx-auto flex size-20 items-center justify-center rounded-full border-[3px] border-ink bg-white text-5xl shadow-chunky ${
          spinning ? "animate-spin-slow" : ""
        }`}
      >
        {emoji}
      </div>
      <h2 className="mt-6 font-display text-3xl font-bold">{title}</h2>
      {children && <div className="mx-auto mt-2 max-w-sm text-ink/80">{children}</div>}
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
    </section>
  );
}
