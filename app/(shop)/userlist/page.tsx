import UserListComponent from "@/components/UserListComponent";
import { Suspense } from "react";

export default function UserListPage(){

    return<main>
        <Suspense fallback={<h1>Loading user Data</h1>}>
            <UserListComponent></UserListComponent>
        </Suspense>
    </main>
}