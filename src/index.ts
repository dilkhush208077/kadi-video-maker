import { registerRoot, Composition } from 'remotion';
import { BlueprintVideo, calculateMetadata } from './BlueprintVideo';

const defaultProps = {
  meta: {
    channel: 'Kadi',
    title: 'Demo',
    colors: { bg: '#0D1117', text: '#F0F6FC', accent: '#F5B700', alert: '#F85149' },
  },
  scenes: [
    {
      id: 'S01',
      duration_sec: 5,
      visual_template: 'TITLE_CARD',
      screen_text: 'KADI STUDIO',
      visual_data: { headline: 'चलिए, इसकी वायरिंग खोलते हैं।', subline: 'MVP Ready' },
    },
  ],
};

export const RemotionRoot = () => (
  <>
    <Composition
      id="Kadi16x9"
      component={BlueprintVideo}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={150}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
    />
    <Composition
      id="Kadi9x16"
      component={BlueprintVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={150}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
    />
  </>
);

registerRoot(RemotionRoot);
