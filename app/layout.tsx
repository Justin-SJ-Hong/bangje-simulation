import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "화상병 의심 나무 알림 시뮬레이션",
  description: "과수화상병 조기 발견 흐름을 보여주는 모의 화면",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
