"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "viewer" | "editor" | "admin";
  active: boolean;
}

export default function UsersPage() {
  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"viewer" | "editor">("viewer");
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const response = await fetch("/api/users");

    if (!response.ok) {
      router.replace("/");
      return;
    }

    setUsers(await response.json());
  }

  async function createUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
        role,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.message);
      return;
    }

    setName("");
    setEmail("");
    setPassword("");
    setRole("viewer");

    await loadUsers();
  }

  async function updateUser(
    id: string,
    data: {
      role?: "viewer" | "editor";
      active?: boolean;
    }
  ) {
    await fetch(`/api/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    await loadUsers();
  }

  async function deleteUser(id: string) {
    if (!confirm("Delete this user?")) return;

    await fetch(`/api/users/${id}`, {
      method: "DELETE",
    });

    await loadUsers();
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => router.push("/")}
          className="mb-6 rounded-lg bg-slate-800 px-4 py-2"
        >
          Back
        </button>

        <h1 className="text-3xl font-bold">
          User Management
        </h1>

        <form
          onSubmit={createUser}
          className="mt-6 grid gap-3 rounded-2xl bg-slate-900 p-5 md:grid-cols-4"
        >
          <input
            required
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg bg-slate-800 p-3"
          />

          <input
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg bg-slate-800 p-3"
          />

          <input
            required
            minLength={8}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg bg-slate-800 p-3"
          />

          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value as "viewer" | "editor")
            }
            className="rounded-lg bg-slate-800 p-3"
          >
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
          </select>

          <button className="rounded-lg bg-cyan-400 p-3 font-bold text-black md:col-span-4">
            Create User
          </button>

          {error && (
            <p className="text-red-400 md:col-span-4">
              {error}
            </p>
          )}
        </form>

        <div className="mt-6 space-y-3">
          {users.map((user) => (
            <div
              key={user._id}
              className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 md:flex-row md:items-center"
            >
              <div className="flex-1">
                <p className="font-bold">{user.name}</p>

                <p className="text-sm text-slate-400">
                  {user.email}
                </p>
              </div>

              {user.role === "admin" ? (
                <span className="text-cyan-400">Admin</span>
              ) : (
                <>
                  <select
                    value={user.role}
                    onChange={(e) =>
                      updateUser(user._id, {
                        role: e.target.value as
                          | "viewer"
                          | "editor",
                      })
                    }
                    className="rounded-lg bg-slate-800 p-3"
                  >
                    <option value="viewer">Viewer</option>
                    <option value="editor">Editor</option>
                  </select>

                  <button
                    onClick={() =>
                      updateUser(user._id, {
                        active: !user.active,
                      })
                    }
                    className="rounded-lg bg-slate-800 px-4 py-3"
                  >
                    {user.active ? "Disable" : "Enable"}
                  </button>

                  <button
                    onClick={() => deleteUser(user._id)}
                    className="rounded-lg bg-red-600 px-4 py-3"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}