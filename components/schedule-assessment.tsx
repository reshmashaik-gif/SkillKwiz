
"use client";

import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";
import SuccessMessage from "@/components/success-message";

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <div className="text-white">
      {showSuccess ? (
        <SuccessMessage
          title="Thank You!"
          message="Your assessment has been scheduled successfully. We will notify you with further details."
          buttonText="Close"
          onContinue={() => setShowSuccess(false)}
        />
      ) : (
        <>
          <h1 className="text-3xl font-semibold text-center mb-2">
            Schedule Assessment
          </h1>

          <p className="text-center text-gray-200 mb-6">
            Register for your preferred skill assessment slot
          </p>

          <div className="space-y-8">
            <p className="text-center text-lg">
              Great!! multiple employers have authorised you to take a skill
              assessment with SkillKwizz. Choose one. You can revisit this page
              to schedule for others.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["microsoft", "google", "amazon"].map((company) => (
                <button
                  key={company}
                  type="button"
                  className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                    selectedCompany === company
                      ? "border-2 border-green-500"
                      : ""
                  }`}
                  onClick={() => setSelectedCompany(company)}
                >
                  <span
                    className={`w-4 h-4 rounded-full ${
                      selectedCompany === company
                        ? "bg-green-500"
                        : "bg-gray-500"
                    }`}
                  />
                  {company.charAt(0).toUpperCase() + company.slice(1)}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["facebook1", "facebook2"].map((company, index) => (
                <button
                  key={company}
                  type="button"
                  className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                    selectedCompany === company
                      ? "border-2 border-green-500"
                      : ""
                  }`}
                  onClick={() => setSelectedCompany(company)}
                >
                  <span
                    className={`w-4 h-4 rounded-full ${
                      selectedCompany === company
                        ? "bg-green-500"
                        : "bg-gray-500"
                    }`}
                  />
                  Facebook {index === 1 ? "2" : ""}
                </button>
              ))}
            </div>

            <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
              <Info className="w-6 h-6 text-white mt-1" />
              <p>
                Microsoft has authorized you to take an assessment for C#,
                SQL Server, Web2.0, and React.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block mb-2">Select Country</label>
                <select className="w-full bg-[#333333] rounded px-4 py-3 text-white">
                  <option>India</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                </select>
              </div>

              <div>
                <label className="block mb-2">Select Zip Code</label>
                <select className="w-full bg-[#333333] rounded px-4 py-3 text-white">
                  <option>Enter your area's Zip code</option>
                  <option>110001</option>
                  <option>110002</option>
                </select>
              </div>

              <div>
                <label className="block mb-2">Select Testing Centre</label>
                <select className="w-full bg-[#333333] rounded px-4 py-3 text-white">
                  <option>Enter your Centre</option>
                  <option>Centre 1</option>
                  <option>Centre 2</option>
                </select>
              </div>

              <div>
                <label className="block mb-2">Select Testing Centre</label>
                <select className="w-full bg-[#333333] rounded px-4 py-3 text-white">
                  <option>Enter your Centre</option>
                  <option>Centre 1</option>
                  <option>Centre 2</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2">Select a Date</label>
                  <div className="flex items-center bg-[#333333] rounded px-4 py-3">
                    <input
                      type="text"
                      placeholder="MM"
                      className="w-12 bg-transparent text-center focus:outline-none"
                    />
                    <span className="mx-1">|</span>
                    <input
                      type="text"
                      placeholder="DD"
                      className="w-12 bg-transparent text-center focus:outline-none"
                    />
                    <span className="mx-1">|</span>
                    <input
                      type="text"
                      placeholder="YYYY"
                      className="w-16 bg-transparent text-center focus:outline-none"
                    />
                    <Calendar className="ml-auto w-5 h-5" />
                  </div>
                </div>

                <div>
                  <label className="block mb-2">Select Time</label>
                  <div className="flex items-center bg-[#333333] rounded px-4 py-3">
                    <input
                      type="text"
                      placeholder="03"
                      className="w-12 bg-transparent text-center focus:outline-none"
                    />
                    <span className="mx-1">|</span>
                    <input
                      type="text"
                      placeholder="35"
                      className="w-12 bg-transparent text-center focus:outline-none"
                    />
                    <span className="mx-1">|</span>
                    <input
                      type="text"
                      placeholder="AM"
                      className="w-12 bg-transparent text-center focus:outline-none"
                    />
                    <Clock className="ml-auto w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <button
                type="button"
                onClick={() => setShowSuccess(true)}
                className="px-20 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90"
              >
                Submit
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
