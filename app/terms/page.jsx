import LegalPage from "@/components/ui/LegalPage";

export const metadata = { title: "Terms & conditions" };

export default function TermsPage() {
  return (
    <LegalPage
      title={<>Terms &amp; <em className="italic text-azure">conditions.</em></>}
      sections={[
        ["About this site", "This website is a demonstration of the DENTO brand experience. Products marked as demo listings are not currently available."],
        ["Pricing", "All prices shown are placeholders and may change before launch."],
        ["Orders", "No payment gateway is connected. Orders placed on this site are demonstrations only — no payment is taken and nothing is dispatched."],
        ["Product information", "Product details for DENTO Daily Care are taken from the product packaging. Always read the label and follow the directions for use."],
        ["Content", "Journal articles are general lifestyle information and do not constitute medical or dental advice."],
      ]}
    />
  );
}
