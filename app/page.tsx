"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const Spinner = () => (
  <div className="flex justify-center items-center mt-4">
    <div className="w-12 h-12 border-4 border-dashed rounded-full border-blue-500 animate-spin"></div>
  </div>
);

interface QRImageProps {
  src: string;
  alt?: string;
}

const QRImage: React.FC<QRImageProps> = ({ src, alt = "QR Code" }) => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="mt-6 text-center">
      {loading && <Spinner />}
      <Image
        src={src}
        alt={alt}
        width={256}
        height={256}
        unoptimized
        className={`mx-auto transition-opacity ${loading ? "opacity-0" : "opacity-100"}`}
        onLoadingComplete={() => setLoading(false)}
      />
    </div>
  );
};

export default function Home() {
  const [formData, setFormData] = useState({
    tran_id: "",
    amount: "",
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
  });

  const [qrImage, setQrImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showQR, setShowQR] = useState(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setQrImage(null);

    try {
      // Initial create payment request
      const response = await fetch("http://localhost:5000/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log(data);
      if (data.response.description === "success") {
        setQrImage(data.response.qrImage);
        setShowQR(true);

        // Start polling after successful creation
      } else {
        setError("Payment creation failed");
      }
    } catch (err: any) {
      setError(err?.message || "Failed to fetch");
      setLoading(false);
    } finally {
    }
  };

  // Cleanup interval when component unmounts

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black p-6">
      <div className="w-full max-w-lg bg-white dark:bg-zinc-900 p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Create QR and ABA Transaction
        </h1>

        {qrImage && (
          <div className="text-center mb-4">
            <button
              onClick={() => setShowQR(!showQR)}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {showQR ? "Back to Form" : "View QR"}
            </button>
          </div>
        )}

        {showQR && qrImage ? (
          <QRImage src={qrImage} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="tran_id"
              placeholder="Transaction ID"
              value={formData.tran_id}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={formData.amount}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="firstname"
              placeholder="First Name"
              value={formData.firstname}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="lastname"
              placeholder="Last Name"
              value={formData.lastname}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg"
            />
            <input
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg"
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:opacity-80 transition"
            >
              {loading ? "Processing..." : "Submit"}
            </button>
          </form>
        )}

        {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
      </div>
    </div>
  );
}
