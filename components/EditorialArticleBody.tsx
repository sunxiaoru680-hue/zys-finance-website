import { Fragment } from "react";
import type { EditorialBlock, EditorialInline } from "@/lib/editorialArticles";

function InlineText({ content }: { content: EditorialInline[] }) {
  return <>{content.map((item, index) => {
    let node = <>{item.text}</>;
    if (item.bold) node = <strong>{node}</strong>;
    if (item.italic) node = <em>{node}</em>;
    if (item.href) node = <a href={item.href} className="font-semibold text-evergreen underline underline-offset-4">{node}</a>;
    return <Fragment key={index}>{node}</Fragment>;
  })}</>;
}

export function EditorialArticleBody({ blocks }: { blocks: EditorialBlock[] }) {
  return (
    <section className="min-w-0 rounded-md border border-line bg-white p-5 shadow-sm sm:p-7" aria-label="Article text" data-editorial-document="true">
      {blocks.map((block, index) => {
        if (block.kind === "heading") {
          return block.level === 2
            ? <h2 key={index} className="mb-4 mt-9 scroll-mt-24 text-2xl font-bold leading-tight text-ink"><InlineText content={block.content} /></h2>
            : <h3 key={index} className="mb-2 mt-6 text-xl font-bold leading-snug text-ink"><InlineText content={block.content} /></h3>;
        }
        if (block.kind === "paragraph") {
          return <p key={index} className="my-4 text-base leading-8 text-graphite"><InlineText content={block.content} /></p>;
        }
        if (block.kind === "list") {
          return <ul key={index} className="my-4 list-disc space-y-2 pl-6 text-base leading-7 text-graphite">{block.items.map((content, i) => <li key={i}><InlineText content={content} /></li>)}</ul>;
        }
        const [header, ...rows] = block.rows;
        return (
          <div key={index} className="my-5 w-full max-w-full overflow-x-auto rounded-md border border-line" tabIndex={0} role="region" aria-label="Scrollable article table">
            <table className={`w-full border-collapse text-left text-sm leading-6 ${header.length > 2 ? "min-w-[680px]" : "min-w-[420px]"}`}>
              <thead className="bg-paper text-ink"><tr>{header.map((cell, cellIndex) => <th scope="col" key={cellIndex} className="border-b border-line px-4 py-3 align-top font-bold"><InlineText content={cell} /></th>)}</tr></thead>
              <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex} className="border-b border-line last:border-b-0">{row.map((cell, cellIndex) => <td key={cellIndex} className="px-4 py-3 align-top text-graphite"><InlineText content={cell} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        );
      })}
    </section>
  );
}
