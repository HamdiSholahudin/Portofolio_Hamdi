import Image from "next/image";

export type TechnicalItem = {
  title: string;                 // contoh: "Hardware IoT Embedded"
  subtitle?: string;             // contoh: "ESP32, STM32, FreeRTOS"
  description?: string;          // ringkasan singkat
  icon?: string;                 // optional gambar/icon di /public/icons/*.svg|png|webp
  tags?: string[];               // chips kecil, contoh: ["C/C++", "MQTT", "PCB", "FreeRTOS"]
  href?: string;                 // optional link ke detail/Repo/Artikel
};

export default function TechnicalCard({
  title,
  subtitle,
  description,
  icon,
  tags = [],
  href,
}: TechnicalItem) {
  const Wrapper: React.ElementType = href ? "a" : "div";
  const wrapperProps = href
    ? { href, target: "_blank", rel: "noopener noreferrer", "aria-label": title }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className="group block rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition hover:-translate-y-0.5"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          {/* Icon kiri (opsional) */}
          {icon ? (
            <div className="relative size-12 shrink-0 rounded-xl bg-slate-50 grid place-items-center border border-slate-200">
              <Image
                src={icon}
                alt={`${title} icon`}
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
          ) : (
            <div className="size-12 shrink-0 rounded-xl bg-slate-50 border border-slate-200 grid place-items-center text-slate-400">
              {/* placeholder icon sederhana */}
              <span className="text-lg">◆</span>
            </div>
          )}

          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {description && (
          <p className="mt-3 text-sm text-slate-600">
            {description}
          </p>
        )}

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* garis highlight hover */}
      <div className="h-1 w-full bg-gradient-to-r from-sky-500/0 via-sky-500/30 to-sky-500/0 opacity-0 group-hover:opacity-100 transition" />
    </Wrapper>
  );
}
