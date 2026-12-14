import Image from "next/image";
import type { Template } from "tinacms";

const PANEL_IMAGE = {
  src: "/images/company/microsoft-solutions-partner-ai-apps-azure.png",
  width: 177,
  height: 150,
  alt: "Microsoft Solutions Partner - Cloud & AI Platforms, Specialist in AI Apps on Microsoft Azure",
};

const PANEL_TEXT =
  "We are a Solutions Partner for Cloud & AI Platforms, with the AI Apps on Microsoft Azure specialization.";

// `themed` renders it as a card for the light and dark themed pages; the
// default keeps the legacy grey box the other sidebars use.
const MicrosoftPanel = ({ themed = false }: { themed?: boolean }) => {
  if (themed) {
    return (
      <section className="flex h-full flex-col rounded-card border-0.75 border-stroke-weak bg-card p-6 md:p-7 dark:border-hairline">
        <p className="m-0 text-xs font-semibold uppercase tracking-widest text-brand">
          We ❤️ Microsoft
        </p>
        <h3 className="m-0 mt-3 p-0 text-xl font-semibold text-foreground">
          SSW is a Microsoft Solutions Partner!
        </h3>
        <p className="m-0 mt-2 text-sm leading-relaxed text-muted-foreground">
          {PANEL_TEXT}
        </p>
        {/* White in both themes: the badge artwork is drawn on white. */}
        <div className="mt-5 flex items-center justify-center rounded-lg bg-white p-4">
          <Image
            className="m-0 h-32 w-auto"
            {...PANEL_IMAGE}
            alt={PANEL_IMAGE.alt}
          />
        </div>
      </section>
    );
  }

  return (
    <>
      <h3>We ❤️ Microsoft</h3>
      <div className="border-2 bg-gray-100 px-4 py-2">
        <p>
          <strong>SSW is a Microsoft Solutions Partner!</strong>
        </p>
        <Image className="m-0" {...PANEL_IMAGE} alt={PANEL_IMAGE.alt} />
        <p>{PANEL_TEXT}</p>
      </div>
    </>
  );
};

export const microsoftPanelSchema: Template = {
  name: "MicrosoftPanel",
  label: "Microsoft Panel",
  // TODO - Workaround to satisfy compiler
  fields: [
    {
      type: "string",
      label: "No need to fill this in - placeholder field",
      name: "altText",
      required: false,
    },
  ],
};

export default MicrosoftPanel;
