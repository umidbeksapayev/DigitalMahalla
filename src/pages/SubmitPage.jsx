import { ReportForm } from '../components/reports/ReportForm';

export default function SubmitPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-display font-bold text-2xl text-gray-900">Muammo yuborish</h1>
        <p className="text-gray-500 text-sm mt-1">Hududingizdagi muammoni mahallaga xabardor qiling</p>
      </div>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
        <ReportForm />
      </div>
    </div>
  );
}