import { Mascot } from "@/components/mascot";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 text-center">
      <div className="flex flex-col items-center gap-3">
        <Mascot mood="sad" className="size-28" />
        <h1 className="text-3xl font-extrabold">Not here yet</h1>
        <p className="max-w-sm text-secondary-fg">This subject or page isn&apos;t ready. New subjects are added before each exam.</p>
        <ButtonLink href="/">All exams</ButtonLink>
      </div>
    </div>
  );
}
