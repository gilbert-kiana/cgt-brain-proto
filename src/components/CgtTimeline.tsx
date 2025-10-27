import { useState, useMemo } from "react";
import { Range, getTrackBackground } from "react-range";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";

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
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  return `${monthNames[Number(month) - 1]} ${year}`;
}

export default function CgtTimeline({
  onSubmit,
}: {
  onSubmit: (data: any) => void;
}) {
  // slider values = [purchase, sale]
  const [range, setRange] = useState([180, 295]); // ~2015–2024
  const [purchasePrice, setPurchasePrice] = useState(300000);
  const [salePrice, setSalePrice] = useState(650000);
  const [userQuery, setUserQuery] = useState("What is my CGT obligation?");

  const [purchaseDate, saleDate] = useMemo(
    () => [monthIndexToDateString(range[0]), monthIndexToDateString(range[1])],
    [range]
  );

  const handleSubmit = () => {
    const payload = {
      property_history: [
        { date: purchaseDate, event: "purchased", price: purchasePrice },
        { date: saleDate, event: "sold", price: salePrice },
      ],
      user_query: userQuery,
      additional_info: {
        australian_resident: true,
        other_property_owned: false,
      },
    };
    onSubmit(payload);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">
        Property Timeline
      </h2>

      {/* Interactive Timeline */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-700 text-center">
          Select Purchase and Sale Dates
        </h3>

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
                className="h-5 w-5 bg-blue-600 rounded-full shadow-md focus:outline-none flex items-center justify-center"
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

      {/* Price Inputs */}
      <div className="grid grid-cols-2 gap-4 mb-6 mt-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Purchase Price (A$)
          </label>
          <Input
            type="number"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Sale Price (A$)
          </label>
          <Input
            type="number"
            value={salePrice}
            onChange={(e) => setSalePrice(Number(e.target.value))}
            min={0}
          />
        </div>
      </div>

      {/* AI Query */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Ask about your CGT situation
        </label>
        <Textarea
          value={userQuery}
          onChange={(e) => setUserQuery(e.target.value)}
          placeholder="E.g., What happens if I rented the property for part of the time?"
        />
      </div>

      <Button className="w-full" onClick={handleSubmit}>
        Generate CGT Estimate
      </Button>
    </div>
  );
}
