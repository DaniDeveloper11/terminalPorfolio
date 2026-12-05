import { pages, uses, type Locale } from "@/data/portfolio";
import { PageHeader } from "@/components/PageHeader";

/** "Claude Code" → "claude_code", "MCP & Skills" → "mcp_skills" (valid bare TOML keys). */
function tomlKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

/** Spotlight "Uses" page, rendered as a TOML config file. */
export function UsesPage({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col gap-section">
      <PageHeader
        command={pages.uses.command}
        headline={pages.uses.headline[locale]}
        intro={pages.uses.description[locale]}
      />

      <div className="flex flex-col gap-gutter-xl">
        {uses.map((group) => (
          <section
            key={group.key}
            aria-labelledby={`uses-${group.key}`}
            className="grid grid-cols-1 gap-gutter-md md:grid-cols-[14rem_minmax(0,1fr)] md:gap-gutter-xl md:border-l md:border-outline md:pl-gutter-lg"
          >
            <header className="flex flex-col gap-gutter-xs">
              <h2 id={`uses-${group.key}`} className="font-mono text-label-lg text-primary">
                [{group.key}]
              </h2>
              <p className="text-body-md text-on-surface-variant">{group.title[locale]}</p>
            </header>

            <ul className="flex flex-col gap-gutter-md">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col gap-gutter-xs rounded-md border border-outline bg-surface-container p-gutter-md transition-colors duration-150 hover:border-primary/50"
                >
                  <h3 className="font-mono text-label-lg">
                    <span className="text-tertiary">{tomlKey(item.name)}</span>
                    <span className="text-on-surface-variant"> = </span>
                    <span className="text-secondary">true</span>
                  </h3>
                  <p className="text-pretty text-body-md text-on-surface-variant">
                    <span className="font-mono text-outline" aria-hidden="true">
                      #{" "}
                    </span>
                    {item.description[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
