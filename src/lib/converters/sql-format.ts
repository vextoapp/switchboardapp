import { format, type SqlLanguage } from "sql-formatter";

export const SQL_DIALECTS: { value: SqlLanguage; label: string }[] = [
  { value: "sql", label: "Standard SQL" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" },
  { value: "bigquery", label: "BigQuery" },
  { value: "mariadb", label: "MariaDB" },
  { value: "tsql", label: "T-SQL (MSSQL)" },
  { value: "redshift", label: "Redshift" },
  { value: "snowflake", label: "Snowflake" },
];

export interface SqlFormatOpts {
  dialect: SqlLanguage;
  tabWidth: number;
  keywordCase: "upper" | "lower" | "preserve";
}

export function formatSql(input: string, opts: SqlFormatOpts): string {
  return format(input, {
    language: opts.dialect,
    tabWidth: opts.tabWidth,
    keywordCase: opts.keywordCase,
  });
}