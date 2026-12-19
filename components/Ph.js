import Image from "next/image";

// Cropped photo frame. ratio: r-169 | r-43 | r-45 | r-34 | r-11 | r-21
export default function Ph({ src, alt = "", ratio = "r-43", sizes = "(max-width: 900px) 100vw, 60vw", zoom = true, priority = false, pos }) {
  return (
    <div className={`ph ${ratio} ${zoom ? "zoom" : ""}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={pos ? { objectPosition: pos } : undefined} />
    </div>
  );
}
