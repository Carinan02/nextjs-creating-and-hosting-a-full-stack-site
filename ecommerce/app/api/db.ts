
import { MongoClient, Db, ServerApiVersion } from 'mongodb';

let cachedClient : MongoClient | null = null;
let cachedDb : Db | null= null;
export async function connectToDb(){

    if(cachedClient && cachedDb) {
        return {client : cachedClient, db: cachedDb} ;
    }
    //carinan02_db_user 
    //export muna bago gamiton, password paryo sa user
    //must allow ip access sa network access mongodb atlas network access
    const uri = `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@cluster0.qyyc3bj.mongodb.net/?appName=Cluster0`;

    // Create a MongoClient with a MongoClientOptions object to set the Stable API version
    const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
    });


        await client.connect();
       
        cachedClient = client;
        cachedDb = client.db('ecommerce-nextjs');
        return { client, db: client.db('ecommerce-nextjs') }
    
}

