"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import OrderHistory from "./components/orderHistory/orderHistory";
import FavoriteList from "./components/userFavorites/userFavorites";
import styles from "./userPage.module.css";

export default function UserPage() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      console.log("Starter fetchUser...");

      try {
        console.log("Sender request til API...");

        const res = await fetch("http://localhost:5000/api/users/user", {
          credentials: "include",
        });

        console.log("Response status:", res.status);
        console.log("Response OK:", res.ok);

        if (!res.ok) {
          console.error("API returnerte en feil:", res.status);
          router.replace("/");
          return;
        }

        const data = await res.json();

        console.log("Hele API-responsen:", data);
        console.log("data.user:", data.user);
        console.log("data.user.email:", data.user?.email);

        if (!data.user) {
          console.error("FEIL: API-responsen inneholder ikke data.user");

          router.replace("/");
          return;
        }

        console.log("Setter user til:", data.user);

        setUser(data.user);

        console.log("Bruker hentet fra API.");
      } catch (error) {
        console.error("Feil under henting av bruker:", error);

        router.replace("/");
      } finally {
        console.log("Setter loading til false...");
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  console.log("Render - loading:", loading);
  console.log("Render - user:", user);
  console.log("Render - user.email:", user?.email);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    console.error("FEIL: user er null eller undefined.");

    return null;
  }

  return (
    <main style={{ padding: "2rem" }}>
      <h1 className={styles.userPageTitle}>Min side</h1>

      <p className={styles.userWelcome}>Velkommen {user.email}</p>

      <div className={styles.userPageContent}>
        <FavoriteList />
        <OrderHistory />
      </div>
    </main>
  );
}
