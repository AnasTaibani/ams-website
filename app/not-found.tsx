import Link from "next/link";
import { Container } from "@/components/ui/layout";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container className="text-center">
        <h1 className="text-[40px] font-extrabold">Page not found</h1>
        <p className="mt-3 text-[17px] text-mute">The page you're looking for doesn't exist or has moved.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-sun px-6 py-3 font-semibold text-night">Back to home</Link>
      </Container>
    </section>
  );
}
