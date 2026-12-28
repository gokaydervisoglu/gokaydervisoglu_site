export function NotFoundView() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        width: "100%",
        flex: 1,
        padding: "48px 16px 160px",
        color: "var(--k-fg)",
        fontFamily: "var(--font-body)",
      }}
    >
      <p
        style={{
          margin: "0 0 8px",
          fontSize: "clamp(3rem, 8vw, 5rem)",
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        404
      </p>
      <h1
        style={{
          margin: "0 0 16px",
          fontSize: "clamp(1.5rem, 4vw, 2rem)",
          fontWeight: 600,
          lineHeight: 1.2,
        }}
      >
        Page Not Found
      </h1>
      <p style={{ margin: 0, color: "var(--neutral-on-background-weak)", fontSize: "1rem" }}>
        The page you are looking for does not exist.
      </p>
    </section>
  );
}
