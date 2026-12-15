import Link from "next/link";

export default function SiteHeader() {
  return (
    <header style={{ padding: "3px 10px 0" }}>
      <Link
        href="/"
        className="a-us"
        style={{ display: "block", background: "#fc9", padding: "10px", textDecoration: "none" }}
      >
        <span style={{ color: "#ff00a2", fontStyle: "italic", fontSize: "40px", fontWeight: "bold" }}>Dp</span>
        <span style={{ fontSize: "30px", fontWeight: "900", color: "#000" }}>BOSSX.NET</span>
      </Link>
    </header>
  );
}
