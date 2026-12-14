import { useEffect, useRef, useState } from "react";
import { initialCards } from "./data";

function CategoryDropdown({ cards, selectedCategories, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const categories = [...new Set(cards.map((card) => card.category))].sort();
  const label =
    selectedCategories.length === 0
      ? "All Categories"
      : selectedCategories.length === 1
      ? selectedCategories[0]
      : `${selectedCategories.length} Categories`;

  function toggleCategory(category) {
    const next = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category];
    onChange(next);
  }

  return (
    <div className="category-dropdown">
      <button
        type="button"
        className="pill-button category-trigger"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{label}</span>
        <span className="arrow-down">⌄</span>
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            className="dropdown-backdrop"
            aria-label="Close category menu"
            onClick={() => setIsOpen(false)}
          />

          <div className="category-menu">
            <label className="category-option">
              <input
                type="checkbox"
                checked={selectedCategories.length === 0}
                onChange={() => onChange([])}
              />
              <span>All Categories</span>
            </label>

            {categories.map((category) => {
              const count = cards.filter(
                (card) => card.category === category
              ).length;

              return (
                <label className="category-option" key={category}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => toggleCategory(category)}
                  />
                  <span>{category}</span>
                  <span className="category-count">({count})</span>
                </label>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function Logo() {
  return (
    <div className="logo">
      <span className="logo-icon">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="8" y="5" width="17" height="21" rx="2" />
          <rect x="4" y="9" width="17" height="19" rx="2" />
          <path d="M8 15h9M8 19h9M8 23h9" />
        </svg>
      </span>
      <span className="logo-text">Flashcard</span>
    </div>
  );
}

function StatIcon({ type }) {
  if (type === "total") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 4 4 10l12 6 12-6-12-6Z" />
        <path d="m4 16 12 6 12-6M4 22l12 6 12-6" />
      </svg>
    );
  }

  if (type === "mastered") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 5a5 5 0 0 0-9 3 5 5 0 0 0-2 8 5 5 0 0 0 6 8h5Z" />
        <path d="M16 5a5 5 0 0 1 9 3 5 5 0 0 1 2 8 5 5 0 0 1-6 8h-5ZM16 5v19" />
      </svg>
    );
  }

  if (type === "inProgress") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 8C12 5 7 5 3 6v20c4-1 9-1 13 2Z" />
        <path d="M16 8c4-3 9-3 13-2v20c-4-1-9-1-13 2ZM16 8v20" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 13h22l-3-6H8l-3 6ZM5 13v12h22V13M12 18h8" />
    </svg>
  );
}

function Statistics({ total, mastered, inProgress, notStarted }) {
  const items = [
    { label: "Total Cards", value: total, type: "total", color: "blue" },
    { label: "Mastered", value: mastered, type: "mastered", color: "teal" },
    {
      label: "In Progress",
      value: inProgress,
      type: "inProgress",
      color: "pink",
    },
    {
      label: "Not Started",
      value: notStarted,
      type: "notStarted",
      color: "purple",
    },
  ];

  return (
    <aside className="panel statistics">
      <h2>Study Statistics</h2>

      {items.map((item) => (
        <div className="stat-card" key={item.type}>
          <div className="stat-text">
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>

          <div className={`stat-icon ${item.color}`}>
            <StatIcon type={item.type} />
          </div>
        </div>
      ))}
    </aside>
  );
}

function CardItem({ card, menuOpen, onMenu, onEdit, onDelete }) {
  return (
    <article className="flashcard-item">
      <div className="card-question-block">
        <h3>{card.question}</h3>
      </div>

      <div className="card-answer-block">
        <span>Answer:</span>
        <p>{card.answer}</p>
      </div>

      <div className="card-footer">
        <span className="card-tag">{card.category}</span>

        <div className="card-progress">
          {card.status === "mastered" ? (
            <span className="mastered-label">✓ Mastered</span>
          ) : (
            <>
              <span className="progress-track">
                <span style={{ width: `${(card.progress / 5) * 100}%` }} />
              </span>
              <span>{card.progress}/5</span>
            </>
          )}
        </div>

        <div className="card-menu-wrap">
          <button
            type="button"
            className="card-menu-button"
            aria-label="Card menu"
            aria-expanded={menuOpen}
            onClick={() => onMenu(card.id)}
          >
            <span className="three-dots">•••</span>
          </button>

          {menuOpen && (
            <div className="card-menu">
              <button type="button" onClick={() => onEdit(card)}>
                Edit Card
              </button>
              <button
                type="button"
                className="delete-menu-item"
                onClick={() => onDelete(card)}
              >
                Delete Card
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function EditCardDialog({ card, onClose, onSave }) {
  const [form, setForm] = useState({
    question: card.question,
    answer: card.answer,
    category: card.category,
  });

  function submit(event) {
    event.preventDefault();

    if (!form.question.trim() || !form.answer.trim() || !form.category.trim()) {
      return;
    }

    onSave({
      ...card,
      question: form.question.trim(),
      answer: form.answer.trim(),
      category: form.category.trim(),
    });
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="modal edit-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-title"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        <h2 id="edit-title">Edit your card</h2>

        <form onSubmit={submit}>
          <label>
            Question
            <input
              value={form.question}
              onChange={(event) =>
                setForm({ ...form, question: event.target.value })
              }
              required
            />
          </label>

          <label>
            Answer
            <textarea
              rows="4"
              value={form.answer}
              onChange={(event) =>
                setForm({ ...form, answer: event.target.value })
              }
              required
            />
          </label>

          <label>
            Category
            <input
              value={form.category}
              onChange={(event) =>
                setForm({ ...form, category: event.target.value })
              }
              required
            />
          </label>

          <div className="modal-actions">
            <button className="pill-button yellow" type="submit">
              Update Card
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function DeleteCardDialog({ card, onClose, onConfirm }) {
  return (
    <div
      className="modal-overlay"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="modal delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>

        <h2 id="delete-title">Delete your card?</h2>
        <p>Are you sure you want to delete this flashcard?</p>
        <strong>{card.question}</strong>

        <div className="modal-actions">
          <button type="button" className="pill-button" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="pill-button delete-confirm"
            onClick={onConfirm}
          >
            Delete Card
          </button>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [cards, setCards] = useState(initialCards);
  const [page, setPage] = useState("study");
  const [cardIndex, setCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [hideMastered, setHideMastered] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingCard, setEditingCard] = useState(null);
  const [deletingCard, setDeletingCard] = useState(null);
  const [toast, setToast] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const toastTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const filteredCards = cards.filter((card) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(card.category);

    const statusMatch = !hideMastered || card.status !== "mastered";

    return categoryMatch && statusMatch;
  });

  const currentCard = filteredCards[cardIndex];
  const mastered = cards.filter((card) => card.status === "mastered").length;
  const inProgress = cards.filter(
    (card) => card.status === "inProgress"
  ).length;
  const notStarted = cards.filter(
    (card) => card.status === "notStarted"
  ).length;

  function notify(message) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2800);
  }

  function addCard(event) {
    event.preventDefault();

    if (!newQuestion.trim() || !newAnswer.trim() || !newCategory.trim()) {
      return;
    }

    const card = {
      id: Date.now(),
      question: newQuestion.trim(),
      answer: newAnswer.trim(),
      category: newCategory.trim(),
      status: "notStarted",
      progress: 0,
    };

    setCards((oldCards) => [...oldCards, card]);
    setNewQuestion("");
    setNewAnswer("");
    setNewCategory("");
    setVisibleCount((count) => count + 1);
    setSelectedCategories([]);
    notify("Card created successfully!");
  }

  function markAsMastered() {
    if (!currentCard) return;

    setCards((oldCards) =>
      oldCards.map((card) =>
        card.id === currentCard.id
          ? { ...card, status: "mastered", progress: 5 }
          : card
      )
    );

    if (hideMastered) {
      setCardIndex(Math.max(0, Math.min(cardIndex, filteredCards.length - 2)));
    }
  }

  function resetProgress() {
    if (!currentCard) return;

    setCards((oldCards) =>
      oldCards.map((card) =>
        card.id === currentCard.id
          ? { ...card, status: "notStarted", progress: 0 }
          : card
      )
    );

    setShowAnswer(false);
  }

  function shuffleCards() {
    setCards((oldCards) => {
      const shuffled = [...oldCards];

      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      return shuffled;
    });

    setCardIndex(0);
    setShowAnswer(false);
    setOpenMenuId(null);
  }

  function updateCard(updatedCard) {
    setCards((oldCards) =>
      oldCards.map((card) => (card.id === updatedCard.id ? updatedCard : card))
    );

    setEditingCard(null);
    notify("Card updated successfully!");
  }

  function confirmDelete() {
    if (!deletingCard) return;

    setCards((oldCards) =>
      oldCards.filter((card) => card.id !== deletingCard.id)
    );

    setCardIndex(0);
    setDeletingCard(null);
    notify("Card deleted successfully!");
  }

  function changeCategories(value) {
    setSelectedCategories(value);
    setCardIndex(0);
    setVisibleCount(12);
    setShowAnswer(false);
  }

  function changeHideMastered(value) {
    setHideMastered(value);
    setCardIndex(0);
    setShowAnswer(false);
    setVisibleCount(12);
  }

  return (
    <div className="app">
      <header className="header">
        <Logo />

        <nav className="tabs" aria-label="Main navigation">
          <button
            type="button"
            className={page === "study" ? "tab active" : "tab"}
            onClick={() => setPage("study")}
          >
            Study Mode
          </button>

          <button
            type="button"
            className={page === "all" ? "tab active" : "tab"}
            onClick={() => setPage("all")}
          >
            All Cards
          </button>
        </nav>
      </header>

      {page === "study" && (
        <main className="study-layout">
          <section className="panel study-panel">
            <div className="toolbar">
              <div className="filters">
                <CategoryDropdown
                  cards={cards}
                  selectedCategories={selectedCategories}
                  onChange={changeCategories}
                />

                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={hideMastered}
                    onChange={(event) =>
                      changeHideMastered(event.target.checked)
                    }
                  />
                  Hide Mastered
                </label>
              </div>

              <button
                type="button"
                className="pill-button shuffle-button"
                onClick={shuffleCards}
              >
                ⤨ Shuffle
              </button>
            </div>

            <div className="divider" />

            {currentCard ? (
              <div className="flashcard-area">
                <button
                  type="button"
                  className={showAnswer ? "flashcard answer" : "flashcard"}
                  onClick={() => setShowAnswer((value) => !value)}
                  aria-label="Reveal flashcard answer"
                >
                  <span className="card-tag">{currentCard.category}</span>

                  <span className="card-question">
                    {showAnswer ? currentCard.answer : currentCard.question}
                  </span>

                  <span className="card-hint">
                    {showAnswer
                      ? "Click to see question"
                      : "Click to reveal answer"}
                  </span>

                  <span className="card-progress">
                    <span className="progress-track">
                      <span
                        style={{
                          width: `${(currentCard.progress / 5) * 100}%`,
                        }}
                      />
                    </span>
                    {currentCard.progress}/5
                  </span>
                </button>

                <div className="card-actions">
                  <button
                    type="button"
                    className="pill-button yellow"
                    onClick={markAsMastered}
                  >
                    ✓ I Know This
                  </button>

                  <button
                    type="button"
                    className="pill-button"
                    onClick={resetProgress}
                  >
                    ↶ Reset Progress
                  </button>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon">▤</span>
                <h2>
                  {cards.length === 0 ? "No cards to study" : "No cards found"}
                </h2>
                <p>
                  {cards.length === 0
                    ? "You don't have any cards yet. Add your first card in the All Cards tab."
                    : "Try changing your category or filters."}
                </p>

                <button
                  type="button"
                  className="pill-button"
                  onClick={() => setPage("all")}
                >
                  Go to All Cards
                </button>

                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setSelectedCategories([]);
                    setHideMastered(false);
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}

            <div className="divider" />

            <div className="pagination">
              <button
                type="button"
                className="pill-button page-arrow"
                disabled={cardIndex === 0}
                onClick={() => {
                  setCardIndex((index) => index - 1);
                  setShowAnswer(false);
                }}
              >
                ‹ Previous
              </button>

              <span>
                Card {filteredCards.length === 0 ? 0 : cardIndex + 1} of{" "}
                {filteredCards.length}
              </span>

              <button
                type="button"
                className="pill-button page-arrow"
                disabled={cardIndex >= filteredCards.length - 1}
                onClick={() => {
                  setCardIndex((index) => index + 1);
                  setShowAnswer(false);
                }}
              >
                Next ›
              </button>
            </div>
          </section>

          <Statistics
            total={cards.length}
            mastered={mastered}
            inProgress={inProgress}
            notStarted={notStarted}
          />
        </main>
      )}

      {page === "all" && (
        <main className="all-layout">
          <section className="panel create-panel">
            <h1>Create new card</h1>

            <form className="card-form" onSubmit={addCard}>
              <label>
                Question
                <input
                  value={newQuestion}
                  onChange={(event) => setNewQuestion(event.target.value)}
                  placeholder="e.g., What is the capital of France?"
                  required
                />
              </label>

              <label>
                Answer
                <textarea
                  value={newAnswer}
                  onChange={(event) => setNewAnswer(event.target.value)}
                  placeholder="e.g., Paris"
                  rows="4"
                  required
                />
              </label>

              <label>
                Category
                <input
                  value={newCategory}
                  onChange={(event) => setNewCategory(event.target.value)}
                  placeholder="e.g., Geography"
                  required
                />
              </label>

              <button
                type="submit"
                className="pill-button yellow create-button"
              >
                ＋ Create Card
              </button>
            </form>
          </section>

          <div className="all-controls">
            <div className="filters">
              <CategoryDropdown
                cards={cards}
                selectedCategories={selectedCategories}
                onChange={changeCategories}
              />

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={hideMastered}
                  onChange={(event) => changeHideMastered(event.target.checked)}
                />
                Hide Mastered
              </label>
            </div>

            <button
              type="button"
              className="pill-button shuffle-button"
              onClick={shuffleCards}
            >
              ⤨ Shuffle
            </button>
          </div>

          <section className="cards-section">
            <div className="cards-grid">
              {filteredCards.length > 0 ? (
                filteredCards.slice(0, visibleCount).map((card) => (
                  <CardItem
                    key={card.id}
                    card={card}
                    menuOpen={openMenuId === card.id}
                    onMenu={(id) =>
                      setOpenMenuId((current) => (current === id ? null : id))
                    }
                    onEdit={(item) => {
                      setEditingCard(item);
                      setOpenMenuId(null);
                    }}
                    onDelete={(item) => {
                      setDeletingCard(item);
                      setOpenMenuId(null);
                    }}
                  />
                ))
              ) : (
                <div className="all-empty-state">
                  <h2>No cards to display</h2>
                  <p>Create a new card or change your filters.</p>

                  <button
                    type="button"
                    className="pill-button"
                    onClick={() => {
                      setSelectedCategories([]);
                      setHideMastered(false);
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            {visibleCount < filteredCards.length && (
              <div className="load-more-container">
                <button
                  type="button"
                  className="pill-button"
                  onClick={() => setVisibleCount((count) => count + 12)}
                >
                  Load More
                </button>
              </div>
            )}
          </section>
        </main>
      )}

      {toast && (
        <div className="toast" role="status">
          <span>✓</span>
          {toast}
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
          >
            ×
          </button>
        </div>
      )}

      {editingCard && (
        <EditCardDialog
          card={editingCard}
          onClose={() => setEditingCard(null)}
          onSave={updateCard}
        />
      )}

      {deletingCard && (
        <DeleteCardDialog
          card={deletingCard}
          onClose={() => setDeletingCard(null)}
          onConfirm={confirmDelete}
        />
      )}

      <footer className="footer">A little progress every day adds up. ✦</footer>
    </div>
  );
}

export default App;
