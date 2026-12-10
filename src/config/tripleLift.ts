import { FACELIFT_TREATMENT, type TreatmentConfig } from "./treatments";
import { DEFAULT_CLIENT_REVIEWS } from "./clientReviews";

const TRIPLE_LIFT_LABEL = "Triple Lift Facial";

/** Swap every facelift treatment name variant for the Triple Lift Facial name. */
function rename(text: string): string {
  return text
    .replace(/(?:Our|our) Non[- ]Surgical (?:Face Lift|Facelift) (?:T|t)reatment/g, (m) => `${m.slice(0, 3)} ${TRIPLE_LIFT_LABEL}`)
    .replace(/the facelift facial/gi, `the ${TRIPLE_LIFT_LABEL}`)
    .replace(/A non surgical face lift/gi, `The ${TRIPLE_LIFT_LABEL}`);
}

// Triple Lift Facial - duplicate of the homepage with its own name, appointment type and booking page
export const TRIPLE_LIFT_TREATMENT: TreatmentConfig = {
  ...FACELIFT_TREATMENT,
  slug: "triple-lift",
  label: TRIPLE_LIFT_LABEL,
  heroLabel: "With Triple Lift Facial Treatment",
  heroTitle: { line1: "Triple", highlight: "Lift", line2: "Facial" },
  appointmentTypeId: "101411119",
  technologyDescription: FACELIFT_TREATMENT.technologyDescription.map(rename),
  faqs: FACELIFT_TREATMENT.faqs.map((faq) => ({ question: rename(faq.question), answer: rename(faq.answer) })),
  clientReviews: DEFAULT_CLIENT_REVIEWS.map((review) => ({ ...review, review: rename(review.review) })),
};
