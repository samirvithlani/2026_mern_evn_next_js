import mongoose from "mongoose";

const MONGO_URI = "mongodb://127.0.0.1:27017/evenmix_2026_next"

type MongooseCache ={
    conn:typeof mongoose | null,
    promise:Promise<typeof mongoose> | null
}

//globalthis when we reload connection will not break..
const g = globalThis as unknown as {_mongoose?:MongooseCache}
const cache:MongooseCache = (g._mongoose??= {conn:null,promise:null})

export async function connectDB(){
    if(cache.conn) return cache.conn;
    if(!cache.promise){
        console.log("mongodb is going to reate new connection")
        cache.promise = mongoose.connect(MONGO_URI)
    }
    try{
        cache.conn = await cache.promise
    }
    catch(err){
        cache.conn = null
        throw err;
    }
}