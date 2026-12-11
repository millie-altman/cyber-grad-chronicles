"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import LibrarySearch, { type SearchItem } from "../components/ui/LibrarySearch";
import type { ResearchBookStyle } from "./articleData";
import { researchCategories } from "./categories";
import styles from "./research-library.module.css";

export type ResearchBook = SearchItem & {
  spineTitle?: string;
  bookStyle?: ResearchBookStyle;
  featured: boolean;
  image?: string;
  publishedAt?: string;
  lastUpdated?: string;
  tags: string[];
  type: string;
  github?: string;
};

function ViewControls({ view, onChange }: {
  view: "bookshelf" | "catalog";
  onChange: (view: "bookshelf" | "catalog") => void;
}) {
  return (
    <div className={styles.views} role="group" aria-label="Library view">
      <button type="button" aria-pressed={view === "bookshelf"} onClick={() => onChange("bookshelf")}>
        Bookshelf View
      </button>
      <button type="button" aria-pressed={view === "catalog"} onClick={() => onChange("catalog")}>
        Catalog View
      </button>
    </div>
  );
}

function Book({ book, onOpen }: { book: ResearchBook; onOpen: () => void }) {
  const spine = book.spineTitle ?? book.title;
  const visibleTitle = spine.length > 60 ? spine.slice(0, 59).replace(/\s+\S*$/, "") + "…" : spine;
  return (
    <button
      type="button"
      className={styles.book}
      data-featured={book.featured || undefined}
      data-edition={book.bookStyle}
      aria-label={book.featured ? `${book.title} (featured)` : book.title}
      aria-haspopup="dialog"
      title={book.title}
      onClick={onOpen}
    >
      {book.featured && book.image && (
        <Image src={book.image} alt="" width={156} height={94} unoptimized={!book.image.startsWith("/")} />
      )}
      <span className={styles.spineTitle}>{book.featured ? book.title : visibleTitle}</span>
      {book.featured && <span className={styles.featuredLabel}>Featured</span>}
    </button>
  );
}

function Shelf({ category, books, onOpen, catalog }: {
  category: (typeof researchCategories)[number];
  books: ResearchBook[];
  onOpen: (book: ResearchBook) => void;
  catalog: boolean;
}) {
  return (
    <section className={styles.shelf} id={category.id} aria-labelledby={category.id + "-title"}>
      <header className={styles.shelfHeading}>
        <h3 id={category.id + "-title"}>{category.label}</h3>
        {books.length > 0 && <span>{books.length} {books.length === 1 ? "book" : "books"}</span>}
      </header>
      {books.length === 0 ? <p className={styles.emptyShelf}>No articles on this shelf yet.</p> : (
        <ul className={catalog ? styles.catalog : styles.books}>
          {books.map((book) => (
            <li key={book.href} data-featured={book.featured || undefined}>
              {catalog ? (
                <article className={styles.catalogEntry}>
                  {book.featured && <span className={styles.featuredLabel}>Featured</span>}
                  <h4><Link href={book.href} prefetch={false}>{book.title}</Link></h4>
                  <p>{book.description}</p>
                  <button type="button" aria-haspopup="dialog" aria-label={`Preview ${book.title}`} onClick={() => onOpen(book)}>
                    Preview
                  </button>
                </article>
              ) : <Book book={book} onOpen={() => onOpen(book)} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ArticlePreview({ book }: { book: ResearchBook }) {
  return (
    <>
      {book.image ? (
        <Image className={styles.previewCover} src={book.image} alt="" width={720} height={390} sizes="(max-width: 720px) 100vw, 688px" unoptimized={!book.image.startsWith("/")} />
      ) : (
        <div className={styles.previewPlaceholder} aria-hidden="true">{book.category}</div>
      )}
      <div className={styles.previewContent}>
        <p className={styles.previewType}>{book.category} · {book.type}</p>
        <p>{book.description}</p>
        {book.publishedAt && <p>Published {book.publishedAt}</p>}
        {book.lastUpdated && <p>Last updated {book.lastUpdated}</p>}
        {book.tags.length > 0 && (
          <ul className={styles.tags} aria-label="Article tags">
            {book.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
        <div className={styles.previewActions}>
          <Link className="research-btn primary" href={book.href}>Read Article</Link>
          {book.github && <a className="research-btn secondary" href={book.github} target="_blank" rel="noopener noreferrer">View GitHub</a>}
        </div>
      </div>
    </>
  );
}

const shelves = [
  ...researchCategories,
  { id: "featured", label: "Featured", eyebrow: "Featured", title: "Featured", description: "" },
] satisfies typeof researchCategories;

export default function ResearchLibrary({ books }: { books: ResearchBook[] }) {
  const [view, setView] = useState<"bookshelf" | "catalog">("bookshelf");
  const [selected, setSelected] = useState<ResearchBook>();
  const dialog = useRef<HTMLDialogElement>(null);
  const previewTitle = useId();

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return (
    <div className={styles.library}>
      <LibrarySearch
        anchor="research-library"
        label="Explore the Research Lab"
        noun="articles"
        hint="Search by keyword or choose a category, then open an article preview."
        items={books}
        viewControls={<ViewControls view={view} onChange={setView} />}
        renderCollection={(results) => {
          const showingCollection = results.length === books.length;
          const visibleShelves = shelves.filter(({ label }) =>
            results.some((book) => book.category === label) || (showingCollection && label !== "Featured")
          );
          return (
            <div className={styles.collection}>
              <nav className={styles.index} aria-label="Research categories">
                {visibleShelves.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
              </nav>
              {visibleShelves.map((category) => (
                <Shelf
                  key={category.id}
                  category={category}
                  books={results.filter((book) => book.category === category.label)}
                  catalog={view === "catalog"}
                  onOpen={setSelected}
                />
              ))}
            </div>
          );
        }}
      />
      <dialog ref={dialog} className={styles.preview} aria-labelledby={previewTitle} onClose={() => setSelected(undefined)}>
        <header className={styles.previewHeader}>
          <h2 id={previewTitle}>{selected?.title}</h2>
          <form method="dialog"><button type="submit" aria-label="Close article preview">Close</button></form>
        </header>
        {selected && <ArticlePreview book={selected} />}
      </dialog>
    </div>
  );
}
