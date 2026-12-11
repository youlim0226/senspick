"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackPageView } from "@/lib/analytics";

/** 경로가 바뀔 때마다 페이지뷰를 보낸다. 화면에는 아무것도 그리지 않는다. */
export default function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);
  return null;
}
