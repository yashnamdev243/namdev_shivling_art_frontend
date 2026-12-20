import { useState } from "react";
import {
  Button, Collapse, Drawer, Form, Input, InputNumber, Progress, Select,
  Switch, Upload, message,
} from "antd";
import {
  CloudUploadOutlined, DeleteOutlined, FileImageOutlined,
  LinkOutlined, PictureOutlined, PlayCircleOutlined, SaveOutlined,
  SearchOutlined, UploadOutlined,
} from "@ant-design/icons";
import MediaPreview, { useObjectUrl } from "./MediaPreview";
import {
  errorMessage, getFileKind, IMAGE_ACCEPT, makeInitialValues, makeSlideFormData,
  MEDIA_ACCEPT, mediaSrc, validButtonLink, validateMedia,
} from "./heroSliderUtils";

const { Dragger } = Upload;
const { TextArea } = Input;

function Section({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-[#e8e2d7] bg-white p-4 sm:p-5">
      <div className="mb-4">
        <h3 className="m-0 text-[15px] font-semibold text-[#302a20]">{title}</h3>
        {description && <p className="mb-0 mt-1 text-xs text-[#827766]">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function UploadField({ title, file, existing, accept, disabled, onFile, onClear, poster = false }) {
  const displayName = file?.name || (existing ? "Current " + (poster ? "poster" : "media") : "");
  return (
    <div className="mb-4 last:mb-0">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-medium text-[#4b4235]">{title}</span>
        {(file || (existing && poster)) && (
          <Button type="text" danger disabled={disabled} size="small"
            icon={<DeleteOutlined />} onClick={onClear}>
            {file ? "Remove selection" : "Remove poster"}
          </Button>
        )}
      </div>
      <Dragger
        accept={accept}
        multiple={false}
        maxCount={1}
        disabled={disabled}
        showUploadList={false}
        beforeUpload={(chosen) => {
          onFile(chosen);
          return Upload.LIST_IGNORE;
        }}
        aria-label={title}
        className="hero-media-drop"
      >
        {displayName ? (
          <div className="flex min-w-0 items-center gap-3 p-3 text-left">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f1e9dc] text-[#9a743a]">
              {file && getFileKind(file) === "video" ? <PlayCircleOutlined /> : <FileImageOutlined />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="m-0 truncate text-sm font-semibold text-[#3b3022]" title={displayName}>{displayName}</p>
              <p className="m-0 mt-1 text-xs text-[#817462]">
                {file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : "Already uploaded"} · Click to replace
              </p>
            </div>
            <UploadOutlined className="shrink-0 text-[#a4814a]" />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 px-3 py-5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f1e9dc] text-lg text-[#9a743a]">
              {poster ? <PictureOutlined /> : <CloudUploadOutlined />}
            </span>
            <span className="font-semibold text-[#443727]">Drag & drop or browse files</span>
            <span className="text-xs text-[#817462]">
              {poster ? "JPG, PNG, WebP · up to 8 MB" : "JPG, PNG, WebP (8 MB) · MP4, WebM (35 MB)"}
            </span>
          </div>
        )}
      </Dragger>
    </div>
  );
}

export default function HeroSlideEditor({ slide, api, mediaOrigin, onClose, onSaved }) {
  const [form] = Form.useForm();
  const [messageApi, messageContext] = message.useMessage();
  const [media, setMedia] = useState(null);
  const [poster, setPoster] = useState(null);
  const [removePoster, setRemovePoster] = useState(false);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState(null);
  const mediaBlob = useObjectUrl(media);
  const posterBlob = useObjectUrl(poster);
  const isEditing = Boolean(slide);

  const currentType = media ? getFileKind(media) : slide?.mediaType;
  const currentSrc = media ? mediaBlob : mediaSrc(mediaOrigin, slide?.mediaUrl);
  // The API clears an old poster when replacing the primary media.
  const currentPoster = poster ? posterBlob
    : (!media && !removePoster ? mediaSrc(mediaOrigin, slide?.posterUrl) : "");
  const title = Form.useWatch("title", form);
  const productName = Form.useWatch("productName", form);
  const size = Form.useWatch("size", form);
  const description = Form.useWatch("description", form);
  const altText = Form.useWatch("altText", form);
  const buttonText = Form.useWatch("buttonText", form);
  const active = Form.useWatch("isActive", form);

  const selectFile = (file, posterOnly = false) => {
    const problem = validateMedia(file, posterOnly);
    if (problem) {
      messageApi.error(problem);
      return;
    }
    if (posterOnly) {
      setPoster(file);
      setRemovePoster(false);
    } else {
      setMedia(file);
      if (getFileKind(file) !== "video") {
        setPoster(null);
        setRemovePoster(false);
      }
    }
  };

  const clearMedia = () => {
    setMedia(null);
    setPoster(null);
    setRemovePoster(false);
  };

  const clearPoster = () => {
    setPoster(null);
    // Clearing a replacement restores the existing poster; explicitly removing
    // the existing poster is a separate action.
    setRemovePoster(!poster && Boolean(slide?.posterUrl && !media));
  };

  async function submit(values) {
    if (saving) return;
    if (!media && !isEditing) {
      messageApi.error("Upload an image or video to continue.");
      return;
    }
    if (poster && currentType !== "video") {
      messageApi.error("A poster can only be added to a video.");
      return;
    }

    setSaving(true);
    setProgress(null);
    try {
      const payload = makeSlideFormData(values, { media, poster, removePoster });
      const onProgress = event => {
        if (event.total) setProgress(Math.min(100, Math.round(event.loaded / event.total * 100)));
      };
      const response = isEditing
        ? await api.update(slide.id, payload, onProgress)
        : await api.create(payload, onProgress);
      onSaved(response.data, isEditing ? "Slide updated." : (values.isActive ? "Slide published." : "Draft saved."));
    } catch (error) {
      messageApi.error(errorMessage(error, "Unable to save the slide."));
    } finally {
      setSaving(false);
      setProgress(null);
    }
  }

  const seoItems = [{
    key: "seo",
    label: <span className="font-semibold text-[#443727]"><SearchOutlined className="mr-2 text-[#a4814a]" />SEO & accessibility</span>,
    forceRender: true,
    children: (
      <>
        <Form.Item name="altText" label="Image alt text" extra="Describe what is actually visible; avoid keyword stuffing.">
          <Input maxLength={250} placeholder="Narmadeshwar Shivling with Jaladhari" />
        </Form.Item>
        <Form.Item name="seoTitle" label="SEO title">
          <Input maxLength={160} showCount placeholder="Narmadeshwar Shivling for Home Puja" />
        </Form.Item>
        <Form.Item name="seoDescription" label="SEO description">
          <TextArea rows={3} maxLength={320} showCount placeholder="A short, descriptive summary" />
        </Form.Item>
        <Form.Item name="keywords" label="Keywords"
          rules={[{ validator: (_, value = []) => value.length > 15 || value.some(v => v.trim().length > 80)
            ? Promise.reject(new Error("Use up to 15 keywords, max 80 characters each.")) : Promise.resolve() }]}>
          <Select mode="tags" tokenSeparators={[","]} placeholder="Type a keyword and press Enter" />
        </Form.Item>
      </>
    ),
  }];

  return (
    <Drawer
      open
      width="min(1080px, 100vw)"
      onClose={() => !saving && onClose()}
      closable={!saving}
      keyboard={!saving}
      maskClosable={!saving}
      className="hero-editor-drawer"
      styles={{ body: { padding: 0, background: "#f8f6f0" }, footer: { padding: "14px 20px" } }}
      title={<div><div className="text-base font-semibold text-[#2f281e]">{isEditing ? "Edit hero slide" : "Upload hero media"}</div><div className="mt-0.5 text-xs font-normal text-[#8c806f]">Only the image or video is required.</div></div>}
      footer={
        <div>
          {saving && progress !== null && <div className="mb-2">
            <Progress percent={progress} size="small" strokeColor="#a4814a" />
            <span className="text-xs text-[#827766]">{progress < 100 ? "Uploading media…" : "Saving slide…"}</span>
          </div>}
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button onClick={onClose} disabled={saving}>Cancel</Button>
            <Button type="primary" icon={<SaveOutlined />} loading={saving}
              onClick={() => form.submit()}>
              {isEditing ? "Save changes" : active ? "Publish slide" : "Save draft"}
            </Button>
          </div>
        </div>
      }
    >
      {messageContext}
      <Form form={form} layout="vertical" requiredMark={false} disabled={saving}
        initialValues={makeInitialValues(slide)} onFinish={submit}
        onFinishFailed={() => messageApi.error("Please check the highlighted form fields.")}>
        <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:items-start">
          <div className="hero-editor-fields contents">
            <Section title="Media upload" description="Upload your best product photo or a short, compressed video.">
              <UploadField title="Image or video *" accept={MEDIA_ACCEPT} file={media}
                existing={Boolean(slide?.mediaUrl && !media)} disabled={saving} onFile={file => selectFile(file)} onClear={clearMedia} />
              {currentType === "video" && (
                <UploadField title="Video poster (optional)" poster accept={IMAGE_ACCEPT} file={poster}
                  existing={Boolean(!media && !removePoster && slide?.posterUrl)} disabled={saving}
                  onFile={file => selectFile(file, true)} onClear={clearPoster} />
              )}
            </Section>
            <Section title="Product details" description="All fields are optional. Leave blank for a media-only slide.">
              <Form.Item name="title" label="Slide headline">
                <Input maxLength={160} placeholder="Sacred Narmadeshwar Shivlings" />
              </Form.Item>
              <div className="grid gap-x-3 sm:grid-cols-2">
                <Form.Item name="productName" label="Product name">
                  <Input maxLength={160} placeholder="Narmadeshwar Shivling" />
                </Form.Item>
                <Form.Item name="size" label="Size">
                  <Input maxLength={80} placeholder="6 inch / Custom size" />
                </Form.Item>
              </div>
              <Form.Item className="!mb-0" name="description" label="Description">
                <TextArea rows={3} maxLength={2000} showCount placeholder="Write a short description of this media…" />
              </Form.Item>
            </Section>
            <Section title="Display settings">
              <div className="grid gap-x-3 sm:grid-cols-2">
                <Form.Item name="displayOrder" label="Display order" rules={[{ required: true, message: "Enter order." }, { type: "number", min: 0, max: 1000000, message: "Use 0 to 1,000,000." }]} extra="Lower numbers appear first.">
                  <InputNumber className="!w-full" min={0} max={1000000} precision={0} />
                </Form.Item>
                <Form.Item name="durationSeconds" label="Slide interval (seconds)" rules={[{ required: true, message: "Enter interval." }, { type: "number", min: 3, max: 30, message: "Use 3 to 30 seconds." }]}>
                  <InputNumber className="!w-full" min={3} max={30} step={0.5} precision={3} />
                </Form.Item>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e8e2d7] bg-[#faf8f3] p-3">
                <div>
                  <p className="m-0 text-sm font-semibold text-[#403528]">Publish on homepage</p>
                  <p className="m-0 mt-1 text-xs text-[#827766]">Turn off to keep this slide as a draft.</p>
                </div>
                <Form.Item name="isActive" valuePropName="checked" className="!mb-0">
                  <Switch aria-label="Publish on homepage" />
                </Form.Item>
              </div>
            </Section>
            <Section title="Call to action (optional)">
              <Form.Item name="buttonText" label="Button text">
                <Input maxLength={60} placeholder="Explore Collection" />
              </Form.Item>
              <Form.Item className="!mb-0" name="buttonLink" label="Internal link"
                rules={[{ validator: (_, value) => validButtonLink(value) ? Promise.resolve() : Promise.reject(new Error("Use an internal path, e.g. /products.")) }]}>
                <Input prefix={<LinkOutlined />} maxLength={500} placeholder="/products" />
              </Form.Item>
            </Section>
            <Collapse className="!rounded-2xl !border-[#e8e2d7] !bg-white" items={seoItems} />
          </div>

          <aside className="hero-editor-preview min-w-0 lg:sticky lg:top-4">
            <section className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <h3 className="m-0 text-sm font-semibold text-[#3d3325]">Live slide preview</h3>
                <span className="rounded-full bg-[#f3ede2] px-2.5 py-1 text-[11px] font-medium text-[#95754a]">16:9</span>
              </div>
              <div className="relative aspect-video overflow-hidden bg-[#30291f]">
                <MediaPreview src={currentSrc} poster={currentPoster} type={currentType}
                  alt={altText || productName || title || "Slide preview"} controls={currentType === "video"} />
                {(title || productName || size || description || buttonText) && (
                  <div className={`pointer-events-none absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-4 text-white sm:p-5 ${currentType === "video" ? "pb-12" : ""}`}>
                    <p className="m-0 line-clamp-2 text-xl font-semibold leading-tight text-white">{title || productName}</p>
                    {size && <p className="m-0 mt-1 text-xs font-medium text-[#efcf96]">{size}</p>}
                    {description && <p className="m-0 mt-1 line-clamp-2 text-xs text-white/90">{description}</p>}
                    {buttonText && <span className="mt-2 rounded-full bg-[#bd9355] px-3 py-1.5 text-xs font-semibold text-white">{buttonText}</span>}
                  </div>
                )}
              </div>
              <div className="p-4 text-xs leading-relaxed text-[#827766]">
                Preview of your selected media and optional content. The actual homepage layout depends on your existing Hero component.
              </div>
            </section>
            <div className="mt-3 rounded-2xl border border-[#e8e2d7] bg-[#f5efe3] p-4 text-xs leading-relaxed text-[#78674f]">
              <p className="m-0 mb-1 font-semibold text-[#513c24]">For faster homepage loading</p>
              WebP photos and 5–12 second compressed MP4 videos work best. Add a poster image for videos.
            </div>
          </aside>
        </div>
      </Form>
    </Drawer>
  );
}
