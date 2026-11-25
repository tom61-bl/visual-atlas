export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", background: "#F2EEE2", color: "#20211E" }}>
      <div style={{ textAlign: "center", maxWidth: 420 }}>
        <p style={{ letterSpacing: "0.14em", fontSize: "0.8rem", opacity: 0.7 }}>404 / NOT FOUND</p>
        <h1 style={{ margin: "0.5rem 0" }}>页面未找到</h1>
        <p style={{ opacity: 0.8, lineHeight: 1.6 }}>你要找的色彩观察页不存在，或已被移动。</p>
        <a href="/" style={{ display: "inline-block", marginTop: "1rem", padding: "0.5rem 1rem", border: "1px solid currentColor", borderRadius: 6, color: "inherit", textDecoration: "none" }}>
          返回好色之徒首页
        </a>
      </div>
    </div>
  );
}
