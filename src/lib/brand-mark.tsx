import { site } from "./site";

/** The "D." monogram used for the favicon and touch icons. */
export function BrandMark({ size }: { size: number }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: site.colors.accent,
        color: site.colors.ice,
        fontFamily: "Bodoni Moda",
        fontStyle: "italic",
        fontSize: size * 0.72,
        lineHeight: 1,
        paddingBottom: size * 0.06,
      }}
    >
      D
      <span
        style={{
          width: size * 0.11,
          height: size * 0.11,
          borderRadius: size,
          background: site.colors.white,
          marginLeft: size * 0.02,
          marginTop: size * 0.34,
        }}
      />
    </div>
  );
}
