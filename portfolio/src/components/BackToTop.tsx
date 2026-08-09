import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="btn btn-primary btn-sm fixed bottom-5 right-5 z-40 !h-11 !w-11 !rounded-full !p-0"
      aria-label="Back to top"
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}
