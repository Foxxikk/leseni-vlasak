import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Nezávazná poptávka" };

export default function Poptavka() {
  return (
    <>
      <PageHeader
        title="Nezávazná poptávka"
        subtitle="Vyplňte formulář a ozveme se vám obratem s cenovou nabídkou. Poptávka je zdarma a nezávazná."
      />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <Suspense fallback={<div>Načítám formulář…</div>}>
          <InquiryForm />
        </Suspense>
      </section>
    </>
  );
}
