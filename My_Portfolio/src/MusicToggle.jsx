import { useMusic } from "./music.js";
import Icon from "./Icon.jsx";

export default function MusicToggle() {
  const [playing, toggle] = useMusic();
  const name = playing ? "Pause Music" : "Play Music";
  return (
    <button type="button" className="theme sound" onClick={toggle} aria-label={name} title={name}>
      {playing ? <span className="bars" aria-hidden="true"><i /><i /><i /></span> : <Icon name="Music" />}
    </button>
  );
}
