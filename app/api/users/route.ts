import {NextRequest,NextResponse} from "next/server"

//localhost:3000/api/users
export  async function GET(req:NextRequest){
    
    return NextResponse.json({
        message:"users GET API CALLED..."
    })
}

export async function POST(req:NextRequest){

    const body = await req.json()
    return NextResponse.json({
        message:"POST API CALLED..",
        data:body
    })
}
