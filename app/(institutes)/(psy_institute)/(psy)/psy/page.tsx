import {
  PsyApproach,
  PsyClosingCta,
  PsyHero,
  PsyHow,
  PsyNewsSlider,
  PsyServices,
} from "@/app/(institutes)/(psy_institute)/(psy)/_components/landing";

export const metadata = {
  title: "مرکز مشاوره شناخت",
  description:
    "شناخت؛ از کشف درون تا روشنای روان — مشاوره، نوبت‌دهی، آزمون‌های روان‌سنجی و پورتال مراجعان.",
};

export default function PsyLandingPage() {
  return (
    <>
      <PsyHero />
      <PsyNewsSlider />
      <PsyApproach />
      <PsyServices />
      <PsyHow />
      <PsyClosingCta />
    </>
  );
}
