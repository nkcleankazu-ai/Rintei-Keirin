export default function Home() {
  const links = [
    { label: "無料予想", href: "/free" },
    { label: "有料予想", href: "/paid" },
    { label: "会員ページ", href: "/member" },
    { label: "ログイン・新規登録", href: "/login" },
  ];

  return (
    <main
      style={{
        width: "100%",
        minHeight: "100svh",
        background: "#080808",
        color: "#f5f0e5",
        padding: "8px",
      }}
    >
      <nav
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          width: "100%",
          margin: "0 auto 8px",
        }}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            style={{
              display: "block",
              width: "100%",
              textAlign: "center",
              padding: "15px 5px",
              background: "#17130c",
              border: "1px solid #d5ad55",
              color: "#d5ad55",
              textDecoration: "none",
              fontWeight: "bold",
              borderRadius: 5,
              fontSize: 14,
            }}
          >
            {link.label} →
          </a>
        ))}
      </nav>

      <div
        style={{
          width: "100%",
          height: "calc(100svh - 110px)",
          minHeight: 500,
          overflow: "hidden",
        }}
      >
        <iframe
          loading="eager"
          title="輪帝 RINTEI"
          src="https://www.canva.com/design/DAHbOQS6ULs/MGDS_umjaaIYtOdy5DnbYA/view?embed"
          allowFullScreen
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </div>
    </main>
  );
}
