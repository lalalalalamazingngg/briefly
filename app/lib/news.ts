export async function getNews() {

  const res = await fetch(
    `https://gnews.io/api/v4/top-headlines?lang=en&max=10&token=${process.env.GNEWS_API_KEY}`,
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  return data.articles;
}