import s from '@/features/tracks/ui/TracksPage/TracksList/TrackItem/AudioTrackCard/AudioTrackCard.module.css';
import { LiveEqualizer } from '@/features/tracks/ui/TracksPage/TracksList/TrackItem/LiveEqualizer/LiveEqualizer.tsx';
import { useRef, useState } from 'react';

import defaultTrack from '@/assets/images/default-track-cover.jpg';
import type { TrackAttributes } from '@/features/tracks/api/tracksApi.types.ts';

type Props = {
  attributes: TrackAttributes;
  orderTrack: number;
};

export const AudioTrackCard = ({ attributes, orderTrack }: Props) => {
  const { title, images, user, attachments } = attributes;
  const originalCover = images.main.find((image) => image.type === 'original')?.url || defaultTrack;

  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const handleLoadedMetadata = () => setDuration(audioRef.current?.duration ?? 0);

  const handleTimeUpdate = () => setCurrentTime(audioRef.current?.currentTime ?? 0);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error('Error playing audio:', error);
      }
    } else {
      audio.pause();
    }
  };

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const nextTime = ratio * duration;

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const percent = duration > 0 ? Math.min(Math.max((currentTime / duration) * 100, 0), 100) : 0;

  return (
    <div className={s.audioTrack}>
      <div className={s.trackCoverName}>
        <div className={s.orderTrack}>
          {isPlaying ? <LiveEqualizer isPlaying={isPlaying} /> : <div>{orderTrack}</div>}
        </div>
        <button className={s.coverButton} onClick={() => togglePlay()}>
          <img className={s.img} src={originalCover} alt={title} />
        </button>
        <div className={s.trackNameWrap}>
          <p className={`${s.titleTrack} ${s.trackEllipsis} ${isPlaying ? s.playingTrack : ''}`}>{title}</p>
          <p className={`${s.nameTrack} ${s.trackEllipsis}`}>{user.name}</p>
        </div>
      </div>
      {attachments.length ? (
        <audio
          src={attachments[0].url}
          ref={audioRef}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
        />
      ) : (
        'no file'
      )}
      <div
        className={s.progressbar}
        role="progressbar"
        aria-label="Прогресс воспроизведения"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        onClick={handleBarClick}
      >
        <div
          className={s.filledProgressbar}
          style={{
            width: `${percent}%`,
          }}
        />
      </div>
    </div>
  );
};
