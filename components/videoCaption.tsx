import { cn } from "@/lib/utils";

type VideoCaptionProps = {
  caption?: string;
  duration?: string;
  className?: string;
  tinaField?: string;
};

// The one place that renders a video's caption, as "Video: <caption> (<duration>)".
// See https://ssw.com.au/rules/add-useful-and-concise-figure-captions
export const VideoCaption = ({
  caption,
  duration,
  className,
  tinaField,
}: VideoCaptionProps) => {
  if (!caption) return null;

  return (
    <figcaption
      className={cn("mt-2 font-bold text-inherit", className)}
      data-tina-field={tinaField}
    >
      Video: {caption} {duration && <>({duration})</>}
    </figcaption>
  );
};
