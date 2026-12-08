import { useSeasonalTheme } from "../../context/SeasonalThemeContext"
import ChristmasSnowCap from "../seasonal/ChristmasSnowCap"

import { Link } from "react-router"

import type {
  ImpressionSummary,
} from "../../lib/impressions"

type ImpressionCardProps = {
  impression: ImpressionSummary
  variant?: "default" | "compact"
}

function ImpressionCard({
  impression,
  variant = "default",
}: ImpressionCardProps) {
  const impressionUrl =
    `/impressions/${impression.slug}`

  const productUrl =
    `/gear/${impression.product.slug}`

  const reviewerUrl =
    `/members/${impression.reviewer.slug}`

  const brandUrl =
    `/brands/${impression.product.brand.slug}`

  const excerpt =
    impression.summary?.trim() ||
    stripHtml(
      impression.body ?? "",
    ).slice(0, 220)

  const imageSize =
    variant === "compact"
      ? "sm:w-32 md:w-36"
      : "sm:w-40 md:w-48"

  const { christmasMode } = useSeasonalTheme()
  const showSnow = christmasMode && Boolean(impression.heroImageUrl)

  return (
    <article className={`group relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg focus-within:border-[var(--accent)]${showSnow ? "" : " overflow-hidden"}`}>
      <Link
        to={impressionUrl}
        aria-label={`Read impression of ${impression.product.brand.name} ${impression.product.model} by ${impression.reviewer.name}`}
        className="absolute inset-0 z-0 rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
      />

      <div className="pointer-events-none relative z-10 flex flex-col sm:flex-row">
        {impression.heroImageUrl && (
          <div
            className={`shrink-0 relative ${imageSize}`}
          >
            <div className="h-full overflow-hidden rounded-t-3xl bg-[var(--surface-soft)] sm:rounded-tr-none sm:rounded-bl-3xl">
              <img
                src={
                  impression.heroImageUrl
                }
                alt={`${impression.product.brand.name} ${impression.product.model}`}
                loading="lazy"
                className="aspect-[16/9] h-full w-full object-cover transition duration-300 sm:aspect-square"
                style={{
                  objectPosition: `${impression.heroPositionX}% ${impression.heroPositionY}%`,
                    transform: `scale(${impression.heroZoom})`,
                }}
              />
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Link
                to={brandUrl}
                className="pointer-events-auto relative z-20 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] transition hover:opacity-70"
              >
                {
                  impression.product
                    .brand.name
                }
              </Link>

              <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                <Link
                  to={productUrl}
                  className="pointer-events-auto relative z-20 transition hover:text-[var(--accent)]"
                >
                  {
                    impression.product
                      .model
                  }
                </Link>
              </h2>
            </div>

            {impression.publishedAt && (
              <span className="shrink-0 text-xs text-[var(--muted)]">
                {formatDate(
                  impression.publishedAt,
                )}
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Impression by{" "}

            <Link
              to={reviewerUrl}
              className="pointer-events-auto relative z-20 font-semibold text-[var(--accent)] hover:underline"
            >
              {
                impression.reviewer
                  .name
              }
            </Link>
          </p>

          {impression.title && (
            <p className="mt-4 line-clamp-1 font-semibold">
              {
                impression.title
              }
            </p>
          )}

          {excerpt && (
            <p className="mt-1 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
              {excerpt}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-4 pt-4">
            <span
              aria-hidden="true"
              className="h-[30px]"
            />

            <span className="text-sm font-medium text-[var(--accent)] transition group-hover:translate-x-0.5">
              Read impression →
            </span>
          </div>
        </div>
      </div>
      {showSnow && (
        <ChristmasSnowCap seed={impression.id * 37 + 53} wide />
      )}
    </article>
  )
}

function formatDate(
  value: string,
): string {
  const date =
    new Date(
      value,
    )

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return ""
  }

  return new Intl.DateTimeFormat(
    "en-GB",
    {
      day:
        "numeric",
      month:
        "short",
      year:
        "numeric",
    },
  ).format(
    date,
  )
}

function stripHtml(
  html: string,
): string {
  const document =
    new DOMParser().parseFromString(
      html,
      "text/html",
    )

  return (
    document.body.textContent
      ?.replace(
        /\s+/g,
        " ",
      )
      .trim() ??
    ""
  )
}

export default ImpressionCard
