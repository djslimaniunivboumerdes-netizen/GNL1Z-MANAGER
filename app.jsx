
function App() {
  const [selectedTag, setSelectedTag] = React.useState("101-F-502");
  const data = equipmentData[selectedTag];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 font-sans">
      <header className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-extrabold text-slate-800">Chat-PID Asset Twin</h1>
        <p className="text-slate-500">GNL1Z Equipment Predictive Planner & DCS Integration</p>
      </header>

      <div className="mb-8">
        <label className="block text-sm font-semibold text-slate-700 mb-2">Select Equipment Tag (Repère)</label>
        <select 
          className="w-full md:w-1/2 p-3 bg-white border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500"
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
        >
          {Object.keys(equipmentData).map(tag => (
            <option key={tag} value={tag}>{tag} - {equipmentData[tag].name}</option>
          ))}
        </select>
      </div>

      {/* Grid for New Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Tools Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-orange-500">
          <h2 className="font-bold text-orange-700 uppercase tracking-wide mb-1">Mechanical Tools</h2>
          <p className="text-slate-500 text-xs mb-4">Mapped to bolt dia: {data.bolts}</p>
          <ul className="space-y-2 text-sm text-slate-700 font-medium">
            <li className="flex items-center">🔧 Heavy Hex Wrench: <span className="ml-2 bg-orange-100 text-orange-800 px-2 py-0.5 rounded">{data.wrench}</span></li>
            {parseFloat(data.bolts.split('/')[0]) >= 3/4 && <li>🔨 10lb Sledge Hammer</li>}
            {parseFloat(data.bolts.split('/')[0]) >= 1 ? <li>⚙️ Hydraulic Torque Wrench</li> : <li>🔫 Pneumatic Impact Gun</li>}
          </ul>
        </div>

        {/* Lifting Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-blue-500">
          <h2 className="font-bold text-blue-700 uppercase tracking-wide mb-1">Lifting & Rigging</h2>
          <p className="text-slate-500 text-xs mb-4">Based on Volume: {data.volume} m³</p>
          <div className="text-sm text-slate-700 font-medium">
            <p className="mb-2">🏗️ Strategy:</p>
            <p className="bg-blue-50 text-blue-800 p-2 rounded border border-blue-100">{data.lifting}</p>
          </div>
        </div>

        {/* Insulation Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-teal-500">
          <h2 className="font-bold text-teal-700 uppercase tracking-wide mb-1">Calorifugage</h2>
          <p className="text-slate-500 text-xs mb-4">Service fluid: {data.service}</p>
          <div className="text-sm text-slate-700 font-medium">
            <p className="mb-2">🌡️ Material:</p>
            <p className="bg-teal-50 text-teal-800 p-2 rounded border border-teal-100">{data.insulation}</p>
          </div>
        </div>
      </div>

      {/* P&ID and DCS Links Section */}
      <div className="bg-slate-800 text-white p-6 rounded-xl shadow-md">
        <h2 className="font-bold uppercase tracking-wide mb-4 text-slate-200">Digital Twin Documents</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <a href={data.pid_link} target="_blank" className="flex-1 bg-slate-700 hover:bg-slate-600 p-4 rounded-lg transition text-center border border-slate-600">
            📄 Open P&ID for {selectedTag}
          </a>
          <a href={data.dcs_link} target="_blank" className="flex-1 bg-slate-700 hover:bg-slate-600 p-4 rounded-lg transition text-center border border-slate-600">
            💻 Open DCS Logic for {selectedTag}
          </a>
        </div>
      </div>

    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
