import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("Connecting to DB...");
    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("shorturl");

    await collection.insertOne({
      url: body.url,
      shortUrl: body.shortUrl,
    });

    return Response.json({
      success: true,
      message: "Short URL created",
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}