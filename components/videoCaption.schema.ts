import type { TinaField } from "tinacms";

// The Caption and Duration fields rendered by <VideoCaption />. Field names are
// parameters so blocks with existing content keep their names.
export const videoCaptionFields = (
  captionName = "caption",
  durationName = "duration"
): TinaField[] => [
  {
    type: "string",
    label: "Caption",
    name: captionName,
    description:
      "Shows up under the video as 'Video: {{ YOUR_INPUT }} ({{ YOUR_DURATION }})'. No full stop at the end. See https://ssw.com.au/rules/add-useful-and-concise-figure-captions",
  },
  {
    type: "string",
    label: "Duration",
    name: durationName,
    description:
      "Shows only with a caption. For example 30 sec, 4 min, 1 hr or 1 hr 26 min. See https://ssw.com.au/rules/right-format-to-write-videos-time-length",
  },
];
