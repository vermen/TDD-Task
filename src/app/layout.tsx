
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "React + TS + GitHub Tutorial",
  description: "Practice branches, PRs, CI while learning React/TS."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 20 }}>
        <header style={{ marginBottom: 16 }}>
          <h1>React + TypeScript + GitHub Workflow</h1>
          <nav>
            <a href="/" style={{ marginRight: 12 }}>Home</a>
            <a href="/data" style={{ marginRight: 12 }}>Data</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
