"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import LibrarySearch, { type SearchItem } from "../components/ui/LibrarySearch";
import type { ResearchBookStyle, ResearchCategory } from "./articleData";
import { researchCategories } from "./categories";
import ResearchArticleIcon from "./ResearchArticleIcon";
import styles from "./research-library.module.css";

export type ResearchBook = SearchItem & {
  category: ResearchCategory;
  spineTitle?: string;
  bookStyle?: ResearchBookStyle;
  bookmark: boolean;
  featured: boolean;
  image?: string;
  publishedAt?: string;
  lastUpdated?: string;
  tags: string[];
  type: string;
  github?: string;
};

type LibraryView = "bookshelf" | "catalog";

const viewStorageKey = "cgc-research-view";

function readSavedView(): LibraryView {
  try {
    return localStorage.getItem(viewStorageKey) === "catalog" ? "catalog" : "bookshelf";
  } catch {
    return "bookshelf";
  }
}

function subscribeToSavedView(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function defaultView(): LibraryView {
  return "bookshelf";
}

function ViewControls({ view, onChange }: {
  view: LibraryView;
  onChange: (view: LibraryView) => void;
}) {
  return (
    <div className={styles.views} role="group" aria-label="Library view">
      <button type="button" aria-pressed={view === "bookshelf"} onClick={() => onChange("bookshelf")}>
        Bookshelf
      </button>
      <button type="button" aria-pressed={view === "catalog"} onClick={() => onChange("catalog")}>
        Catalog
      </button>
    </div>
  );
}

function Book({ book, onOpen }: { book: ResearchBook; onOpen: () => void }) {
  const [titleDismissed, setTitleDismissed] = useState(false);
  const spine = book.spineTitle ?? book.title;
  return (
    <>
      <button
        type="button"
        className={styles.book}
        data-featured={book.featured || undefined}
        data-icon={!book.image || undefined}
        data-edition={book.bookStyle}
        aria-label={`${book.title}${book.featured ? " (featured)" : ""}${book.bookmark ? " (recently published)" : ""}`}
        aria-haspopup="dialog"
        onPointerEnter={() => setTitleDismissed(false)}
        onFocus={() => setTitleDismissed(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setTitleDismissed(true);
        }}
        onClick={onOpen}
      >
        {book.bookmark && <span className={styles.bookmark} aria-hidden="true" />}
        {book.featured && book.image && (
          <Image src={book.image} alt="" width={156} height={94} unoptimized={!book.image.startsWith("/")} />
        )}
        {!book.image && <ResearchArticleIcon category={book.category} className={styles.articleIcon} size={16} />}
        <span className={styles.spineTitle}>{book.featured ? book.title : spine}</span>
        {book.featured && <span className={styles.featuredLabel}>Featured</span>}
      </button>
      <span className={styles.fullTitle} data-dismissed={titleDismissed || undefined} aria-hidden="true">
        {book.title}
      </span>
    </>
  );
}

function Shelf({ category, books, onOpen, catalog }: {
  category: (typeof researchCategories)[number];
  books: ResearchBook[];
  onOpen: (book: ResearchBook) => void;
  catalog: boolean;
}) {
  return (
    <section className={styles.shelf} id={category.id} tabIndex={-1} aria-labelledby={category.id + "-title"}>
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
                  {!book.image && <ResearchArticleIcon category={book.category} className={styles.articleIcon} />}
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
        <div className={styles.previewPlaceholder}>
          <ResearchArticleIcon category={book.category} size={44} />
        </div>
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
  const savedView = useSyncExternalStore(subscribeToSavedView, readSavedView, defaultView);
  const [selectedView, setSelectedView] = useState<LibraryView>();
  const view = selectedView ?? savedView;
  const [selected, setSelected] = useState<ResearchBook>();
  const dialog = useRef<HTMLDialogElement>(null);
  const previewTitle = useId();

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  function changeView(nextView: LibraryView) {
    setSelectedView(nextView);
    try {
      localStorage.setItem(viewStorageKey, nextView);
    } catch {
      // The view still changes when storage is unavailable.
    }
  }

  return (
    <div className={styles.library}>
      <LibrarySearch
        anchor="research-library"
        label="Find articles"
        noun="articles"
        compact
        items={books}
        viewControls={<ViewControls view={view} onChange={changeView} />}
        renderCollection={(results) => {
          const showingCollection = results.length === books.length;
          const visibleShelves = shelves.filter(({ label }) =>
            results.some((book) => book.category === label) || (showingCollection && label !== "Featured")
          );
          return (
            <div className={styles.collection}>
              <nav className={styles.index} aria-label="Jump to collection">
                <span>Jump to collection</span>
                <div className={styles.indexLinks}>
                  {visibleShelves.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
                </div>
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
