import { NotFoundState } from "@/shared/components/not-found-state";

export default function NotFoundPage() {
  return (
    <main
      id="icerik"
      tabIndex={-1}
      className="focus-visible:outline-ring flex flex-1 items-center justify-center px-4 py-16 focus-visible:outline-2 focus-visible:-outline-offset-2"
    >
      <NotFoundState title="Sayfa bulunamadı" description="Aradığınız sayfa mevcut değil." />
    </main>
  );
}
