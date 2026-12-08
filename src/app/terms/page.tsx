import type { Metadata } from "next";
import Policy from "../policy";
export const metadata: Metadata = {
  title: "Terms information",
  description:
    "Terms and availability for the CashEarn private Android preview.",
  alternates: { canonical: "/terms" },
};
export default function Terms() {
  return (
    <Policy
      title="Terms information"
      intro="CashEarn is in private Android testing. Final customer terms will be published before public registration opens."
      sections={[
        {
          title: "Preview access",
          text: "This website illustrates the app with a demonstration account. Public registration, live earning campaigns and cash payouts are closed.",
        },
        {
          title: "Fees and rewards",
          text: "The private test flow includes a ₹5 test checkout. This website accepts no payments. Campaign eligibility, approved rewards, withdrawal conditions, fees and refunds will be set out in the published terms.",
        },
        {
          title: "Before public launch",
          text: "The full terms will explain account rules, task review decisions, service limits, disputes and how to contact support.",
        },
      ]}
    />
  );
}
