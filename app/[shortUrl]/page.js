import { redirect } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export default async function Page({ params }) {
  const shorturl = (await params).shortUrl;  // ✅ no await

  const client = await clientPromise;
  const db = client.db("bitlinks");  // make sure DB name is correct
  const collection = db.collection("urls"); // make sure this matches

  const doc = await collection.findOne({ shortUrl: shorturl });
    console.log("Short URL from params:", shorturl)
console.log("Document found:", doc)
  if (doc) {
    redirect(doc.url);
  } else {
    redirect("/");
  }
}