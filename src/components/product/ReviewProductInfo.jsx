import { Link } from "react-router-dom";
import {
  getFileUrl,
  PLACEHOLDER_IMAGE,
} from "../../utils/fileUrl";

export default function ReviewProductInfo({ product }) {
  if (!product) return null;

  const productId = product.slug || product.id || product._id;

  return (
    <Link
      to={`/products/${productId}`}
      className="group flex items-center gap-3 rounded-xl border border-[#D4AF6A]/20 bg-[#FBF7EF] p-2.5 transition-all duration-200 hover:border-[#A8823C]/50"
    >
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#D4AF6A]/20 bg-white">
        <img
          src={
            product.image
              ? getFileUrl(product.image)
              : PLACEHOLDER_IMAGE
          }
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== PLACEHOLDER_IMAGE) {
              e.currentTarget.src = PLACEHOLDER_IMAGE;
            }
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#A8823C]">
          Reviewed Product
        </p>

        <h4 className="mt-0.5 line-clamp-2 text-sm font-semibold text-[#1C1A17] group-hover:text-[#A8823C]">
          {product.name}
        </h4>

        {product.category && (
          <p className="mt-1 truncate text-xs text-[#8A8377]">
            {product.category}
          </p>
        )}
      </div>
    </Link>
  );
}