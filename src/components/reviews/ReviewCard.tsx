import { useSeasonalTheme } from "../../context/SeasonalThemeContext"
import ChristmasSnowCap from "../seasonal/ChristmasSnowCap"

import { Link } from "react-router"

import type {
  FeaturedReview,
} from "../../lib/reviews"

type ReviewCardProps = {
  review:
    FeaturedReview

  variant?:
    | "default"
    | "home"
}

function ReviewCard({
  review,
  variant = "default",
}: ReviewCardProps) {
  const productUrl =
    `/gear/${review.productSlug}`

  const reviewerUrl =
    `/members/${review.reviewerSlug}`

  const reviewUrl =
    `/reviews/${review.slug}`

  const brandUrl =
    `/brands/${review.brandSlug}`

  const excerpt =
    review.body
      ? stripHtml(
          review.body,
        )
      : ""

  const { christmasMode } = useSeasonalTheme()
  const showSnow = christmasMode && Boolean(review.heroImageUrl)

  return (
    <article className={`group relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg focus-within:border-[var(--accent)]${showSnow ? "" : " overflow-hidden"}`}>
      <Link
        to={
          reviewUrl
        }
        aria-label={`Read ${review.brand} ${review.model} review by ${review.reviewer}`}
        className="absolute inset-0 z-0 rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
      />

      {variant ===
      "home" ? (
        <>
          {review.heroImageUrl ? (
            <div className="aspect-[16/10] relative">
              <div className="h-full overflow-hidden rounded-t-3xl bg-[var(--surface-soft)]">
                <img
                  src={
                    review.heroImageUrl
                  }
                  alt={`${review.brand} ${review.model}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300"
                  style={{
                    objectPosition: `${review.heroPositionX}% ${review.heroPositionY}%`,
                    transform: `scale(${review.heroZoom})`,
                  }}
                />
              </div>
              {showSnow && <ChristmasSnowCap seed={review.id * 37 + 19} />}
            </div>
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center bg-[var(--surface-soft)] text-sm text-[var(--muted)]">
              No image
              available
            </div>
          )}

          <div className="pointer-events-none relative z-10 flex min-h-64 flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <Link
                  to={
                    brandUrl
                  }
                  className="pointer-events-auto relative z-20 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] transition hover:opacity-70"
                >
                  {
                    review.brand
                  }
                </Link>

                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  <Link
                    to={
                      productUrl
                    }
                    className="pointer-events-auto relative z-20 transition hover:text-[var(--accent)]"
                  >
                    {
                      review.model
                    }
                  </Link>
                </h2>
              </div>

              <RatingBadge
                rating={
                  review.rating
                }
              />
            </div>

            <p className="mt-5 line-clamp-3 text-[var(--muted)]">
              {
                review.summary
              }
            </p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8 text-sm">
              <span className="text-[var(--muted)]">
                Reviewed by{" "}

                <Link
                  to={
                    reviewerUrl
                  }
                  className="pointer-events-auto relative z-20 font-semibold text-[var(--accent)] hover:underline"
                >
                  {
                    review.reviewer
                  }
                </Link>
              </span>

              <span className="font-medium text-[var(--accent)] transition group-hover:translate-x-0.5">
                Read review →
              </span>
            </div>
          </div>
        </>
      ) : (
        <div className="pointer-events-none relative z-10 flex flex-col sm:flex-row">
          {review.heroImageUrl && (
            <div className="shrink-0 relative sm:w-40 md:w-48">
              <div className="h-full overflow-hidden rounded-t-3xl bg-[var(--surface-soft)] sm:rounded-tr-none sm:rounded-bl-3xl">
                <img
                  src={
                    review.heroImageUrl
                  }
                  alt={`${review.brand} ${review.model}`}
                  loading="lazy"
                  className="aspect-[16/9] h-full w-full object-cover transition duration-300 sm:aspect-square"
                  style={{
                    objectPosition: `${review.heroPositionX}% ${review.heroPositionY}%`,
                    transform: `scale(${review.heroZoom})`,
                  }}
                />
              </div>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <Link
                  to={
                    brandUrl
                  }
                  className="pointer-events-auto relative z-20 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)] transition hover:opacity-70"
                >
                  {
                    review.brand
                  }
                </Link>

                <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <Link
                    to={
                      productUrl
                    }
                    className="pointer-events-auto relative z-20 transition hover:text-[var(--accent)]"
                  >
                    {
                      review.model
                    }
                  </Link>
                </h2>
              </div>

              {review.publishedAt && (
                <span className="shrink-0 text-xs text-[var(--muted)]">
                  {formatDate(
                    review.publishedAt,
                  )}
                </span>
              )}
            </div>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Reviewed by{" "}

              <Link
                to={
                  reviewerUrl
                }
                className="pointer-events-auto relative z-20 font-semibold text-[var(--accent)] hover:underline"
              >
                {
                  review.reviewer
                }
              </Link>
            </p>

            {review.summary && (
              <p className="mt-4 line-clamp-1 font-semibold">
                {
                  review.summary
                }
              </p>
            )}

            {excerpt && (
              <p className="mt-1 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
                {excerpt}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between gap-4 pt-4">
              <RatingBadge
                rating={
                  review.rating
                }
              />

              <span className="text-sm font-medium text-[var(--accent)] transition group-hover:translate-x-0.5">
                Read review →
              </span>
            </div>
          </div>
        </div>
      )}
      {variant !== "home" && showSnow && (
        <ChristmasSnowCap seed={review.id * 37 + 19} wide />
      )}
    </article>
  )
}

function RatingBadge({
  rating,
}: {
  rating: number
}) {
  return (
    <span className="shrink-0 rounded-full border border-[var(--border)] px-3 py-1 text-sm font-semibold">
      <span className="text-[var(--accent)]">
        ★
      </span>{" "}
      {rating.toFixed(
        1,
      )}
    </span>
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

export default ReviewCard
