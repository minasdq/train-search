import type { StaticImageData } from "next/image";

type IconProps = {
  icon: StaticImageData;
  className: string;
};

const Icon = ({ icon, className }: IconProps) => (
  <span
    aria-hidden="true"
    className={`inline-block bg-current ${className}`}
    style={{
      maskImage: `url("${icon.src}")`,
      WebkitMaskImage: `url("${icon.src}")`,
      maskRepeat: "no-repeat",
      WebkitMaskRepeat: "no-repeat",
      maskPosition: "center",
      WebkitMaskPosition: "center",
      maskSize: "contain",
      WebkitMaskSize: "contain",
      maskMode: "alpha",
    }}
  />
);

export default Icon;
