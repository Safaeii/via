
const COMMONS_API_URL = "https://commons.wikimedia.org/w/api.php";

type CommonsImageResponse = {
  query?: {
    pages?: Record<
      string,
      {
        title: string;
        imageinfo?: {
          thumburl?: string;
          descriptionurl?: string;
          extmetadata?: {
            Artist?: { value: string };
            LicenseShortName?: { value: string };
          };
        }[];
      }
    >;
  };
};

export type DestinationImage = {
  url: string;
  sourceUrl: string;
  author?: string;
  license?: string;
};

export async function getCityImage(
  cityName: string
): Promise<DestinationImage | null> {
  const url = new URL(COMMONS_API_URL);

  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", `${cityName} city`);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", "10");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set(
    "iiprop",
    "url|extmetadata"
  );
  url.searchParams.set("iiurlwidth", "900");

  const response = await fetch(url, {
    next: { revalidate: 86400 },
  });

  if (!response.ok) {
    throw new Error("Unable to fetch city image.");
  }

  const data: CommonsImageResponse = await response.json();

  const pages = Object.values(data.query?.pages ?? {});

  const image = pages.find(
    (page) => page.imageinfo?.[0]?.thumburl
  );

  const imageInfo = image?.imageinfo?.[0];

  if (!imageInfo?.thumburl || !imageInfo.descriptionurl) {
    return null;
  }

  return {
    url: imageInfo.thumburl,
    sourceUrl: imageInfo.descriptionurl,
    author: imageInfo.extmetadata?.Artist?.value,
    license: imageInfo.extmetadata?.LicenseShortName?.value,
  };
}
