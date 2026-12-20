import { useEffect, useState } from "react";
import { PictureOutlined, PlayCircleFilled } from "@ant-design/icons";

export function useObjectUrl(file) {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview({ file, url });
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return preview?.file === file ? preview.url : "";
}

export default function MediaPreview({ src, poster, type, alt = "", controls = false, className = "" }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src, poster, type]);
  return (
    <div className={`relative grid h-full w-full place-items-center overflow-hidden bg-[#eae5db] ${className}`}>
      {!src || failed ? (
        <div className="flex flex-col items-center justify-center gap-2 px-4 text-center text-[#958875]">
          <PictureOutlined className="text-3xl" />
          <span className="text-xs font-medium">{failed ? "Preview unavailable" : "Media preview"}</span>
        </div>
      ) : type === "video" ? (
        <>
          <video
            key={src}
            src={src}
            poster={poster || undefined}
            controls={controls}
            muted
            playsInline
            preload={controls || !poster ? "metadata" : "none"}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${controls ? "" : "pointer-events-none"}`}
            aria-label={alt || "Hero video"}
          />
          {!controls && (
            <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/10">
              <PlayCircleFilled className="text-3xl text-white drop-shadow-md" />
            </span>
          )}
        </>
      ) : (
        <img
          key={src}
          src={src}
          alt={alt}
          loading={controls ? "eager" : "lazy"}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
