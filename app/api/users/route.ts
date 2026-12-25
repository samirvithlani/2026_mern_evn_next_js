import { connectDB } from "@/lib/db";
import { User } from "@/models/User"
import {NextRequest,NextResponse} from "next/server"

//localhost:3000/api/users
export  async function GET(req:NextRequest){
    await connectDB();

    //const foundUsers = await User.find({}).populate("departmentId")
    const foundUsers = await User.find({}).populate({
        path:"departmentId",
        //model:
    })

    
    return NextResponse.json({
        message:"users GET API CALLED...",
        data:foundUsers
    })
}

export async function POST(req:NextRequest){

    const body = await req.json()
    await connectDB()
    const savedUser = await User.create(body)
    return NextResponse.json({
        message:"POST API CALLED..",
        data:savedUser
    })
}
