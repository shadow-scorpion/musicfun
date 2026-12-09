import s from './LiveEqualizer.module.css';

type EqualizerProps = {
  isPlaying: boolean;
  barsCount?: number;
};

export function LiveEqualizer({ isPlaying, barsCount = 4 }: EqualizerProps) {
  return (
    <div className={`${s.equalizer} ${isPlaying ? s['is-playing'] : ''}`} aria-hidden="true">
      {Array.from({ length: barsCount }).map((_, index) => (
        <span key={index} className={s['equalizer-bar']} />
      ))}
    </div>
  );
}
