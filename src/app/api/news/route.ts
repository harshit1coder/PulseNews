import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || 'general';
  const query = searchParams.get('q') || '';
  const page = searchParams.get('page') || '1';

  const apiKey = process.env.NEWS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'API key is missing in environment variables.' },
      { status: 500 }
    );
  }

  try {
    let searchTerm = query;

    // Map categories to search keywords for the /everything endpoint
    if (!searchTerm) {
      if (category === 'general' || category === 'all') {
        searchTerm = 'news';
      } else {
        searchTerm = category;
      }
    }

    // Using /v2/everything gives access to thousands of articles for infinite scroll!
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(
      searchTerm
    )}&language=en&sortBy=publishedAt&page=${page}&pageSize=12&apiKey=${apiKey}`;

    const res = await fetch(url, { next: { revalidate: 3600 } });
    const data = await res.json();

    if (data.status !== 'ok') {
      return NextResponse.json(
        { error: data.message || 'Failed to fetch news' },
        { status: 400 }
      );
    }

    // Filter out removed or broken articles
    const validArticles = (data.articles || []).filter(
      (art: any) =>
        art.title &&
        art.title !== '[Removed]' &&
        art.description &&
        art.description !== '[Removed]'
    );

    return NextResponse.json({ ...data, articles: validArticles });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}