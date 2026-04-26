cat << 'EOF' > app.jsx
function App() {
  const [selectedTag, setSelectedTag] = React.useState("E-501");
  const data = window.equipmentData[selectedTag];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 font-sans">
      <header className="mb-6 border-b pb-4">
        <h1 className="text-3xl font-extrabold text-slate-800">Chat-PID Asset Twin</h1>
        <p className="text-slate-500">GNL1Z Predictive Planner & DCS Integration</p>
      </header>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Select Equipment Tag (Repère)</label>
        <select 
          className="w-full md:w-1/2 p-3 bg-white border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 font-mono"
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
        >
          {Object.keys(equipmentData).map(tag => (
            <option key={tag} value={tag}>{tag} - {equipmentData[tag].name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-orange-500">
          <h2 className="font-bold text-orange-700 uppercase tracking-wide mb-1 text-sm">Mechanical Tools</h2>
          <p className="text-slate-500 text-xs mb-3">Mapped to bolt dia: {data.bolts}</p>
          <ul className="space-y-2 text-sm text-slate-700 font-medium">
            <li className="flex items-center">🔧 Heavy Hex: <span className="ml-2 bg-orange-100 text-orange-800 px-2 py-0.5 rounded">{data.wrench}</span></li>
            <li>⚙️ Hydraulic Torque Wrench</li>
          </ul>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-blue-500">
          <h2 className="font-bold text-blue-700 uppercase tracking-wide mb-1 text-sm">Lifting Strategy</h2>
          <p className="text-slate-500 text-xs mb-3">Volume: {data.volume}</p>
          <div className="text-sm text-slate-700 font-medium">
            <p className="bg-blue-50 text-blue-800 p-2 rounded border border-blue-100">{data.lifting}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border-t-4 border-teal-500">
          <h2 className="font-bold text-teal-700 uppercase tracking-wide mb-1 text-sm">Calorifugage</h2>
          <p className="text-slate-500 text-xs mb-3">Service fluid: {data.service}</p>
          <div className="text-sm text-slate-700 font-medium">
            <p className="bg-teal-50 text-teal-800 p-2 rounded border border-teal-100">{data.insulation}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 p-6 rounded-xl shadow-md flex flex-col">
          <h2 className="font-bold uppercase tracking-wide mb-2 text-slate-200">P&ID Document</h2>
          <p className="text-slate-400 text-sm mb-4">Official layout for {selectedTag}</p>
          <a href={data.pid_link} target="_blank" rel="noreferrer" className="mt-auto bg-slate-700 hover:bg-slate-600 p-4 rounded-lg transition text-center border border-slate-600 text-white font-semibold">
            📄 View Full PDF
          </a>
        </div>

        <div className="bg-slate-100 p-4 rounded-xl shadow-inner border border-slate-200 flex flex-col">
          <h2 className="font-bold uppercase tracking-wide mb-1 text-slate-700">DCS Logic: {data.unit}</h2>
          <p className="text-slate-500 text-xs mb-3">File: {data.dcs_link.split('/').pop()}</p>
          <div className="w-full bg-white rounded-lg overflow-hidden border border-slate-300 shadow-sm">
            <img src={data.dcs_link} alt="DCS Screen" className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
EOF
