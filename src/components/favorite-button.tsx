"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/hooks/use-calculator-prefs";

export function FavoriteButton({
  slug,
  title,
  size = "icon",
  className,
}: {
  slug: string;
  title?: string;
  size?: "icon" | "sm";
  className?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(slug);

  return (
    <Button
      type="button"
      variant={size === "sm" ? "outline" : "ghost"}
      size={size}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      className={cn("gap-1.5", className)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(slug);
        toast.success(
          active
            ? `Removed${title ? ` ${title}` : ""} from favorites`
            : `Added${title ? ` ${title}` : ""} to favorites`,
        );
      }}
    >
      <Icon
        name="Star"
        className={cn(
          "size-4 transition-colors",
          active && "fill-amber-400 text-amber-400",
        )}
      />
      {size === "sm" && (active ? "Favorited" : "Favorite")}
    </Button>
  );
}
