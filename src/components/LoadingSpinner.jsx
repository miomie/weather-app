import { TailSpin } from 'react-loader-spinner';

function LoadingSpinner() {
  return (
    <div className="py-6">
      <TailSpin height="45" width="45" color="#ffffff" />
    </div>
  );
}

export default LoadingSpinner;