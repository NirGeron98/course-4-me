import React from "react";
import { Toaster } from "sonner";
import { useTheme } from "../../utils/theme";

// Subscribes to the theme here rather than in App, so switching it does not
// re-render (and remount) the open page.
const ThemedToaster = () => {
  const { theme } = useTheme();

  return (
    <Toaster
      theme={theme}
      dir="rtl"
      position="top-center"
      richColors
      closeButton
      toastOptions={{ style: { fontFamily: "inherit" } }}
    />
  );
};

export default ThemedToaster;
