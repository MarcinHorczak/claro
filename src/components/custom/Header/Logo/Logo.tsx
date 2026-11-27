import Image from "next/image";
import Link from "next/link";
import { Paths } from "@utils/paths";

export const Logo = () => (
  <Link href={Paths.Home} className="brand" aria-label="CLARO — strona główna">
    <span className="brand-symbol">
      <Image
        src="/logo.svg"
        alt=""
        width={23}
        height={23}
        className="h-[23px] w-auto"
        priority
      />
    </span>
    <span>CLARO</span>
  </Link>
);
