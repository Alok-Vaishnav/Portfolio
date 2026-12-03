import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Head from "next/head";
import { useRouter } from "next/router";
import { Analytics } from "@vercel/analytics/react";
import "../styles/global.scss";

function handleExitComplete() {
  if (typeof window !== "undefined") {
    window.scrollTo({ top: 0 });
  }
}

function MyApp({ Component, pageProps }: any) {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const originalLog = console.log;
    console.log = (...args: unknown[]) => {
      const firstArg = args[0];
      if (typeof firstArg === "string" && firstArg.includes("Hover effect by Robin Delaporte")) {
        return;
      }
      originalLog(...args);
    };

    const handleContextMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("img")) {
        event.preventDefault();
      }
    };
    const handleDragStart = (event: DragEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("img")) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", handleDragStart);

    return () => {
      console.log = originalLog;
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return (
    <div>
      <Head>
        <link rel="icon" href="/Fav/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/Fav/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/Fav/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/Fav/apple-touch-icon.png" />
      </Head>
      <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
        <Component {...pageProps} key={router.route} />
        <Analytics />
      </AnimatePresence>
    </div>
  );
}

export default MyApp;
