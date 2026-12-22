import { Intro } from './components/Intro';
import { StepScreen } from './components/StepScreen';
import { Thanks } from './components/Thanks';
import { useSurvey } from './components/useSurvey';
import './styles/tokens.css';
import './styles/app.css';

export default function App() {
  const survey = useSurvey();

  if (survey.phase === 'intro') {
    return <Intro canResume={survey.canResume} onStart={survey.start} onResume={survey.resume} />;
  }
  if (survey.phase === 'done') return <Thanks />;
  return <StepScreen survey={survey} />;
}
