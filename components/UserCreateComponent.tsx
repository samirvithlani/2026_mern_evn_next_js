"use client"
import { useForm } from "react-hook-form"
import { UserData } from "@/lib/types";
export default function UserCreateComponent(){

    const {register,handleSubmit} = useForm<UserData>()

    const submitHandler = (formData:UserData)=>{

        //post api
    }

    return<main>
        <form onSubmit={handleSubmit(submitHandler)}>
            <div>
                <label>NAME</label>
                <input type="text" {...register("name")}></input>
            </div>
        </form>

    </main>

}