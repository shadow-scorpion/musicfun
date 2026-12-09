import type { TrackAttributes } from '@/features/tracks/api/tracksApi.types.ts';
import s from '@/features/tracks/ui/TracksPage/TracksList/TrackItem/TrackItem.module.css';
import { ImHeart, ImHeartBroken } from 'react-icons/im';
import { standardLocalDate } from '@/common/utils/standardLocalDate.ts';
import { AudioTrackCard } from '@/features/tracks/ui/TracksPage/TracksList/TrackItem/AudioTrackCard/AudioTrackCard.tsx';

type Props = {
  attributes: TrackAttributes;
  orderTrack: number;
};

export const TrackItem = ({ attributes, orderTrack }: Props) => {
  const formattedDate = standardLocalDate(attributes.addedAt, 'ru-RU');

  return (
    <div className={s.track}>
      <AudioTrackCard attributes={attributes} orderTrack={orderTrack} />
      <div>{formattedDate}</div>
      <div className={s.grade}>
        <ImHeart />
        <ImHeartBroken />
      </div>
    </div>
  );
};
