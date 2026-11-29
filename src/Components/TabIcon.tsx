import { View } from "react-native-css/components";
import React, { ReactNode } from "react";

type TabIconProps = {
  children: ReactNode;
  focused: boolean;
};
const TabIcon = ({ children, focused }: TabIconProps) => {
  return (
    <View
      className={`${focused ? "bg-accent-primary" : ""} w-12 h-12 items-center justify-center rounded-full`}
    >
      {children}
    </View>
  );
};

export default TabIcon;
