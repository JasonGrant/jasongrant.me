// The deck's not-found slide (feature 012): an address under a deck the visitor has unlocked, but
// naming no slide of it. Rendered inside the stage, as a slide.
export function DeckNotFound() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 40,
        padding: "112px 128px",
        background: "#15120d",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-dm-mono), monospace",
          fontSize: 24,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: "#908a7b",
        }}
      >
        Not in this deck
      </p>
      <h1
        style={{
          fontFamily: "var(--font-petrona), Georgia, serif",
          fontSize: 88,
          fontWeight: 500,
          color: "#ece3cf",
        }}
      >
        That slide isn't in this deck
      </h1>
      <p style={{ fontSize: 32, color: "#a39c8b" }}>
        <a href="." style={{ color: "#5ecbcb" }}>
          Go to the first slide
        </a>
      </p>
    </section>
  );
}
