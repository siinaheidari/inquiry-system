

import "./globals.css";
import CombineProvider from "@/providers/combine";
import localFont from "next/font/local";


const vazirFont = localFont({
    src: [
        {
            path: "../assets/fonts/vazir/Vazir-FD.ttf",
            weight: "400"
        },
        {
            path: "../assets/fonts/vazir/Vazir-Medium-FD.ttf",
            weight: "500"
        },
        {
            path: "../assets/fonts/vazir/Vazir-Bold-FD.ttf",
            weight: "700"
        }
    ],
    variable: "--vazir"
});


export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;


}>) {
    return (
        <html lang={"fa"} dir={"rtl"} className={vazirFont?.variable + " " }>
        <body
            className={` antialiased`}
        >
        <CombineProvider>
            {children}
        </CombineProvider>

        </body>
        </html>
    );
}
