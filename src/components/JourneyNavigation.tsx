import { useLocation } from 'react-router-dom';
import ProgressIndicator from './ProgressIndicator';
import BackButton from './BackButton';

const JourneyNavigation = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      <ProgressIndicator currentPath={currentPath} />
      <BackButton currentPath={currentPath} />
    </>
  );
};

export default JourneyNavigation;
