import { Icon } from "@/components/blocksSubtemplates/tinaFormElements/icon";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { tinaField } from "tinacms/dist/react";

export function RecognitionBadge({ badge }) {
  return (
    <div
      data-tina-field={tinaField(badge, "label")}
      className="inline-flex min-h-9 items-center gap-2 rounded-full border-1 border-hairline bg-white px-4 py-2 text-sm text-foreground dark:border-white/5 dark:bg-sswCard dark:text-white"
    >
      {badge?.customImage?.imageSource ? (
        <span className="relative size-4 shrink-0">
          <Image
            src={badge.customImage.imageSource}
            alt={badge.customImage.altText ?? ""}
            fill
            sizes="16px"
            className="object-contain"
          />
        </span>
      ) : (
        badge?.icon && (
          <Icon
            data={{ name: badge.icon }}
            tinaField={tinaField(badge, "icon")}
            className="size-4 shrink-0 text-foreground dark:text-white"
          />
        )
      )}
      <span>{badge?.label}</span>
    </div>
  );
}

export function RecognitionBadgeRow({ badges, className = "" }) {
  const items = (badges ?? []).filter(Boolean);
  if (!items.length) return null;

  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {items.map((badge, index) => (
        <RecognitionBadge key={`recognition-badge-${index}`} badge={badge} />
      ))}
    </div>
  );
}
