import dynamicImport from "next/dynamic";
export const dynamic = "force-static";


export const metadata = {
  title: "Victorian Botanical Showcase",
  description:
    "Study six botanical engravings, compare details under the loupe, follow the seasons and keep a specimen label from The Glasshouse Flora.",
};

const ShowcaseContent = dynamicImport(() => import("./_content"), {
  loading: () => <div className="min-h-screen bg-[#faf5ef]" />,
});

export default function Page() {
  return <ShowcaseContent />;
}
