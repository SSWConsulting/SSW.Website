import { getTikTokVideoId } from "@/components/embeds/tiktokEmbed";
import { VideoModal } from "@/components/videoModal";
import { cn } from "@/lib/utils";
import { tinaField } from "tinacms/dist/react";

// Office-page versions of the VideoEmbed and TikTokEmbed blocks. The shared
// components are left as they are, so only the office pages get this style:
// the video card from the product template, with the site's figure caption
// rule under it, bold, left-aligned and in the form "Video: {caption} ({duration})".

type OfficeVideoData = {
  url?: string | null;
  caption?: string | null;
  duration?: string | null;
};

const VideoCaption = ({ data }: { data: OfficeVideoData }) =>
  data.caption ? (
    <figcaption
      data-tina-field={tinaField(data, "caption")}
      className="mt-4 text-left font-bold text-foreground"
    >
      Video: {data.caption}
      {data.duration && <> ({data.duration})</>}
    </figcaption>
  ) : null;

const videoFrame =
  "relative overflow-hidden rounded-card border-0.75 border-hairline";

export const OfficeVideo = (data: OfficeVideoData) => {
  if (!data?.url) return null;

  return (
    <figure className="m-0 not-first:mt-8">
      <div data-tina-field={tinaField(data, "url")} className={videoFrame}>
        <VideoModal url={data.url} roundedEdges={false} />

        {data.duration && (
          <span
            data-tina-field={tinaField(data, "duration")}
            className="pointer-events-none absolute bottom-4 right-4 rounded-control bg-black/70 px-2 py-1 font-mono text-sm text-white"
          >
            {data.duration}
          </span>
        )}
      </div>
      <VideoCaption data={data} />
    </figure>
  );
};

// TikTok's portrait player, centred on a dark band the full width of the
// column, so its caption lines up with the YouTube videos beside it.
export const OfficeTikTok = (data: OfficeVideoData) => {
  const videoId = getTikTokVideoId(data?.url ?? undefined);
  if (!videoId) return null;

  return (
    <figure className="m-0 not-first:mt-8">
      <div
        data-tina-field={tinaField(data, "url")}
        className={cn(videoFrame, "flex justify-center bg-black")}
      >
        <iframe
          className="aspect-9/16 w-full max-w-tiktok"
          src={`https://www.tiktok.com/player/v1/${videoId}?description=1&music_info=1&rel=0`}
          title={
            data.caption ? `TikTok video: ${data.caption}` : "TikTok video"
          }
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
          loading="lazy"
        />
      </div>
      <VideoCaption data={data} />
    </figure>
  );
};
