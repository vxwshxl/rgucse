import { ogImage, OG_SIZE } from "@/lib/og";

export const alt = "rguCSE: theory exam prep for 5th semester CSE";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage();
}
