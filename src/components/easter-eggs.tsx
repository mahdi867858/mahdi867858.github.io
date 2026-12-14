"use client";
import { useDevToolsOpen } from "@/hooks/use-devtools-open";
import React, { useEffect } from "react";
import NyanCat from "./nyan-cat";

const EasterEggs = () => {
  const { isDevToolsOpen } = useDevToolsOpen();
  useEffect(() => {
    if (!isDevToolsOpen) return;
    if (typeof console !== "undefined") {
      console.clear();
      console.log(
        "%cWhoa, look at you!\n" +
          "You seem to have discovered the secret console!\n" +
          "Want to see some magic?\n" +
          "Just type %cmahdi%c and hit enter!",
        "color: #FFD700; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:20px",
        "color: #00FF00; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:20px",
        "color: #FFD700; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;"
      );

      ["mahdi", "Mahdi", "MAHDI"].forEach((name) => {
        // @ts-ignore
        if (Object.hasOwn(window, name)) return;
        Object.defineProperty(window, name, {
          get() {
            console.log(
              "%c✨ Welcome to Mumshad Chowdhury Mahdi's 3D Portfolio! ✨\n\n" +
                "Exploring the DevTools layer? Press 'n' on the page to launch Nyan Cat across the cosmos!",
              "color: #FF4500; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:10px"
            );
            return "";
          },
        });
      });
    }
  }, [isDevToolsOpen]);

  return <NyanCat />;
};

export default EasterEggs;
