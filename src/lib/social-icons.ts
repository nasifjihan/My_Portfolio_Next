import {
  FaFacebookF,
  FaGithub,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import type { IconType } from "react-icons";

export type SocialIcon = {
  icon: IconType;
  /** Brand colour used by the fixed social rail. */
  className: string;
};

/** Maps a social label (case-insensitive) to its icon and brand colour. */
const SOCIAL_ICONS: Record<string, SocialIcon> = {
  linkedin: { icon: FaLinkedinIn, className: "bg-blue-600" },
  github: { icon: FaGithub, className: "bg-[#333333]" },
  facebook: { icon: FaFacebookF, className: "bg-[#3b5998]" },
  email: { icon: HiOutlineMail, className: "bg-teal-700" },
  twitter: { icon: FaXTwitter, className: "bg-black" },
  x: { icon: FaXTwitter, className: "bg-black" },
  instagram: { icon: FaInstagram, className: "bg-[#E1306C]" },
  youtube: { icon: FaYoutube, className: "bg-[#FF0000]" },
};

const FALLBACK: SocialIcon = { icon: FaGlobe, className: "bg-[#333333]" };

export function resolveSocialIcon(label: string): SocialIcon {
  return SOCIAL_ICONS[label.trim().toLowerCase()] ?? FALLBACK;
}
