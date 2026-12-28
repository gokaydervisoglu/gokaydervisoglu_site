"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./karma.module.scss";

let hasInitialMounted = false;

export function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => hasInitialMounted);

  useEffect(() => {
    hasInitialMounted = true;
  }, []);

  return <div className={animate ? styles.pageEnter : styles.pageShell}>{children}</div>;
}
