import { FACELIFT_TREATMENT, type TreatmentConfig } from "./treatments";

export const HOMEPAGE_TREATMENT: TreatmentConfig = {
  ...FACELIFT_TREATMENT,
  appointmentTypeId: "100387645",
  bookingPath: "/book/homepage",
};