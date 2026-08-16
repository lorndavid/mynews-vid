"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Report the error once to the console for debugging; the UI stays calm.
    console.error(error);
  }, [error]);

  return (
    <Container className="flex flex-col items-center py-24 text-center sm:py-32">
      <h1 className="text-h1">មានបញ្ហាអ្វីមួយកើតឡើង</h1>
      <p className="mt-2 text-body text-muted">Something went wrong · សូមសាកល្បងម្តងទៀតនៅពេលក្រោយ។</p>
      <Button variant="primary" size="lg" className="mt-8" onClick={reset}>
        ព្យាយាមម្តងទៀត
      </Button>
    </Container>
  );
}
