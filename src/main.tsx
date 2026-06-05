import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {TimelineExperience} from '@kvick-games/timeline-library';
import '@kvick-games/timeline-library/style.css';
import './index.css';
import {spaceTimelineDefinition} from './data/spaceTimelineDefinition';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TimelineExperience definition={spaceTimelineDefinition} />
  </StrictMode>,
);
