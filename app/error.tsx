"use client";

import { useEffect } from "react";
import ErrorScreen from "@/components/ErrorScreen";
import { ArrowButton } from "@/components/ui";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorScreen
      code="500"
      label="Something went wrong"
      title="This page couldn’t load"
      text="An unexpected error stopped this page from loading. Please try again, or head back to the home page."
      actions={
        <>
          <ArrowButton type="button" onClick={reset} label="Try again" variant="accent" />
          <ArrowButton href="/" label="Back to home" variant="outline" />
        </>
      }
    />
  );
}
