"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [profile, setProfile] = useState<{ name: string; email: string } | null>(null);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/");
      return;
    }

    fetch("/api/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401) {
          // Token is invalid or expired — clear it and redirect
          localStorage.removeItem("token");
          router.replace("/");
          return null;
        }
        if (!res.ok) {
          throw new Error("Failed to load profile");
        }
        return res.json();
      })
      .then((data) => {
        if (data) setProfile(data);
      })
      .catch(() => {
        setError("Something went wrong loading your profile. Please try again.");
      });
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("token");
    router.replace("/");
  }

  if (error) {
    return (
      <main className="page-container">
        <div className="card">
          <div className="error-message">{error}</div>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </main>
    );
  }

  if (!profile) {
    return (
      <div className="loading">
        <div className="spinner" />
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <main className="page-container">
      <div className="card">
        <div className="profile-header">
          <h1>Profile</h1>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="profile-field">
          <div className="label">Name</div>
          <div className="value">{profile.name}</div>
        </div>

        <div className="profile-field">
          <div className="label">Email</div>
          <div className="value">{profile.email}</div>
        </div>
      </div>
    </main>
  );
}
