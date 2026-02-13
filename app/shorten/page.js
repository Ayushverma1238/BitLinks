"use client";
import React, { useState } from "react";
import Link from "next/link";

const Page = () => {
  const [url, seturl] = useState("");
  const [shortUrl, setshortUrl] = useState("");
  const [generated, setGenerated] = useState("");

  const generate = async () => {
  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url, shortUrl }),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      setGenerated(`${url}`);
      seturl("");
      setshortUrl("");
      alert(result.message);
    } else {
      alert(result.message || "Something went wrong");
    }
  } catch (error) {
    console.error(error);
    alert("Server error");
  }
};

  return (
    <div className="mx-auto max-w-lg bg-purple-200 flex flex-col gap-7 p-8 rounded-lg my-16">
      <h1 className="text-center text-2xl font-bold">
        Generate Your own shorten URLs
      </h1>

      <div className="flex flex-col gap-4">
        <input
          className="ring py-2 rounded-xl px-5"
          type="text"
          placeholder="Enter your URL"
          value={url}
          onChange={(e) => seturl(e.target.value)}
        />

        <input
          className="ring py-2 rounded-xl px-5"
          type="text"
          placeholder="Enter your preferred short URL text"
          value={shortUrl}
          onChange={(e) => setshortUrl(e.target.value)}
        />

        <button
          type="button"
          onClick={generate}
          className="w-full text-white shadow-lg p-3 bg-linear-to-r rounded-xl from-purple-500 to-pink-500 hover:font-bold"
        >
          Generate
        </button>

        {generated && (
          <>
            <span className="text-lg font-bold">Your Link:</span>
            <code>
              <a href={generated} target="_blank">
                {generated}
              </a>
            </code>
          </>
        )}
      </div>
    </div>
  );
};

export default Page;