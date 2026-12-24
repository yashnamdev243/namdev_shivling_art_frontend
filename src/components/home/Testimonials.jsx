
import { Avatar, Rate, Spin } from "antd";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserOutlined,
  LeftOutlined,
  RightOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import { FaQuoteRight } from "react-icons/fa";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import { TESTIMONIALS_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import reviewService from "../../services/reviewService";
import { acquireSocket, releaseSocket } from "../../services/socket";
import { getFileUrl } from "../../utils/fileUrl";
import ReviewProductInfo from "../product/ReviewProductInfo";

const AUTOPLAY_DELAY = 6000;

function ReviewCard({ item, active = false, onClick }) {
  const rating = Math.min(5, Math.max(0, Number(item.rating) || 0));

  return (
    <article
      className={`relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${
        active
          ? "border-[#C29C54]/40 bg-[#FBF7EF] shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
          : "border-[#C29C54]/15 bg-[#F2E3C8] opacity-60 hover:opacity-100"
      }`}
    >
      {/* Decorative Quote */}
      <FaQuoteRight
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 text-3xl text-[#C29C54]/20 sm:text-4xl"
      />

      {/* Customer Information */}
      <div className="relative flex items-center gap-3 pr-8">
        <div className="shrink-0 rounded-full border border-[#C29C54] p-1">
          <Avatar
            size={active ? 48 : 38}
            src={item.avatar ? getFileUrl(item.avatar) : undefined}
            icon={<UserOutlined />}
            className="!bg-[#EFE3CA] !text-[#A8823C]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="truncate text-sm font-semibold text-[#1C1A17] sm:text-base">
            {item.name || "Customer"}
          </h4>

          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <SafetyCertificateOutlined className="text-xs text-[#A8823C]" />

            <span className="text-[11px] text-[#8A8377]">
              Customer Review
            </span>

            {item.city && (
              <span className="text-[11px] text-[#8A8377]">
                · {item.city}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <Rate
          disabled
          allowHalf
          value={rating}
          className="!text-sm [&_.ant-rate-star-full_svg]:!fill-[#C29C54] [&_.ant-rate-star-half_svg]:!fill-[#C29C54]"
        />

        <span className="rounded-md bg-[#C29C54]/10 px-2 py-1 text-[11px] font-semibold text-[#8A6B2E]">
          {rating.toFixed(1)} / 5
        </span>
      </div>

      {/* Review Comment */}
      <div className="relative flex-1 py-4">
        <p
          className={`whitespace-pre-wrap break-words leading-relaxed text-[#4A453D] ${
            active
              ? "text-base sm:text-lg"
              : "line-clamp-4 text-sm"
          }`}
        >
          &ldquo;{item.review || item.comment}&rdquo;
        </p>
      </div>

      {/* Reviewed Product */}
      {item?.product && (
        <div className="mt-2 border-t border-[#C29C54]/20 pt-4">
          <ReviewProductInfo product={item.product} />
        </div>
      )}

      {/* Select Side Review */}
      {!active && onClick && (
        <button
          type="button"
          onClick={onClick}
          className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#C29C54]/30 py-2 text-xs font-medium text-[#8A6B2E] transition-colors hover:bg-[#C29C54]/10"
        >
          View Review
          <RightOutlined className="text-[10px]" />
        </button>
      )}
    </article>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const queryClient = useQueryClient();
  const t = useContent(TESTIMONIALS_CONTENT);

  // Existing socket functionality
  useEffect(() => {
    const socket = acquireSocket();

    const refresh = () =>
      queryClient.invalidateQueries({
        queryKey: ["public-testimonials"],
      });

    socket.on("review:created", refresh);
    socket.on("review:updated", refresh);

    return () => {
      socket.off("review:created", refresh);
      socket.off("review:updated", refresh);
      releaseSocket();
    };
  }, [queryClient]);

  // Existing API functionality
  const { data, isLoading } = useQuery({
    queryKey: ["public-testimonials"],
    queryFn: ({ signal }) =>
      reviewService.testimonials({ signal }),
    staleTime: 60_000,
  });

  // Existing featured testimonials
  const items = useMemo(() => {
    const dynamic = Array.isArray(data?.testimonials)
      ? data.testimonials
      : [];

    return dynamic.length ? dynamic : t?.items || [];
  }, [data, t]);

  useEffect(() => {
    if (current >= items.length) {
      setCurrent(0);
    }
  }, [current, items.length]);

  // Existing autoplay
  useEffect(() => {
    if (paused || items.length <= 1) return undefined;

    const id = setInterval(
      () => setCurrent((prev) => (prev + 1) % items.length),
      AUTOPLAY_DELAY,
    );

    return () => clearInterval(id);
  }, [paused, items.length]);

  if (isLoading && !items.length) {
    return (
      <section className="py-12">
        <Container>
          <div className="flex justify-center py-8">
            <Spin size="large" />
          </div>
        </Container>
      </section>
    );
  }

  if (!items.length) return null;

  const activeIndex = current % items.length;
  const item = items[activeIndex];

  const prevItem =
    items.length > 2
      ? items[(activeIndex - 1 + items.length) % items.length]
      : null;

  const nextItem =
    items.length > 1
      ? items[(activeIndex + 1) % items.length]
      : null;

  const goPrevious = () => {
    setCurrent(
      (prev) => (prev - 1 + items.length) % items.length,
    );
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="relative overflow-hidden py-8 sm:py-12">

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#C29C54]/10 blur-[120px]"
      />

      <Container>
        <SectionTitle
          subtitle={t.subtitle}
          title={t.title}
        />

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
          className={`relative mx-auto mt-8 overflow-hidden rounded-2xl border border-[#C29C54]/20 bg-[#15130F] p-4 shadow-[0_15px_45px_rgba(28,26,23,0.12)] sm:mt-10 sm:p-8 ${
            items.length === 1
              ? "max-w-3xl"
              : "max-w-7xl lg:p-10"
          }`}
        >
          {/* Decorative Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(194,156,84,0.14),transparent_65%)]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#C29C54]/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-[#C29C54]/10"
          />

          {/* Testimonial Grid */}
          <div
            className={`relative grid grid-cols-1 items-stretch gap-4 sm:gap-5 ${
              items.length === 1
                ? "mx-auto w-full max-w-xl"
                : items.length === 2
                  ? "lg:grid-cols-[1.2fr_0.8fr]"
                  : "lg:grid-cols-[0.8fr_1.4fr_0.8fr]"
            }`}
          >
            {/* Previous Review */}
            {prevItem && (
              <div className="hidden min-w-0 lg:block">
                <ReviewCard
                  item={prevItem}
                  onClick={goPrevious}
                />
              </div>
            )}

            {/* Active Review */}
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id || `${item.name}-${activeIndex}`}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="min-w-0"
              >
                <ReviewCard item={item} active />
              </motion.div>
            </AnimatePresence>

            {/* Next Review */}
            {nextItem && (
              <div className="hidden min-w-0 lg:block">
                <ReviewCard
                  item={nextItem}
                  onClick={goNext}
                />
              </div>
            )}
          </div>

          {/* Navigation */}
          {items.length > 1 && (
            <div className="relative mt-6 flex flex-col items-center gap-4 sm:mt-8">
              <div className="flex items-center gap-5">

                <button
                  type="button"
                  onClick={goPrevious}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C29C54]/40 text-[#C29C54] transition-all duration-300 hover:border-[#C29C54] hover:bg-[#C29C54] hover:text-[#15130F] sm:h-11 sm:w-11"
                >
                  <LeftOutlined />
                </button>

                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-semibold text-[#C29C54]">
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs text-[#F2E3C8]/40">
                    /
                  </span>

                  <span className="text-xs font-medium text-[#F2E3C8]/60">
                    {String(items.length).padStart(2, "0")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C29C54]/40 text-[#C29C54] transition-all duration-300 hover:border-[#C29C54] hover:bg-[#C29C54] hover:text-[#15130F] sm:h-11 sm:w-11"
                >
                  <RightOutlined />
                </button>
              </div>

              {/* Pagination Dots */}
              <div className="flex flex-wrap justify-center gap-1.5">
                {items.map((review, index) => (
                  <button
                    key={review.id || `${review.name}-${index}`}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    aria-current={index === activeIndex}
                    className="flex h-5 items-center"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === activeIndex
                          ? "w-7 bg-[#C29C54]"
                          : "w-2 bg-[#F2E3C8]/25 hover:bg-[#C29C54]/60"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Caption */}
          <div className="relative mt-6 flex items-center justify-center gap-2 text-center">
            <SafetyCertificateOutlined className="text-sm text-[#C29C54]" />

            <span className="text-[10px] font-medium tracking-wide text-[#F2E3C8]/70 sm:text-xs">
              Customer experiences · Shared with trust
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
