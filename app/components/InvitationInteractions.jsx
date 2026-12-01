"use client";

import { useEffect, useState } from "react";

const weddingTime = new Date("2027-01-30T11:00:00+08:00").getTime();
const storageKey = "wedding-guestbook-wishes";

export function Countdown() {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    function updateCountdown() {
      setRemaining(Math.max(0, Math.floor((weddingTime - Date.now()) / 1000)));
    }

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = remaining === null ? "—" : Math.floor(remaining / 86400);
  const hours = remaining === null ? "—" : String(Math.floor(remaining % 86400 / 3600)).padStart(2, "0");
  const minutes = remaining === null ? "—" : String(Math.floor(remaining % 3600 / 60)).padStart(2, "0");
  const seconds = remaining === null ? "—" : String(remaining % 60).padStart(2, "0");

  return (
    <>
      <div className="countdown" aria-label="Kiraan detik ke 30 Januari 2027, 11 pagi waktu Malaysia">
        <div><strong>{days}</strong><span>Hari</span></div>
        <div><strong>{hours}</strong><span>Jam</span></div>
        <div><strong>{minutes}</strong><span>Minit</span></div>
        <div><strong>{seconds}</strong><span>Saat</span></div>
      </div>
      <p className="small-note">{remaining === 0 ? "Waktu majlis telah tiba." : "Waktu Malaysia (MYT)"}</p>
    </>
  );
}

export function Guestbook() {
  const [wishes, setWishes] = useState([]);
  const [status, setStatus] = useState("");
  const [storageUnavailable, setStorageUnavailable] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      const parsed = saved === null ? [] : JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every(wish =>
        wish && typeof wish.name === "string" && typeof wish.message === "string"
      )) {
        throw new Error("Invalid guestbook data");
      }
      setWishes(parsed);
    } catch (error) {
      setStatus("Ucapan tersimpan tidak dapat dibaca. Buku ucapan tidak tersedia pada pelayar ini.");
      setStorageUnavailable(true);
      console.error("Unable to load guestbook:", error);
    }
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const message = String(formData.get("message") || "").trim();
    if (!name || !message) {
      setStatus("Sila masukkan nama dan ucapan.");
      return;
    }

    const wish = { name, message };
    const updatedWishes = [...wishes, wish];
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updatedWishes));
    } catch (error) {
      setStatus("Ucapan tidak dapat disimpan. Sila semak tetapan storan pelayar anda.");
      console.error("Unable to save guestbook wish:", error);
      return;
    }

    setWishes(updatedWishes);
    event.currentTarget.reset();
    setStatus("Ucapan anda telah ditambah pada pelayar ini.");
  }

  return (
    <section className="panel" aria-labelledby="guestbook-heading">
      <p className="eyebrow">Seindah doa anda</p>
      <h2 id="guestbook-heading">Buku Ucapan</h2>
      <p className="panel-intro">Tinggalkan ucapan dan doa buat kami.</p>
      <p className="small-note">Ucapan hanya disimpan pada pelayar dan peranti ini, tidak dikongsi dengan tetamu lain.</p>
      <form className="guestbook-form" onSubmit={handleSubmit}>
        <label htmlFor="guest-name">Nama</label>
        <input id="guest-name" name="name" maxLength={80} required disabled={storageUnavailable} />
        <label htmlFor="guest-message">Ucapan</label>
        <textarea id="guest-message" name="message" rows={4} maxLength={500} required disabled={storageUnavailable} />
        <button className="action-button" type="submit" disabled={storageUnavailable}>Hantar ucapan</button>
      </form>
      <p className="small-note" role="status">{status}</p>
      <div className="wishes" aria-label="Senarai ucapan">
        {wishes.map((wish, index) => (
          <article className="wish" key={`${index}-${wish.name}`}>
            <strong>{wish.name}</strong>
            <p>{wish.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
