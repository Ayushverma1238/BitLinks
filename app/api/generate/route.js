import clientPromise from "@/lib/mongodb"

export async function POST(req) {
    const body =await req.json()
    const client = await clientPromise
    const db = client.db('bitlinks')
    const collection = db.collection("urls")

    const surl = await collection.findOne({shortUrl:body.shortUrl});
    if(surl){
        return Response.json({success:false, error:true, message:"Url already exist"})
    }

    const result = await collection.insertOne({
        url:body.url,
        shortUrl:body.shortUrl
    })
    console.log(result)
    return Response.json({success:true, error:false, message:"Url Generated Successfully"})
}