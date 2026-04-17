import React, { useState } from "react";

const GlobalPostback = () => {
  const [postbackUrl, setPostbackUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mock submit action
    console.log("Postback URL:", postbackUrl);
    alert("Postback URL updated successfully (mock)");
  };

  return (
    <main className="h-full pb-16 overflow-y-auto">
      <div className="container px-6 mx-auto grid">

        {/* PAGE TITLE */}
        <h2 className="my-6 text-2xl font-semibold text-gray-700">
          Global Postback
        </h2>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <div className="px-4 py-3 mb-8 bg-white rounded-lg shadow-md">

            <label className="block text-sm">
              <span className="text-gray-700">
                Postback URL
              </span>

              <input
                type="url"
                required
                placeholder="Enter Postback URL"
                value={postbackUrl}
                onChange={(e) => setPostbackUrl(e.target.value)}
                className="
                  block w-full mt-1 text-sm
                  border border-gray-300 rounded-lg
                  focus:border-purple-400
                  focus:outline-none
                  focus:ring-1 focus:ring-purple-400
                "
              />
            </label>

            <div className="mt-4">
              <button
                type="submit"
                className="
                  px-4 py-2 text-sm font-medium
                  text-white
                  bg-purple-600
                  rounded-lg
                  hover:bg-purple-700
                  transition-colors
                "
              >
                Update
              </button>
            </div>
          </div>
        </form>

        {/* PARAMETERS INFO */}
        <h3 className="font-semibold text-red-600">
          Parameters : {"{aff_click_id}"},{"{sub_aff_id}"},{"{offerid}"},{"{event_name}"},{"{ip}"}
        </h3>

      </div>
    </main>
  );
};

export default GlobalPostback;
