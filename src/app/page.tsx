"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setIsAdmin(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();

      setIsAdmin(data?.is_admin === true);
    }

    checkAdmin();

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange(() => checkAdmin());

    return () => subscription.unsubscribe();
  }, []);

  return (
    <main style={{
      position: "relative",
      width: "100%",
      minHeight: "100svh",
      background: "#080808",
      padding: 0,
      margin: 0,
    }}>
      <div style={{
        width: "100%",
        height: "100svh",
        minHeight: "100svh",
        overflow: "hidden",
      }}>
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

      {isAdmin && (
        <Link href="/admin" style={{
          position: "fixed",
          right: 14,
          bottom: "max(18px, env(safe-area-inset-bottom))",
          zIndex: 50,
          padding: "12px 18px",
          border: "1px solid #d5ad55",
          borderRadius: 8,
          background: "#080808",
          color: "#d5ad55",
          fontSize: 14,
          fontWeight: 700,
          textDecoration: "none",
        }}>
          管理人ページ
        </Link>
      )}
    </main>
  );
}
