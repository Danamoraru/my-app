import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
  const strapiToken = process.env.STRAPI_API_TOKEN;

  if (!strapiUrl || !strapiToken) {
    return NextResponse.json(
      { message: "Strapi URL sau token lipsă." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const response = await fetch(`${strapiUrl}/api/orders`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${strapiToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(result, { status: response.status });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Eroare la trimiterea comenzii către Strapi:", error);
    return NextResponse.json(
      { message: "Eroare la trimiterea comenzii." },
      { status: 500 }
    );
  }
}
