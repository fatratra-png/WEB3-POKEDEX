"use client";

export default function Error({ error }: { error: Error }) {
  return <p className="error">Error: {error.message}</p>;
}
