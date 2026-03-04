import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function BlueApologySite() {
  const [revealed, setRevealed] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Math.random(),
          left: Math.random() * 100,
          size: Math.random() * 20 + 10,
          duration: Math.random() * 5 + 5,
        },
      ]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-200 via-blue-400 to-blue-800 flex items-center justify-center p-6">
      {/* Background Music */}
      <iframe
        width="0"
        height="0"
        src="https://www.youtube.com/embed/YOUR_BLUE_BY_YUNG_KAI_VIDEO_ID?autoplay=1&loop=1&playlist=YOUR_BLUE_BY_YUNG_KAI_VIDEO_ID"
        title="Blue by Yung Kai"
        allow="autoplay"
      />

      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "100vh", opacity: 1 }}
          animate={{ y: "-10vh", opacity: 0 }}
          transition={{ duration: heart.duration, ease: "linear" }}
          className="absolute text-blue-300"
          style={{ left: `${heart.left}%`, fontSize: `${heart.size}px` }}
        >
          💙
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl max-w-2xl w-full p-8 text-center z-10"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
          I'm Truly Sorry 💙
        </h1>

        <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
          My love, I know I made a mistake, and I never meant to hurt you.
          You mean more to me than any pride or misunderstanding.
          If I could turn back time, I would choose gentleness, patience,
          and understanding every single time.

          Please know that my heart is always yours, and I am willing to
          grow, learn, and do better — for us.
        </p>

        {!revealed && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-blue-600 font-medium">
              Swipe to see something special ↓
            </p>
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 200 }}
              onDragEnd={(event, info) => {
                if (info.offset.x > 120) {
                  setRevealed(true);
                }
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-full cursor-grab active:cursor-grabbing shadow-lg"
            >
              ➜ Swipe Me
            </motion.div>
          </div>
        )}

        {revealed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mt-8"
          >
            <h2 className="text-xl font-semibold text-blue-700 mb-4">
              A Message From My Heart
            </h2>
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/YOUR_APOLOGY_VIDEO_ID"
                title="Apology Video"
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>
        )}

        <div className="mt-8">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl px-6 py-2 shadow-md">
            I Love You 💙
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
