import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

export function OgFrame({
  title,
  kicker,
}: {
  title: string;
  kicker?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#F6F1E4",
        color: "#161412",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          width: 280,
          height: "100%",
          background: "#0A120E",
          display: "flex",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 36,
            width: 8,
            height: 8,
            background: "#9DFFB0",
            borderRadius: 8,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 140,
            left: 90,
            width: 8,
            height: 8,
            background: "#9DFFB0",
            borderRadius: 8,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 70,
            width: 10,
            height: 10,
            background: "#CBB6F4",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 130,
            width: 8,
            height: 8,
            background: "#9DFFB0",
            borderRadius: 8,
          }}
        />
        <div
          style={{
            width: 18,
            height: "100%",
            marginLeft: "auto",
            background: "#CBB6F4",
          }}
        />
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontFamily: "ui-monospace, monospace",
            letterSpacing: "0.12em",
            color: "#5C574C",
          }}
        >
          {(kicker ?? site.name).toUpperCase()}
        </div>
        <div
          style={{
            fontSize: title.length > 70 ? 44 : 54,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            maxWidth: 760,
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
}
