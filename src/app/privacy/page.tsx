import type { Metadata } from "next";
import Policy from "../policy";
export const metadata: Metadata = {
  title: "Privacy information",
  description:
    "How CashEarn handles information during private Android testing and how testers can request help or deletion.",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <Policy
      title="Privacy information"
      intro="This notice describes the website and the private Android test. CashEarn is intended for adults aged 18 and over."
      sections={[
        {
          title: "Visiting this website",
          text: "You can explore the demo screens and download the launch calendar without signing in or giving us your contact details. The website is hosted on Vercel.",
        },
        {
          title: "Creating a test account",
          text: "CashEarn uses Supabase for authentication, account records and private storage. Account records include your name, date of birth, email, phone number, member ID and verification status. MSG91 processes the contact details used to deliver verification codes.",
        },
        {
          title: "Photo, device and network checks",
          text: "With camera permission, registration captures a face photo and saves it in private storage accessible to authorized backend operators. Android handles fingerprint or device unlock on the phone. When enabled, the network check sends your connection IP address to ipapi.is to check for VPNs and proxies.",
        },
        {
          title: "Tasks, rewards and payments",
          text: "CashEarn stores submitted task references, reviews, referral relationships, rewards, withdrawal amounts, UPI IDs and payment references. The app uses these records to track activity and resolve disputes. Razorpay processes checkout details. Enter verification codes and payment details only in the relevant verification or checkout screen.",
        },
        {
          title: "Correction or deletion",
          text: "Signed-in testers can open Help & legal in the app to submit a privacy or deletion request. Choose “Privacy or data correction” or “Delete my account”, then check “Your requests” for a reply. The reference confirms receipt. Deletion requires review, including any pending transactions.",
        },
        {
          title: "Retention and public launch",
          text: "The operator still needs to confirm retention periods, backup expiry, provider deletion procedures and a support route accessible outside the app. The public policy will be updated before registration opens.",
        },
      ]}
    />
  );
}
