import { sprite } from '../lib/assets';

/** Decorative image sprite from public/assets/sprites. */
export default function Sprite({ name, className = '', style, flip = false }) {
  return (
    <img src={sprite(name)} alt="" aria-hidden="true" draggable="false" decoding="async"
      className={`sprite ${flip ? 'sprite--flip' : ''} ${className}`} style={style} />
  );
}
