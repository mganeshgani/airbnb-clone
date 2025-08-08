import HealthCheck from "./HealthCheck";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="space-y-4 text-center">
        <HealthCheck />

        {/* Tailwind test line ─ remove once you’re done */}
        <p className="text-2xl text-emerald-600">
          Tailwind is working!
        </p>
      </div>
    </div>
  );
}

export default App;
