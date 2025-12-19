import rainSound from "./assets/sounds/rain.mp3";
import summerSound from "./assets/sounds/summer.mp3";
import winterSound from "./assets/sounds/winter.mp3";

import rainBg from "./assets/images/rainy-bg.jpg";
import summerBg from "./assets/images/summer-bg.jpg";
import winterBg from "./assets/images/winter-bg.jpg";

import cloudRain from "./assets/icons/cloud-rain.svg";
import cloudSnow from "./assets/icons/cloud-snow.svg";
import pause from "./assets/icons/pause.svg";
import sun from "./assets/icons/sun.svg";

import { useRef, useState } from "react";
import "./index.scss";

const themes = {
  rain: { audio: rainSound, background: rainBg, icon: cloudRain },
  summer: { audio: summerSound, background: summerBg, icon: sun },
  winter: { audio: winterSound, background: winterBg, icon: cloudSnow },
};

export const App = () => {
  const audioRef = useRef(new Audio());
  const [currentSound, setCurrentSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const handlePlay = (key) => {
    const audio = audioRef.current;

    if (currentSound === key) {
      if (audio.paused) {
        audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
      return;
    }

    audio.pause();
    audio.currentTime = 0;

    audio.src = themes[key].audio;
    audio.volume = volume;
    audio.loop = true;
    audio.play();

    setCurrentSound(key);
    setIsPlaying(true);
    document.body.style.backgroundImage = `url(${themes[key].background})`;
  };

  const handleVolumeChange = (event) => {
    const value = event.target.value;
    setVolume(value);
    audioRef.current.volume = value;
  };

  return (
    <div className="app">
      <h1>Weather Sounds</h1>
      <div className="controls">
        {Object.keys(themes).map((key) => (
          <button
            key={key}
            onClick={() => handlePlay(key)}
            style={{ backgroundImage: `url(${themes[key].background})` }}
          >
            <img
              src={currentSound === key && isPlaying ? pause : themes[key].icon}
              alt={key}
            />
          </button>
        ))}
      </div>

      <div className="volume">
        <label>Громкость</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  );
};
