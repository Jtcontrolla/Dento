import LegalPage from "@/components/ui/LegalPage";

export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title={<>Privacy <em className="italic text-azure">policy.</em></>}
      sections={[
        ["What we collect", "This demonstration site does not send personal data to any server. Your bag is stored only in your browser’s local storage so it persists between visits."],
        ["Forms", "Newsletter, contact and checkout forms are frontend demonstrations. Submitted details stay in your browser session and are not transmitted or stored by DENTO."],
        ["Cookies", "No tracking or advertising cookies are used on this demonstration site."],
        ["Your choices", "You can clear your bag at any time from the bag page, or by clearing your browser’s site data."],
        ["Contact", "Questions about privacy can be sent to care@dento.example (placeholder address)."],
      ]}
    />
  );
}
