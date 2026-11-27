import { ReactNode } from "react";

interface ContentContainerProps {
  children: ReactNode;
  bgColor?: string;
}

export const ContentContainer = ({
  children,
  bgColor = "",
}: ContentContainerProps) => (
  <div className={`flex w-full justify-center ${bgColor}`}>
    <div className="w-full max-w-[1218px]">{children}</div>
  </div>
);
