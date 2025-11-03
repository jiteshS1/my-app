"use client";

import { useEffect, useState } from "react";

export default function Greetings({name}: {name?: string}) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-4 text-center">
      <h2 className="text-2xl font-semibolds">Hi {name}, Current Time is</h2>
      <p className="text-gray-700 mt-2">{time.toLocaleTimeString()}</p>
    </div>
  );
}
