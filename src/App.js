import { useRef, useState } from 'react';

import rainSound from "./assets/sounds/rain.mp3";
import summerSound from "./assets/sounds/summer.mp3";
import winterSound from "./assets/sounds/winter.mp3";

import rainBg from "./assets/images/rainy-bg.jpg";
import summerBg from "./assets/images/summer-bg.jpg";
import winterBg from "./assets/images/winter-bg.jpg";

const sounds = {
  rain: {
    audio: rainSound,
    background: rainBg,
    label: 'Дождь',
  },
  summer: {
    audio: summerSound,
    background: summerBg,
    label: 'Лес',
  },
  winter: {
    audio: winterSound,
    background: winterBg,
    label: 'Море',
  },
};

export const App = () => {
  const audioRef = useRef(new Audio());
  const [currentSound, setCurrentSound] = useState(null);
  const [volume, setVolume] = useState(0.5);

  const handlePlay = (key) => {
    const audio = audioRef.current;

    if (currentSound === key) {
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
      return;
    }

    audio.pause();
    audio.currentTime = 0;

    audio.src = sounds[key].audio;
    audio.volume = volume;
    audio.loop = true;
    audio.play();

    setCurrentSound(key);
    document.body.style.backgroundImage = `url(${sounds[key].background})`;
  };

  const handleVolumeChange = (e) => {
    const value = e.target.value;
    setVolume(value);
    audioRef.current.volume = value;
  };

  return (
    <div className="app">
      <h1>Шумы природы</h1>

      <div className="controls">
        {Object.keys(sounds).map((key) => (
          <button key={key} onClick={() => handlePlay(key)}>
            {sounds[key].label}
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
