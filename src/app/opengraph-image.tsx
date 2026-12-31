import { ImageResponse } from "next/og";

export const alt = "Khanifan's Portfolio";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    padding: "0 90px",
                    background: "#141b33",
                    fontFamily: "Arial, sans-serif",
                }}
            >
                <div style={{ fontSize: 84, fontWeight: 700, color: "#ffffff", letterSpacing: "-3px" }}>
                    I build AI. Then I check if it lies.
                </div>
                <div style={{ marginTop: 24, fontSize: 36, fontWeight: 500, color: "#ffb45e" }}>Khanifan, AI programmer</div>
                <div style={{ position: "absolute", bottom: 56, left: 90, fontSize: 24, color: "#ffb45e" }}>
                    khanifan.my.id
                </div>
            </div>
        ),
        size
    );
}
