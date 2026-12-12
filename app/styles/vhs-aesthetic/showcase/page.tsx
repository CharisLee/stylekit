import dynamicImport from "next/dynamic";
export const dynamic = "force-static";

export const metadata = {
  title: "Coastal Video — VHS Aesthetic",
  description: "Browse six illustrated coastal tapes, adjust tracking and assemble a playable program of marked excerpts on an analogue deck.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => <div className="min-h-screen bg-[#100f14]" />,
});

export default function VhsAestheticShowcase() {
  return <ShowcaseContent />;
}
