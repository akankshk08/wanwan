import { ChevronLeft, ChevronRight, Music, Music2, Pause, Play, RotateCcw } from 'lucide-react';

export function MusicControl({ on, onToggle }) {
  return (
    <button type="button" className={`ctrl ${on ? 'ctrl--on' : ''}`} onClick={onToggle}
      aria-pressed={on} aria-label={on ? 'Turn music off' : 'Turn music on'} title={on ? 'Music off' : 'Music on'}>
      {on ? <Music2 aria-hidden="true" /> : <Music aria-hidden="true" />}
      {on && <span className="eq" aria-hidden="true"><i /><i /><i /></span>}
    </button>
  );
}

export function ReplayControl({ onReplay }) {
  return (
    <button type="button" className="ctrl" onClick={onReplay} aria-label="Replay invitation" title="Replay">
      <RotateCcw aria-hidden="true" />
    </button>
  );
}

export function PauseControl({ paused, onToggle }) {
  return (
    <button type="button" className="ctrl" onClick={onToggle} aria-label={paused ? 'Resume invitation' : 'Pause invitation'} title={paused ? 'Play' : 'Pause'}>
      {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
    </button>
  );
}

/** Scene progress: one segment per scene, clickable, with prev/next arrows. */
export function SceneNav({ scenes, index, onGo, onPrev, onNext, durations, paused }) {
  return (
    <nav className="scene-nav" aria-label="Invitation scenes">
      <button type="button" className="ctrl ctrl--ghost" onClick={onPrev} disabled={index === 0} aria-label="Previous scene"><ChevronLeft aria-hidden="true" /></button>
      <ol className="segments">
        {scenes.map((s, i) => (
          <li key={s.key}>
            <button type="button" onClick={() => onGo(i)} aria-label={`Go to scene ${i + 1}: ${s.title}`} aria-current={i === index ? 'step' : undefined}
              className={`segment ${i < index ? 'segment--done' : ''} ${i === index ? 'segment--active' : ''}`}>
              {i === index && durations[i] > 0 && (
                <span key={`fill-${index}`} className="segment__fill" style={{ animationDuration: `${durations[i]}s`, animationPlayState: paused ? 'paused' : 'running' }} />
              )}
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="ctrl ctrl--ghost" onClick={onNext} disabled={index === scenes.length - 1} aria-label="Next scene"><ChevronRight aria-hidden="true" /></button>
    </nav>
  );
}
