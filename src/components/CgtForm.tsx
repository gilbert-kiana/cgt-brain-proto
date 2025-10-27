import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Range, getTrackBackground } from "react-range";
import ResultCard from "./ResultCard";
import { Button } from "./ui/button";

const START_YEAR = 2000;
const END_YEAR = 2025;
const TOTAL_MONTHS = (END_YEAR - START_YEAR + 1) * 12;

function monthIndexToDateString(index: number): string {
  const year = START_YEAR + Math.floor(index / 12);
  const month = (index % 12) + 1;
  return `${year}-${String(month).padStart(2, "0")}`;
}

function formatDateLabel(index: number): string {
  const [year, month] = monthIndexToDateString(index).split("-");
  const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${monthNames[Number(month)-1]} ${year}`;
}

export default function CgtForm() {
  const { handleSubmit, reset } = useForm();
  const [response, setResponse] = useState<any>(null);

  // Timeline slider state
  const [range, setRange] = useState([180, 295]); // ~2015–2024
  const [purchasePrice, setPurchasePrice] = useState(300000);
  const [salePrice, setSalePrice] = useState(650000);
  const [userQuery, setUserQuery] = useState("What is my CGT obligation?");

  const [events, setEvents] = useState([
    { id: 1, type: "", date: "", price: "" } // start with one empty row
  ]);

  const [purchaseDate, saleDate] = useMemo(
    () => [monthIndexToDateString(range[0]), monthIndexToDateString(range[1])],
    [range]
  );

  const handleAddEvent = () => {
    setEvents(prev => [...prev, { id: Date.now(), type: "", date: "", price: "" }]);
  };

  const handleRemoveEvent = (id: number) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const handleEventChange = (id: number, key: "type"|"date"|"price", value: string) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, [key]: value } : e));
  };

  const onSubmit = async () => {
    const property_history = [
      { date: purchaseDate, event: "purchased", price: Number(purchasePrice) },
      ...events
        .filter(e => e.type && e.date)
        .map(e => ({
          date: e.date,
          event: e.type,
          price: e.price ? Number(e.price) : undefined
        })),
      { date: saleDate, event: "sold", price: Number(salePrice) }
    ];

    const payload = { property_history, user_query: userQuery, additional_info: {} };

    try {
      const res = await axios.post("http://localhost:5000/api/cgt", payload, { timeout: 10000 });
      setResponse(res.data);
    } catch {
      console.warn("Network error — using dummy data.");
      console.log(payload)
      setResponse({
        summary: "Estimated CGT: $48,200",
        notes: "Based on Australian CGT rules and selected timeline.",
        details: payload
      });
    }

    reset();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6 space-y-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 bg-white rounded-2xl shadow-md w-full max-w-2xl space-y-6"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">Capital Gains Tax Calculator</h2>

        {/* Timeline */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-700 text-center">Property Timeline</h3>
          <div className="w-full px-2">
            <Range
              values={range}
              step={1}
              min={0}
              max={TOTAL_MONTHS - 1}
              onChange={(values) => setRange(values)}
              renderTrack={({ props, children }) => (
                <div
                  {...props}
                  className="h-2 w-full rounded-full"
                  style={{
                    background: getTrackBackground({
                      values: range,
                      colors: ["#ccc", "#3b82f6", "#ccc"],
                      min: 0,
                      max: TOTAL_MONTHS - 1,
                    }),
                  }}
                >
                  {children}
                </div>
              )}
              renderThumb={({ props, index }) => (
                <div
                  {...props}
                  className="h-5 w-5 bg-blue-600 rounded-full shadow-md flex items-center justify-center"
                >
                  <div className="absolute text-xs text-gray-700 -top-6 whitespace-nowrap">
                    {formatDateLabel(range[index])}
                  </div>
                </div>
              )}
            />
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Purchase: {formatDateLabel(range[0])}</span>
            <span>Sale: {formatDateLabel(range[1])}</span>
          </div>
        </div>

        {/* Prices */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Purchase Price</label>
            <input
              type="number"
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(e.target.valueAsNumber)}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Sale Price</label>
            <input
              type="number"
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.valueAsNumber)}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>
        </div>

        {/* Additional Events */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-gray-700">Additional Events</h3>
          {events.map((e) => (
            <div key={e.id} className="flex items-center gap-2">
              <select
                value={e.type}
                onChange={(ev) => handleEventChange(e.id, "type", ev.target.value)}
                className="border rounded-lg px-2 py-1"
              >
                <option value="">Select event</option>
                <option value="moved_out">Moved Out</option>
                <option value="rented_start">Rented Start</option>
                <option value="rented_end">Rented End</option>
              </select>
              <input
                type="month"
                value={e.date}
                onChange={(ev) => handleEventChange(e.id, "date", ev.target.value)}
                className="border rounded-lg px-2 py-1"
              />
              <input
                type="number"
                placeholder="Price (optional)"
                value={e.price}
                onChange={(ev) => handleEventChange(e.id, "price", ev.target.value)}
                className="border rounded-lg px-2 py-1 w-28"
              />
              <button type="button" onClick={() => handleRemoveEvent(e.id)} className="text-red-500 font-bold">
                X
              </button>
            </div>
          ))}
          <button type="button" onClick={handleAddEvent} className="text-blue-600 font-semibold mt-1">
            + Add Event
          </button>
        </div>

        {/* Query */}
        <div>
          <label className="text-sm text-gray-600">Your Question</label>
          <textarea
            value={userQuery}
            onChange={(e) => setUserQuery(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mt-1"
            placeholder="E.g., What if I rented the property part-time?"
          />
        </div>

        <Button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Calculate
        </Button>
      </form>

      {/* Result below form */}
      {response && (
        <div className="max-w-2xl w-full">
          <ResultCard data={response} />
        </div>
      )}
    </div>
  );
}
