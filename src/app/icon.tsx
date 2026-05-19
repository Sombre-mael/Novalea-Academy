import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 18,
          color: "white",
          fontSize: 34,
          fontWeight: 800,
          background:
            "linear-gradient(135deg, rgb(21, 102, 227) 0%, rgb(106, 163, 255) 100%)",
        }}
      >
        N
      </div>
    ),
    size,
  );
}
