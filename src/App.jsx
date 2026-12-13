import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { config } from "./config.js";
import Cover from "./components/Cover.jsx";
import Hero from "./components/Hero.jsx";
import Letter from "./components/Letter.jsx";
import DateSection from "./components/DateSection.jsx";
import Program from "./components/Program.jsx";
import Venue from "./components/Venue.jsx";
import Gallery from "./components/Gallery.jsx";
import Ending from "./components/Ending.jsx";
import MusicButton from "./components/MusicButton.jsx";
import Petals from "./components/Petals.jsx";

export default function App() {
  const [coverDone, setCoverDone] = useState(false);
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    document.documentElement.style.overflow = coverDone ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [coverDone]);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  const handleOpen = useCallback(() => {
    startMusic();
  }, [startMusic]);

  const handleFinished = useCallback(() => {
    setCoverDone(true);
    setActive(true);
    window.scrollTo({ top: 0 });
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) startMusic();
    else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="relative w-full overflow-x-clip">
      <audio
        ref={audioRef}
        src={config.music}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <Petals colors={config.fx.colors} count={config.fx.count} />

      <main>
        <Hero data={config} active={active} />
        <Letter data={config} />
        <Gallery data={config} />
        <DateSection data={config} />
        <Program data={config} />
        <Venue data={config} />
      </main>

      <Ending data={config} />

      <AnimatePresence>
        {!coverDone && (
          <Cover
            data={config}
            onOpen={handleOpen}
            onFinished={handleFinished}
          />
        )}
      </AnimatePresence>

      {coverDone && <MusicButton playing={playing} onToggle={toggleMusic} />}
    </div>
  );
}
