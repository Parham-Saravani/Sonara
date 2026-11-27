import { ReactNode } from "react";
import { View } from "react-native";

type PageHeaderProps = {
  children: ReactNode;
};
const PageHeader = ({ children }: PageHeaderProps) => {
  return (
    <View className="items-start w-full">{children}</View>
  );
};

export default PageHeader;
