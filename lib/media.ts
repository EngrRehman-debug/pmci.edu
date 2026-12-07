import media from "@/content/media.json";

/** Intrinsic size + alt of a local image from the media manifest (content/media.json). */
export function mediaInfo(src: string): { width: number; height: number; alt: string } | undefined {
  return (media as Record<string, { width: number; height: number; alt: string }>)[src];
}
