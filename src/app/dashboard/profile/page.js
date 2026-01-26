"use client";
import { useEffect, useState } from "react";
import { User, Mail, Camera, ShieldCheck, Bell, Save } from "lucide-react";

const API_URL = "http://localhost:5000/api/profile";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  /* =========================
     READ – Get Profile
  ========================= */
  useEffect(() => {
    fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setEmail(data.email);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* =========================
     UPDATE – Password
  ========================= */

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword) return alert("All fields required");

    try {
      setIsChangingPassword(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/change-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            oldPassword,
            newPassword,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Password changed successfully");
      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      alert(err.message);
    } finally {
      setIsChangingPassword(false);
    }
  };



  /* =========================
     UPDATE – Profile
  ========================= */
  const handleUpdate = async () => {
    setIsSaving(true);

    try {
      const res = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("Profile updated successfully ✅");
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Account Settings
        </h1>
        <p className="text-slate-500">
          Manage your profile information and security preferences.
        </p>
      </header>

      <div className="max-w-4xl space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-3xl">
                {name?.charAt(0)}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-white border rounded-full shadow-sm">
                <Camera className="w-4 h-4 text-slate-600" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-bold">{name}</h2>
              <p className="text-slate-500 text-sm">
                System Administrator
              </p>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold flex items-center gap-2 mb-2">
                <User className="w-4 h-4" /> Full Name
              </label>
              <input
                className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-semibold flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4" /> Email Address
              </label>
              <input
                className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="p-6 bg-slate-50 border-t flex justify-end">
            <button
              onClick={handleUpdate}
              disabled={isSaving}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold disabled:opacity-70"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Saving..." : "Update Profile"}
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="flex items-center justify-between p-4 bg-white border rounded-2xl hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-amber-600" />
              <div>
                <p className="font-semibold">Security</p>
                <p className="text-xs text-slate-500">
                  Change password and MFA
                </p>
              </div>
            </div>
          </button>

          <button className="flex items-center justify-between p-4 bg-white border rounded-2xl hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-semibold">Notifications</p>
                <p className="text-xs text-slate-500">
                  Email alerts and reminders
                </p>
              </div>
            </div>
          </button>


        </div>
        {/* Change Password */}
        <div className="bg-white rounded-2xl border shadow-sm w-full">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              Change Password
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Update your account password regularly to keep it secure
            </p>
          </div>

          <div className="p-6 space-y-4 flex gap-4 justify-between w-full">
            <div className="flex-1">
              <label className="text-sm font-semibold text-slate-700">
                Current Password
              </label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="mt-1 w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex-1">
              <label className="text-sm font-semibold text-slate-700">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1 w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleChangePassword}
              disabled={isChangingPassword}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-200 disabled:opacity-70"
            >
              <ShieldCheck className="w-4 h-4" />
              {isChangingPassword ? "Updating..." : "Change Password"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
