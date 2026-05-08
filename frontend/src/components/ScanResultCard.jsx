import AnalysisResultPanel from "./AnalysisResultPanel";

function ScanResultCard({ scan }) {
  return (
    <div className="mt-6">
      <AnalysisResultPanel scan={scan} />
    </div>
  );
}

export default ScanResultCard;
