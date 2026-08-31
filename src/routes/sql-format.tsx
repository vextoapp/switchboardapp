import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import type { SqlLanguage } from "sql-formatter";
import { TextConverterShell } from "../components/TextConverterShell";
import { formatSql, SQL_DIALECTS } from "../lib/converters/sql-format";

export const Route = createFileRoute("/sql-format")({
  head: () => ({
    meta: [
      { title: "SQL Formatter — Pretty-Print PostgreSQL, MySQL, BigQuery" },
      { name: "description", content: "Format and beautify SQL for PostgreSQL, MySQL, SQLite, BigQuery, T-SQL, Snowflake, Redshift and more. Local-only." },
      { property: "og:title", content: "SQL Formatter — Switchboard" },
      { property: "og:description", content: "Beautify SQL for 9 dialects, instantly, locally." },
      { property: "og:url", content: "https://switchboard.vexto.app/sql-format" },
    ],
    links: [{ rel: "canonical", href: "https://switchboard.vexto.app/sql-format" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: 'SQL Formatter',
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Browser",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }),
    }],
  }),
  component: Page,
});

const SAMPLE = "select id, name, email from users where created_at > now() - interval '7 days' and status in ('active','trial') order by created_at desc limit 50;";

function Page() {
  const [input, setInput] = useState(SAMPLE);
  const [dialect, setDialect] = useState<SqlLanguage>("postgresql");
  const [tabWidth, setTabWidth] = useState(2);
  const [keywordCase, setKeywordCase] = useState<"upper" | "lower" | "preserve">("upper");

  const { output, error } = useMemo(() => {
    try { return { output: formatSql(input, { dialect, tabWidth, keywordCase }), error: null as string | null }; }
    catch (e) { return { output: "", error: (e as Error).message }; }
  }, [input, dialect, tabWidth, keywordCase]);

  return (
    <TextConverterShell
      title="SQL Formatter"
      toolPath="/sql-format"
      input={input}
      onInputChange={setInput}
      output={output}
      error={error}
      leftLabel="SQL"
      rightLabel="Formatted"
      downloadName="query.sql"
      downloadMime="application/sql"
      fileAccept=".sql,text/plain"
      info={`${output.split("\n").length} lines`}
      sample={SAMPLE}
      options={
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Dialect</span>
            <select aria-label="SQL dialect" value={dialect} onChange={(e) => setDialect(e.target.value as SqlLanguage)} className="bg-transparent border border-border rounded-md px-2 py-1 outline-none focus:border-brand">
              {SQL_DIALECTS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Tab</span>
            <input aria-label="Tab width" type="number" min={1} max={8} value={tabWidth} onChange={(e) => setTabWidth(Math.max(1, Number(e.target.value) || 2))} className="w-14 px-2 py-1 font-mono bg-transparent border border-border rounded-md outline-none focus:border-brand" />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted-foreground font-semibold uppercase tracking-wider text-[10px]">Keywords</span>
            <select aria-label="Keyword case" value={keywordCase} onChange={(e) => setKeywordCase(e.target.value as typeof keywordCase)} className="bg-transparent border border-border rounded-md px-2 py-1 outline-none focus:border-brand">
              <option value="upper">UPPER</option>
              <option value="lower">lower</option>
              <option value="preserve">preserve</option>
            </select>
          </label>
        </div>
      }
    />
  );
}