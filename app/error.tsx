"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

interface ErrorPageProps {
  // Next.js 16: Client Component'te fırlatılan değer `Error` olmayabilir.
  readonly error: unknown;
  readonly retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="icerik"
      tabIndex={-1}
      className="focus-visible:outline-ring flex flex-1 items-center justify-center px-4 py-16 focus-visible:outline-2 focus-visible:-outline-offset-2"
    >
      <Empty className="min-h-72 gap-6">
        <EmptyHeader role="alert">
          <EmptyMedia variant="icon" className="size-11">
            <TriangleAlert aria-hidden="true" className="size-5" />
          </EmptyMedia>
          <EmptyTitle className="text-2xl font-semibold sm:text-3xl">
            <h1>Bir şeyler ters gitti</h1>
          </EmptyTitle>
          <EmptyDescription>
            Sayfa yüklenirken bir hata oluştu. Lütfen tekrar deneyin.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button onClick={retry} className="h-11 px-4">
            <RotateCcw aria-hidden="true" />
            Tekrar dene
          </Button>
        </EmptyContent>
      </Empty>
    </main>
  );
}
