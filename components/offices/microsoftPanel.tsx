import Image from "next/image";
import type { Template } from "tinacms";

const MicrosoftPanel = () => {
  return (
    <>
      <h3>We ❤️ Microsoft</h3>
      <div className="border-2 bg-gray-100 px-4 py-2">
        <p>
          <strong>SSW is a Microsoft Solutions Partner!</strong>
        </p>
        <Image
          className="m-0"
          src="/images/company/microsoft-solutions-partner-ai-apps-azure.png"
          width={177}
          height={150}
          alt="Microsoft Solutions Partner - Cloud & AI Platforms, Specialist in AI Apps on Microsoft Azure"
        />
        <p>
          We are a Solutions Partner for Cloud & AI Platforms, with the AI Apps
          on Microsoft Azure specialization.
        </p>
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
