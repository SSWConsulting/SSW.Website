import type { TinaField } from "tinacms";
import { optimizedImageSchema } from "../../../../tina/collections/shared-fields";
import { IconPickerInput } from "../../../blocksSubtemplates/tinaFormElements/iconSelector";

// A list of small pill badges (e.g. partner accreditations), rendered by
// <RecognitionBadge />. Shared by the v3 Video Feature, v3 Hero and
// Image Text Block.
export const recognitionBadgesField = (
  name: string,
  label: string,
  description: string
): TinaField => ({
  type: "object",
  label,
  name,
  list: true,
  description,
  ui: {
    itemProps: (item) => ({ label: item?.label ?? "Badge" }),
    defaultItem: { label: "Recognition badge" },
  },
  fields: [
    { type: "string", label: "Label", name: "label" },
    // @ts-expect-error - Tina 3.8.x: custom ui.component type no longer matches Field
    {
      type: "string",
      label: "Icon",
      name: "icon",
      description: "Optional icon name from the shared icon picker.",
      ui: {
        component: IconPickerInput,
      },
    },
    {
      type: "object",
      label: "Custom Image",
      name: "customImage",
      fields: [
        { type: "string", label: "Alt Text", name: "altText" },
        // @ts-expect-error - optimizedImageSchema's field types aren't recognised
        ...optimizedImageSchema(
          "Optional badge image shown instead of an icon."
        ),
      ],
    },
  ],
});
