"use client";
import { UserData } from "@/lib/types";
import axios from "axios";
import { useEffect, useState } from "react";

export default function UserListComponent() {
  const [users, setusers] = useState<UserData[]>([]);

  const loadUser = async () => {
    const { data } = await axios.get(`https://node5.onrender.com/user/user/`);
    setusers(data.data);
  };

  useEffect(() => {
    loadUser();
  }, []);

  const deleteUser = (id: string) => {
    // delete api call..
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-gray-200 bg-gray-100 text-xs uppercase tracking-wider text-gray-600">
            <tr>
              <th className="px-4 py-3 font-semibold">ID</th>
              <th className="px-4 py-3 font-semibold">NAME</th>
              <th className="px-4 py-3 font-semibold">EMAIL</th>
              <th className="px-4 py-3 font-semibold">AGE</th>
              <th className="px-4 py-3 font-semibold">STATUS</th>
              <th className="px-4 py-3 font-semibold">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
            {users?.map((user) => {
              return (
                <tr key={user._id} className="transition-colors hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">
                    {user._id}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.age}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        user.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.isActive ? "Active" : "Not Active"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        deleteUser(user._id);
                      }}
                      className="cursor-pointer rounded bg-red-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-600"
                    >
                      DELETE
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
