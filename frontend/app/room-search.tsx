"use client";

import { useState, type FormEvent } from "react";
import mocks from "../mocks/recommendations.json";

type Room = { id: string; name: string; capacity: number };
type Result = { room: Room | null };
const invalidInput = "Enter a whole number from 1 to 12.";
const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

function isResult(value: unknown): value is Result {
  if (typeof value !== "object" || value === null || !("room" in value)) return false;
  const room = value.room;
  return room === null || (typeof room === "object" && "id" in room &&
    typeof room.id === "string" && "name" in room && typeof room.name === "string" &&
    "capacity" in room && typeof room.capacity === "number");
}

export default function RoomSearch({ useMocks }: { useMocks: boolean }) {
  const [groupSize, setGroupSize] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [inputError, setInputError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function findRoom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setError("");
    const size = Number(groupSize);
    if (!/^\d+$/.test(groupSize) || !Number.isInteger(size) || size < 1 || size > 12) {
      setError(invalidInput);
      setInputError(true);
      return;
    }
    setInputError(false);
    setLoading(true);
    try {
      if (useMocks) {
        setResult(size <= 2 ? mocks.birch : size <= 4 ? mocks.cedar : size <= 6 ? mocks.maple : mocks.no_match);
        return;
      }
      const response = await fetch(`${apiUrl}/api/recommendations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ group_size: size }),
        signal: AbortSignal.timeout(10000),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        if (response.status === 400) {
          setInputError(true);
          throw new Error(invalidInput);
        }
        throw new Error("Room search is unavailable. Please try again.");
      }
      if (!isResult(payload)) throw new Error("Room search returned an unexpected result. Please try again.");
      setResult(payload);
    } catch (reason) {
      setError(reason instanceof Error && reason.message === invalidInput
        ? invalidInput : "Room search is unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-4">
      <h1>Find a study room</h1>
      <p>Find the smallest available library room for your group for the next hour.</p>
      <form onSubmit={findRoom} noValidate aria-busy={loading}>
        <label htmlFor="group-size">Group size</label>{" "}
        <input id="group-size" name="group_size" type="text" inputMode="numeric"
          value={groupSize} required aria-invalid={inputError}
          aria-describedby={inputError ? "group-hint search-error" : "group-hint"}
          disabled={loading} onChange={event => {
            setGroupSize(event.target.value); setResult(null); setError(""); setInputError(false);
          }} />{" "}
        <button type="submit" disabled={loading}>{loading ? "Finding room…" : "Find room"}</button>
        <p id="group-hint">Enter a whole number from 1 to 12.</p>
      </form>
      {error && <p id="search-error" role="alert">{error}</p>}
      <section role="status" aria-live="polite" aria-atomic="true">
        {loading && <p>Checking available rooms…</p>}
        {result && (result.room ? <>
          <h2>{result.room.name}</h2>
          <p>Capacity: {result.room.capacity} seats.</p>
          <p>This is the smallest available room that fits your group.</p>
        </> : <p>No available room fits your group. Try a smaller group.</p>)}
      </section>
      <p>Rehearsal demo using a fixed availability snapshot. Bookings are not supported.</p>
    </main>
  );
}
