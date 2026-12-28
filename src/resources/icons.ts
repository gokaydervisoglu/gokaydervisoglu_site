import { IconType } from "react-icons";

import {
  HiArrowRight,
  HiEnvelope,
  HiOutlineArrowPath,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineLink,
  HiOutlineRocketLaunch,
  HiOutlineTrophy,
} from "react-icons/hi2";

import {
  PiBookBookmarkDuotone,
  PiGridFourDuotone,
  PiHouseDuotone,
  PiImageDuotone,
  PiUserCircleDuotone,
} from "react-icons/pi";

import { FaGithub, FaLinkedin, FaX, FaXTwitter } from "react-icons/fa6";

export const iconLibrary: Record<string, IconType> = {
  home: PiHouseDuotone,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  gallery: PiImageDuotone,
  email: HiEnvelope,
  github: FaGithub,
  linkedin: FaLinkedin,
  openLink: HiOutlineLink,
  rocket: HiOutlineRocketLaunch,
  globe: HiOutlineGlobeAsiaAustralia,
  document: HiOutlineDocument,
  award: HiOutlineTrophy,
  recurrent: HiOutlineArrowPath,
  arrowRight: HiArrowRight,
  x: FaX,
  twitter: FaXTwitter,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
