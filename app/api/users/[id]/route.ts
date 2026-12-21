import { NextRequest, NextResponse } from "next/server";

type Ctx ={params:Promise<{id:string}>}

//localhost:3000/api/users/1
export async function GET(req:NextRequest,{params}:Ctx) {
    const {id} = await params

    return NextResponse.json({
        "message":"Get by id api called..",
        "data":`id = ${id}`
    })
}

//DELETE: localhost:3000/api/users/1
export async function DELETE(req:NextRequest,{params}:Ctx) {
    
    const {id} = await params
    return NextResponse.json({
        message:"user deleted",
        data:`id = ${id}`
    },{status:200})
}
//PUT:localhost:3000/api/users/101
export async function PUT(req:NextRequest,{params}:Ctx){
    const {id} = await params
    const body = await req.json()

    return NextResponse.json({
        message:"user updated.",
        data:body,
        id:id
    },{status:201})
}