import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";

export default function CGTResultCard({ analysis }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Card className="p-4 shadow-md rounded-2xl border">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-green-700">
          CGT Summary Result
        </CardTitle>
      </CardHeader>

      <CardContent>
        {/* --- Advice Summary --- */}
        <div className="mb-4 text-gray-800 space-y-2">
          <p><strong>Recommendation:</strong> Elect to use the six-year rule.</p>
          <p>This will likely make about <strong>75%</strong> of your gain exempt.</p>
          <p>Your <strong>estimated taxable capital gain</strong> is <strong>$24,675</strong>, after the 50% CGT discount.</p>
          <p className="text-sm text-gray-600">Provided: you were an Australian resident and didn’t claim another main residence during this period.</p>
        </div>

        {/* --- Toggle Button --- */}
        <Button
          variant="outline"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? "Hide Detailed Analysis" : "View Detailed Analysis"}
        </Button>

        {/* --- Hidden/Expanded Section --- */}
        {showDetails && (
          <div className="mt-4 bg-gray-50 p-3 rounded-lg text-sm text-gray-700">
            <h3 className="font-semibold mb-2">Detailed Breakdown</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Ownership period:</strong> 15 Jan 2015 – 30 Jun 2024</li>
              <li><strong>Main residence:</strong> 15 Jan 2015 – 1 Mar 2017</li>
              <li><strong>Rented period:</strong> 1 Mar 2017 – 30 Jun 2024 (7 years)</li>
              <li><strong>Six-year rule coverage:</strong> 1 Mar 2017 – 1 Mar 2023</li>
              <li><strong>Excess taxable period:</strong> ~1 year, 4 months</li>
              <li><strong>Relevant laws:</strong> ITAA97 s118-145, s118-192, s115-25</li>
              <li><strong>Assumptions:</strong> Australian resident, property , no other main residence claimed</li>
              <li><strong>Risks:</strong> Residency status or another property claim could void exemption.</li>
            </ul>
            <p className="mt-3 text-xs text-gray-500 italic">
              This calculation is based on general ATO rules and example scenarios. Always confirm details with a registered tax agent.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
