"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function SettingsPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [nameStatus, setNameStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");
  const [nameError, setNameError] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwStatus, setPwStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");
  const [pwError, setPwError] = useState<string | null>(null);
  async function handleNameSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setNameStatus("saving");
    setNameError(null);
    try {
      const res = await fetch("/api/account/update-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNameError(data.error || "Something went wrong");
        setNameStatus("error");
        return;
      }
      setNameStatus("saved");
      router.refresh();
    } catch {
      setNameError("Could not reach the server");
      setNameStatus("error");
    }
  }
  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPwError(null);
    if (newPassword !== confirmPassword) {
      setPwError("New passwords do not match");
      setPwStatus("error");
      return;
    }
    if (newPassword.length < 8) {
      setPwError("New password must be at least 8 characters");
      setPwStatus("error");
      return;
    }
    setPwStatus("saving");
    try {
      const res = await fetch("/api/account/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwError(data.error || "Something went wrong");
        setPwStatus("error");
        return;
      }
      setPwStatus("saved");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setPwError("Could not reach the server");
      setPwStatus("error");
    }
  }
  return (
    <div className="max-w-2xl">
      {" "}
      <h1 className="text-3xl text-bone mb-1">Settings</h1>{" "}
      <p className="text-muted mb-8">Manage your account.</p>{" "}
      <section className="bg-surface border border-border rounded-md p-6 mb-6">
        {" "}
        <h2 className="text-bone text-lg mb-4">Display name</h2>{" "}
        <form onSubmit={handleNameSubmit} className="flex gap-3">
          {" "}
          <input
            className="flex-1 bg-ink border border-border rounded-sm px-4 py-2.5 text-bone"
            placeholder="Your name"
            value={name}
            onChange={function (e) {
              setName(e.target.value);
            }}
          />{" "}
          <button
            type="submit"
            disabled={nameStatus === "saving"}
            className="bg-gold text-ink px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-gold-bright transition-colors disabled:opacity-50"
          >
            {" "}
            {nameStatus === "saving" ? "Saving..." : "Save"}{" "}
          </button>{" "}
        </form>{" "}
        {nameStatus === "saved" && (
          <p className="text-green-400 text-sm mt-2">Name updated.</p>
        )}{" "}
        {nameError && (
          <p className="text-red-400 text-sm mt-2">{nameError}</p>
        )}{" "}
      </section>{" "}
      <section className="bg-surface border border-border rounded-md p-6">
        {" "}
        <h2 className="text-bone text-lg mb-4">Change password</h2>{" "}
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          {" "}
          <div>
            {" "}
            <label className="text-sm text-muted block mb-1">
              Current password
            </label>{" "}
            <input
              type="password"
              className="w-full bg-ink border border-border rounded-sm px-4 py-2.5 text-bone"
              value={currentPassword}
              onChange={function (e) {
                setCurrentPassword(e.target.value);
              }}
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="text-sm text-muted block mb-1">
              New password
            </label>{" "}
            <input
              type="password"
              className="w-full bg-ink border border-border rounded-sm px-4 py-2.5 text-bone"
              value={newPassword}
              onChange={function (e) {
                setNewPassword(e.target.value);
              }}
            />{" "}
          </div>{" "}
          <div>
            {" "}
            <label className="text-sm text-muted block mb-1">
              Confirm new password
            </label>{" "}
            <input
              type="password"
              className="w-full bg-ink border border-border rounded-sm px-4 py-2.5 text-bone"
              value={confirmPassword}
              onChange={function (e) {
                setConfirmPassword(e.target.value);
              }}
            />{" "}
          </div>{" "}
          {pwError && <p className="text-red-400 text-sm">{pwError}</p>}{" "}
          {pwStatus === "saved" && (
            <p className="text-green-400 text-sm">Password changed.</p>
          )}{" "}
          <button
            type="submit"
            disabled={pwStatus === "saving"}
            className="bg-gold text-ink px-5 py-2.5 rounded-sm text-sm font-medium hover:bg-gold-bright transition-colors disabled:opacity-50"
          >
            {" "}
            {pwStatus === "saving" ? "Saving..." : "Change password"}{" "}
          </button>{" "}
        </form>{" "}
      </section>{" "}
    </div>
  );
}
