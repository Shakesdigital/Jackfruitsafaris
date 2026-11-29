import { getPublishedReviews } from "@/lib/cms-data";
import { tripadvisorReviews, type TripadvisorReview } from "@/lib/tripadvisor-reviews";

/**
 * Reviews shown on the public site.
 *
 * The Tripadvisor set is the source of truth. Any review added in the CMS is
 * appended, unless it is one of the original placeholder rows or duplicates a
 * Tripadvisor guest (matched on the guest name).
 */
const PLACEHOLDER_NAMES = new Set([
  "private safari guest",
  "jinja visitor",
  "small group traveler",
]);

export async function getAllReviews(): Promise<TripadvisorReview[]> {
  let cmsReviews: Array<Record<string, unknown>> = [];
  try {
    cmsReviews = (await getPublishedReviews()) as Array<Record<string, unknown>>;
  } catch {
    cmsReviews = [];
  }

  const byName = new Map<string, TripadvisorReview>();
  for (const review of tripadvisorReviews) {
    byName.set(review.name.trim().toLowerCase(), review);
  }

  for (const row of cmsReviews) {
    const name = String(row.guest_name ?? "").trim();
    if (!name || PLACEHOLDER_NAMES.has(name.toLowerCase())) continue;
    if (byName.has(name.toLowerCase())) continue;

    const date = typeof row.review_date === "string" ? row.review_date : null;
    byName.set(name.toLowerCase(), {
      id: `cms-${String(row.id ?? name)}`,
      name,
      country: typeof row.country === "string" ? row.country : null,
      title: typeof row.trip_type === "string" && row.trip_type ? row.trip_type : "Guest review",
      body: String(row.quote ?? ""),
      rating: typeof row.rating === "number" ? row.rating : 5,
      visited: "",
      written: date ?? "",
      date,
    });
  }

  return Array.from(byName.values()).sort((a, b) =>
    (b.date ?? "").localeCompare(a.date ?? "")
  );
}