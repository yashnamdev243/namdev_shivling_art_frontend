import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert, Button, ConfigProvider, Empty, Input, Pagination, Popconfirm,
  Segmented, Skeleton, Switch, Tooltip, message,
} from "antd";
import {
  ClockCircleOutlined, DeleteOutlined, EditOutlined, VideoCameraOutlined,
  PictureOutlined, PlusOutlined, ReloadOutlined, SwapOutlined,
} from "@ant-design/icons";
import { createHeroSliderApi } from "./heroSliderApi";
import { errorMessage, mediaSrc } from "./heroSliderUtils";
import HeroSlideEditor from "./HeroSlideEditor";
import MediaPreview from "./MediaPreview";
import "./hero-slider-admin.css";

const PAGE_SIZE = 12;

function SlideCard({ slide, mediaOrigin, busy, locked, onEdit, onToggle, onDelete }) {
  const title = slide.title || slide.productName || "Untitled slide";
  const isVideo = slide.mediaType === "video";
  const alt = slide.altText || slide.productName || slide.title || "";
  const poster = mediaSrc(mediaOrigin, slide.posterUrl);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#e9e2d7] bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-video overflow-hidden">
        <MediaPreview src={mediaSrc(mediaOrigin, slide.mediaUrl)} type={slide.mediaType} poster={poster} alt={alt} controls={isVideo} />
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-black/60 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          {isVideo ? <VideoCameraOutlined /> : <PictureOutlined />}
          {isVideo ? "Video" : "Image"}
        </div>
        <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm ${slide.isActive ? "bg-[#e5f7e9] text-[#247746]" : "bg-[#f7efe1] text-[#8a693e]"}`}>
          {slide.isActive ? "Published" : "Draft"}
        </span>
      </div>
      <div className="p-4">
        <h3 className="m-0 truncate text-[15px] font-semibold text-[#342a1d]" title={title}>{title}</h3>
        {slide.title && slide.productName && slide.title !== slide.productName && (
          <p className="m-0 mt-1 truncate text-xs text-[#796e5e]">{slide.productName}</p>
        )}
        {slide.size && <p className="m-0 mt-1 truncate text-xs text-[#796e5e]">Size: {slide.size}</p>}
        {slide.description && <p className="m-0 mt-2 line-clamp-2 break-words text-xs leading-relaxed text-[#796e5e]">{slide.description}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#827766]">
          <span className="rounded-lg bg-[#f6f2e9] px-2 py-1"><SwapOutlined className="mr-1" />Order {slide.displayOrder}</span>
          <span className="rounded-lg bg-[#f6f2e9] px-2 py-1"><ClockCircleOutlined className="mr-1" />{slide.durationMs / 1000}s</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#eee9df] pt-3">
          <div className="flex items-center gap-2">
            <Switch size="small" checked={Boolean(slide.isActive)} loading={busy}
              disabled={locked} onChange={checked => onToggle(slide, checked)}
              aria-label={`Publish ${title}`} />
            <span className="text-xs text-[#796e5e]">Live</span>
          </div>
          <div className="flex items-center gap-1">
            <Button type="text" disabled={locked} icon={<EditOutlined />} onClick={() => onEdit(slide)}>Edit</Button>
            <Popconfirm title="Delete this slide?" description="The slide and its uploaded files will be removed."
              okText="Delete" cancelText="Cancel" okButtonProps={{ danger: true }}
              onConfirm={() => onDelete(slide)} disabled={locked}>
              <Button type="text" danger icon={<DeleteOutlined />} disabled={locked} aria-label={`Delete ${title}`} />
            </Popconfirm>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HeroSliderAdmin({ client, mediaOrigin = "", endpoint = "/admin/hero-slides", onSlidesChanged }) {
  const api = useMemo(() => createHeroSliderApi(client, endpoint), [client, endpoint]);
  const [messageApi, messageContext] = message.useMessage();
  const [query, setQuery] = useState({ page: 1, search: "", status: "all" });
  const [searchText, setSearchText] = useState("");
  const [revision, setRevision] = useState(0);
  const [slides, setSlides] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [editor, setEditor] = useState(null);

  const refresh = useCallback(() => setRevision(value => value + 1), []);
  const notifyChanged = useCallback(() => {
    // Optional hook for invalidating your public hero React Query cache.
    try { onSlidesChanged?.(); } catch (err) { console.error("Slide cache refresh failed", err); }
  }, [onSlidesChanged]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    api.list({ ...query, limit: PAGE_SIZE, signal: controller.signal })
      .then(result => {
        if (controller.signal.aborted) return;
        const records = Array.isArray(result.data) ? result.data : [];
        const count = result.pagination?.total ?? records.length;
        const lastPage = Math.max(1, Math.ceil(count / PAGE_SIZE));
        if (query.page > lastPage) {
          setQuery(current => ({ ...current, page: lastPage }));
          return;
        }
        setSlides(records);
        setTotal(count);
      })
      .catch(err => {
        if (!controller.signal.aborted) {
          setError(errorMessage(err, "Unable to load slides. Check your connection and admin access."));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [api, query, revision]);

  async function toggleSlide(slide, active) {
    if (busyId !== null) return;
    setBusyId(slide.id);
    try {
      await api.setActive(slide.id, active);
      messageApi.success(active ? "Slide published." : "Slide moved to draft.");
      refresh();
      notifyChanged();
    } catch (err) {
      messageApi.error(errorMessage(err, "Unable to change the slide status."));
    } finally {
      setBusyId(null);
    }
  }

  async function removeSlide(slide) {
    if (busyId !== null) return;
    setBusyId(slide.id);
    try {
      await api.remove(slide.id);
      messageApi.success("Slide deleted.");
      refresh();
      notifyChanged();
    } catch (err) {
      messageApi.error(errorMessage(err, "Unable to delete the slide."));
    } finally {
      setBusyId(null);
    }
  }

  const openNew = () => setEditor({ slide: null });
  const filterStatus = status => setQuery(current => ({ ...current, status, page: 1 }));
  const searchSlides = value => {
    setSearchText(value);
    setQuery(current => ({ ...current, search: value.trim(), page: 1 }));
  };
  const clearFilters = () => { setSearchText(""); setQuery({ page: 1, search: "", status: "all" }); };
  const editorSaved = (_, text) => {
    setEditor(null);
    messageApi.success(text);
    // Newly created drafts may not match the current status/search filter.
    if (!editor?.slide) clearFilters();
    refresh();
    notifyChanged();
  };

  return (
    <ConfigProvider theme={{ token: { colorPrimary: "#a17b42", colorLink: "#936e37", colorText: "#392f23", borderRadius: 9, fontSize: 14 } }}>
      {messageContext}
      <main className="hero-admin-shell min-w-0 bg-[#f8f6f0] px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <header className="relative overflow-hidden rounded-2xl bg-[#382c20] p-5 text-white shadow-sm sm:p-7">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full bg-[#a4814a]/25 blur-3xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-3 sm:items-center">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#c3a46b]/30 bg-white/10 text-xl text-[#e1bd79]"><PictureOutlined /></span>
                <div className="min-w-0">
                  <h1 className="m-0 text-xl font-semibold tracking-tight text-white sm:text-2xl">Homepage Hero Slider</h1>
                  <p className="m-0 mt-1 max-w-xl text-xs leading-relaxed text-[#e0d3bd] sm:text-sm">Upload and manage the images and videos displayed on your homepage.</p>
                </div>
              </div>
              <Button type="primary" icon={<PlusOutlined />} size="large" onClick={openNew} className="!h-11 shrink-0 !border-0 !bg-[#b68b48] !font-semibold !text-white hover:!bg-[#c59a59]">Upload media</Button>
            </div>
          </header>

          <section className="mt-5 rounded-2xl border border-[#e9e2d7] bg-white p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="m-0 text-sm font-semibold text-[#413629] sm:text-base">Hero slides</h2>
                <p className="m-0 mt-0.5 text-xs text-[#827766]">{loading ? "Loading media…" : error ? "Unable to load media" : `${total} ${total === 1 ? "slide" : "slides"} found`}</p>
              </div>
              <div className="flex w-full min-w-0 flex-wrap items-center gap-2 lg:w-auto">
                <Input.Search value={searchText} onChange={event => setSearchText(event.target.value)}
                  aria-label="Search slides" placeholder="Search product or title" maxLength={100}
                  allowClear onSearch={searchSlides} className="!w-full sm:!w-64" />
                <Segmented value={query.status} onChange={filterStatus}
                  options={[{ value: "all", label: "All" }, { value: "active", label: "Published" }, { value: "draft", label: "Drafts" }]} />
                <Tooltip title="Refresh">
                  <Button icon={<ReloadOutlined spin={loading} />} onClick={refresh} disabled={loading} aria-label="Refresh slides" />
                </Tooltip>
              </div>
            </div>
          </section>

          {loading ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className="rounded-2xl border border-[#e9e2d7] bg-white p-4"><Skeleton.Image active className="!aspect-video !h-auto !w-full" /><Skeleton active paragraph={{ rows: 3 }} title /></div>
              ))}
            </div>
          ) : error ? (
            <div className="mt-4"><Alert type="error" showIcon message="Unable to load hero slides" description={error} action={<Button onClick={refresh}>Retry</Button>} /></div>
          ) : slides.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-[#d9c9af] bg-white px-4 py-12">
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={query.search || query.status !== "all" ? "No matching slides." : "No hero slides yet."}>
                {query.search || query.status !== "all" ? <Button onClick={clearFilters}>Clear filters</Button> : <Button type="primary" icon={<PlusOutlined />} onClick={openNew}>Upload your first slide</Button>}
              </Empty>
            </div>
          ) : (
            <>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {slides.map(slide => (
                  <SlideCard key={slide.id} slide={slide} mediaOrigin={mediaOrigin}
                    busy={busyId === slide.id} locked={busyId !== null} onEdit={item => setEditor({ slide: item })}
                    onToggle={toggleSlide} onDelete={removeSlide} />
                ))}
              </div>
              {total > PAGE_SIZE && <div className="mt-5 flex justify-center rounded-xl border border-[#e9e2d7] bg-white p-3 sm:justify-end">
                <Pagination current={query.page} total={total} pageSize={PAGE_SIZE} showSizeChanger={false}
                  responsive hideOnSinglePage onChange={page => setQuery(current => ({ ...current, page }))}
                  showTotal={count => `${count} slides`} />
              </div>}
            </>
          )}
        </div>
      </main>

      {editor && (
        <HeroSlideEditor key={editor.slide?.id ?? "new"} slide={editor.slide} api={api} mediaOrigin={mediaOrigin}
          onClose={() => setEditor(null)} onSaved={editorSaved} />
      )}
    </ConfigProvider>
  );
}
