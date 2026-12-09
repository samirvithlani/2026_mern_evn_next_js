import UserCreateComponent from "@/components/UserCreateComponent";
import { Suspense } from "react";

export default function CreateUserPage(){

    return<main>
        <Suspense fallback={"Loading form"}>
                <UserCreateComponent></UserCreateComponent>
        </Suspense>
    </main>
}