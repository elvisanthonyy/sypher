import Image from "next/image";

interface IconProps {
  src: string;
  alt: string;
  size: number;
}

const Icon = ({ src, alt, size }: IconProps) => {
  return (
    <div>
      <Image src={src} alt={alt} width={size} height={size} />
    </div>
  );
};

export default Icon;
