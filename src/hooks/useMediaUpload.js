import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import uploadService from "../services/uploadService";
import { MAX_IMAGE_SIZE_MB, MAX_VIDEO_SIZE_MB } from "../config/constants";

function adjustActiveUploads(delta) {
  if (typeof window === "undefined") return;
  window.__ACTIVE_UPLOADS__ = Math.max(0, (window.__ACTIVE_UPLOADS__ || 0) + delta);
}

/**
 * Drives the reusable <MediaUploader /> component: validates file size,
 * uploads with progress, tracks active uploads for AutoUpdate safety,
 * and hands back the resulting filename/URL.
 */
export function useMediaUpload(kind = "image") {
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const upload = useCallback(
    async (file) => {
      const maxMb = kind === "video" ? MAX_VIDEO_SIZE_MB : MAX_IMAGE_SIZE_MB;
      if (file.size / (1024 * 1024) > maxMb) {
        toast.error(`File is too large. Max ${maxMb}MB allowed.`);
        return null;
      }

      setIsUploading(true);
      setProgress(0);
      adjustActiveUploads(1);
      try {
        const result =
          kind === "video"
            ? await uploadService.uploadVideo(file, setProgress)
            : await uploadService.uploadImage(file, setProgress);

        if (result?.image) {
          return {
            filename: result.image.replace(/^\/?uploads\//, ""),
          };
        }

        if (result?.video) {
          return {
            filename: result.video.replace(/^\/?uploads\//, ""),
          };
        }

        return result;
      } catch (err) {
        toast.error(err?.message || "Upload failed");
        return null;
      } finally {
        adjustActiveUploads(-1);
        setIsUploading(false);
      }
    },
    [kind],
  );

  return { upload, progress, isUploading };
}

export default useMediaUpload;
