import { useParams } from 'umi';
import LowcodeRenderer from '../components/LowcodeRenderer';

export default function RenderPage() {
  const { scenarioName } = useParams<{ scenarioName?: string }>();

  return (
    <div className="min-h-screen">
      <LowcodeRenderer
        scenarioName={scenarioName}
        className="w-full h-full"
      />
    </div>
  );
}