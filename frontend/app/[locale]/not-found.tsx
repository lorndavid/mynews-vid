import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { homeHref } from "@/lib/links";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center sm:py-32">
      <p aria-hidden="true" className="font-serif text-[6rem] font-bold leading-none text-line-strong sm:text-[8rem]">
        404
      </p>
      <h1 className="text-h1 mt-6">មិនអាចរកឃើញអត្ថបទនេះទេ · We couldn&apos;t find that story.</h1>
      <p className="mt-3 max-w-md text-body text-muted">
        អត្ថបទនេះប្រហែលជាត្រូវបានផ្លាស់ទី ឬលែងមានទៀតហើយ។
        <br />
        The article may have moved or no longer exists.
      </p>
      <div className="mt-8">
        <Link href={homeHref("km")} className={buttonVariants({ variant: "primary", size: "lg" })}>
          ត្រឡប់ទៅទំព័រដើម · Back to Home
        </Link>
      </div>
    </Container>
  );
}
