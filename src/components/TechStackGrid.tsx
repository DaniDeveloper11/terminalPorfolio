import { stack } from "@/data/portfolio";
import { SectionHeading } from "./ui";

export function TechStackGrid() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="flex scroll-mt-20 flex-col gap-gutter-lg">
      <SectionHeading id="stack-heading" command="cat stack.json" meta="application/json" />

      <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2">
        {stack.map((group) => (
          <div
            key={group.key}
            className="flex h-full flex-col gap-gutter-xs rounded-md border border-outline bg-surface-container p-gutter-lg font-mono text-label-lg"
          >
            <span className="text-on-surface-variant">{"{"}</span>
            <div className="pl-gutter-md">
              <span className="text-primary">&quot;{group.key}&quot;</span>
              <span className="text-on-surface-variant">: [</span>
              <ul className="flex flex-wrap gap-x-gutter-sm gap-y-gutter-xs py-gutter-xs pl-gutter-md" aria-label={group.key}>
                {group.items.map((item, i) => (
                  <li key={item} className="text-tertiary">
                    &quot;{item}&quot;{i < group.items.length - 1 ? "," : ""}
                  </li>
                ))}
              </ul>
              <span className="text-on-surface-variant">]</span>
            </div>
            <span className="text-on-surface-variant">{"}"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
