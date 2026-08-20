import "./globals.css";

export const metadata = {
  title: "AI Image Enhancer",
  description: "AI image upscaling up to 8K",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}