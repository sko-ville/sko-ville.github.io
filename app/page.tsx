import type { Metadata } from "next";
import { ShaderBackdrop } from "./ShaderBackdrop";

export const metadata: Metadata = {
  title: "Shader Gradient",
  description: "A moving shader gradient background.",
};

export default function Home() {
  return (
    <main className="site-shell">
      <ShaderBackdrop />
      <h1 className="sr-only">Shader Gradient</h1>
    </main>
  );
}
