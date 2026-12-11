import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        backgroundColor: "#12100e",
        color: "#f3eae0",
      }}
    >
      <p className="eyebrow eyebrow-center">
        <span className="eyebrow-rule" />
        <span>404</span>
        <span className="eyebrow-rule" />
      </p>
      <h1 className="section-title" style={{ marginBottom: "16px" }}>
        Page Not Found
      </h1>
      <p style={{ color: "#b8aca0", marginBottom: "28px", maxWidth: "420px" }}>
        The page you are looking for does not exist at Newa Khaja Restaurant.
      </p>
      <Link href="/" className="btn btn-burgundy-pill">
        Back to Home
      </Link>
    </main>
  );
}

