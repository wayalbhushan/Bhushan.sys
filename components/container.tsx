import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-10 ${className}`}>{children}</div>;
}

/** A page section with a small label above its heading. */
export function Section({
  id,
  label,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  icon?: LucideIcon;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <p className="mb-3 flex items-center gap-2 text-xs tracking-[0.12em] text-muted uppercase">
          {Icon && <Icon className="size-4" aria-hidden />}
          {label}
        </p>
        <h2
          id={`${id}-title`}
          className="font-condensed mb-8 max-w-4xl text-4xl leading-none font-extrabold md:text-6xl"
        >
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
