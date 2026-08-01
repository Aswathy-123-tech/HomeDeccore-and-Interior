// PriceEstimator.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const standardFlow = ["BHK TYPE", "ROOMS TO DESIGN", "PACKAGE", "GET QUOTE"];
const wardrobeFlow = ["HEIGHT", "TYPE", "FINISH", "MATERIAL", "GET QUOTE"];

const PriceEstimator = () => {
  const navigate = useNavigate();

  // Global flow state
  const [category, setCategory] = useState("Full Home"); 
  const [step, setStep] = useState(1);
  const flow = category === "Wardrobe" ? wardrobeFlow : standardFlow;

  // Common states (standard flow)
  const [bhk, setBhk] = useState("");
  const [rooms, setRooms] = useState([]);
  const [packageType, setPackageType] = useState("");

  // Wardrobe-specific states
  const [height, setHeight] = useState("");
  const [wardrobeType, setWardrobeType] = useState("");
  const [finish, setFinish] = useState("");
  const [material, setMaterial] = useState("");

  // Result
  const [price, setPrice] = useState(null);

  // Reset step & price if category changes
  useEffect(() => {
    setStep(1);
    setPrice(null);
  }, [category]);

  const next = () => {
    if (step < flow.length) setStep((s) => s + 1);
  };
  const prev = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const toggleRoom = (room) => {
    setRooms((prev) => (prev.includes(room) ? prev.filter((r) => r !== room) : [...prev, room]));
  };

  const calculateQuote = () => {
    const basePrices = {
      "Full Home": { "1BHK": 50000, "2BHK": 80000, "3BHK": 120000, "4BHK": 160000, "5BHK+": 200000 },
      Kitchen: { "1BHK": 30000, "2BHK": 50000, "3BHK": 70000, "4BHK": 90000, "5BHK+": 110000 },
      Wardrobe: { "4ft": 15000, "6ft": 25000, "7ft": 35000, "9ft": 45000 },
    };

    let total = 0;

    if (category === "Wardrobe") {
      total = basePrices.Wardrobe[height] || 0;
      if (wardrobeType === "Walk-in") total *= 1.5;
      if (finish === "Glossy") total *= 1.15;
      if (material === "Plywood") total *= 1.2;
      if (material === "MDF") total *= 1.0;
      if (material === "Particle Board") total *= 0.9;
    } else {
      const pkgMultiplier = { Basic: 1, Premium: 1.3, Luxury: 1.6 };
      const roomCount = Math.max(1, rooms.length);
      const base = basePrices[category]?.[bhk] || 0;
      total = base * (pkgMultiplier[packageType] || 1) * (roomCount * 0.9);
    }

    setPrice(Math.round(total));
  };

  // Save quote to localStorage for designer
  // const saveQuoteForDesigner = () => {
  //   const quoteData = {
  //     id: Date.now(),
  //     category,
  //     price,
  //     bhk,
  //     rooms,
  //     packageType,
  //     wardrobe: { height, wardrobeType, finish, material },
  //     handled: false,
  //   };
  //   const existing = JSON.parse(localStorage.getItem("priceQuotes")) || [];
  //   localStorage.setItem("priceQuotes", JSON.stringify([...existing, quoteData]));
  // };

  // Contact Designer
  const contactDesigner = () => {
    const quoteData = {
      category,
      price,
      bhk,
      rooms,
      packageType,
      wardrobe: { height, wardrobeType, finish, material },
    };
    navigate("/userchat", { state: { quote: quoteData } });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
<Link to={'/user-home'}>
            <button className="bg-amber-800 rounded-2xl p-2 ms-250   text-white">Back home</button>
  
</Link>  

      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
      {/* Category selector */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-600">Choose category:</div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border px-3 py-1 rounded"
          >
            <option>Full Home</option>
            <option>Kitchen</option>
            <option>Wardrobe</option>
          </select>
        </div>

        {/* Progress */}
        <div className ="flex justify-between mb-8">
          {flow.map((label, i) => (
            <div
              key={i}
              className={`flex-1 text-center ${
                i + 1 <= step ? "text-amber-800 font-semibold" : "text-gray-400"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        {/* ---------- STANDARD FLOW ---------- */}
        {category !== "Wardrobe" && (
          <>
            {step === 1 && (
              <>
                <h2 className="text-2xl font-semibold text-center mb-4">Select your BHK type</h2>
                <div className="space-y-3">
                  {["1BHK", "2BHK", "3BHK", "4BHK", "5BHK+"].map((t) => (
                    <label
                      key={t}
                      className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:bg-pink-50"
                    >
                      <input
                        type="radio"
                        name="bhk"
                        value={t}
                        checked={bhk === t}
                        onChange={() => setBhk(t)}
                      />
                      <span className="font-medium">{t}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={next}
                    disabled={!bhk}
                    className="bg-amber-800 text-white px-6 py-2 rounded-full disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-2xl font-semibold text-center mb-4">Select rooms to design</h2>
                <div className="space-y-3">
                  {["Living Room", "Bedroom", "Kitchen", "Bathroom", "Dining Room"].map((r) => (
                    <label
                      key={r}
                      className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:bg-pink-50"
                    >
                      <input type="checkbox" checked={rooms.includes(r)} onChange={() => toggleRoom(r)} />
                      <span className="font-medium">{r}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-between mt-6">
                  <button onClick={prev} className="text-amber-800">Back</button>
                  <button
                    onClick={next}
                    disabled={rooms.length === 0}
                    className="bg-amber-800 text-white px-6 py-2 rounded-full disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="text-2xl font-semibold text-center mb-4">Choose a Package</h2>
                <div className="space-y-3">
                  {["Basic", "Premium", "Luxury"].map((p) => (
                    <label
                      key={p}
                      className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:bg-pink-50"
                    >
                      <input
                        type="radio"
                        name="pkg"
                        value={p}
                        checked={packageType === p}
                        onChange={() => setPackageType(p)}
                      />
                      <span className="font-medium">{p}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-between mt-6">
                  <button onClick={prev} className="text-amber-800">Back</button>
                  <button
                    onClick={() => { calculateQuote(); next(); saveQuoteForDesigner(); }}
                    disabled={!packageType}
                    className="bg-amber-800 text-white px-6 py-2 rounded-full disabled:opacity-50"
                  >
                    Get Quote
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* ---------- WARDROBE FLOW ---------- */}
        {category === "Wardrobe" && (
          <>
            {step === 1 && (
              <>
                <h2 className="text-2xl font-semibold text-center mb-4">What is the height of your wardrobe?</h2>
                <div className="space-y-3">
                  {["4ft", "6ft", "7ft", "9ft"].map((h) => (
                    <label
                      key={h}
                      className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:bg-pink-50"
                    >
                      <input type="radio" name="height" value={h} checked={height === h} onChange={() => setHeight(h)} />
                      <span className="font-medium">{h}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={next}
                    disabled={!height}
                    className="bg-amber-800 text-white px-6 py-2 rounded-full disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-2xl font-semibold text-center mb-4">Select wardrobe type</h2>
                <div className="space-y-3">
                  {["Sliding Door", "Hinged Door", "Walk-in"].map((t) => (
                    <label
                      key={t}
                      className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:bg-pink-50"
                    >
                      <input type="radio" name="wtype" value={t} checked={wardrobeType === t} onChange={() => setWardrobeType(t)} />
                      <span className="font-medium">{t}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-between mt-6">
                  <button onClick={prev} className="text-amber-800">Back</button>
                  <button
                    onClick={next}
                    disabled={!wardrobeType}
                    className="bg-amber-800 text-white px-6 py-2 rounded-full disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="text-2xl font-semibold text-center mb-4">Choose finish</h2>
                <div className="space-y-3">
                  {["Matte", "Glossy", "Laminated"].map((f) => (
                    <label
                      key={f}
                      className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:bg-pink-50"
                    >
                      <input type="radio" name="finish" value={f} checked={finish === f} onChange={() => setFinish(f)} />
                      <span className="font-medium">{f}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-between mt-6">
                  <button onClick={prev} className="text-amber-800">Back</button>
                  <button
                    onClick={next}
                    disabled={!finish}
                    className="bg-amber-800 text-white px-6 py-2 rounded-full disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h2 className="text-2xl font-semibold text-center mb-4">Choose material</h2>
                <div className="space-y-3">
                  {["Plywood", "MDF", "Particle Board"].map((m) => (
                    <label
                      key={m}
                      className="flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer hover:bg-pink-50"
                    >
                      <input type="radio" name="mat" value={m} checked={material === m} onChange={() => setMaterial(m)} />
                      <span className="font-medium">{m}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-between mt-6">
                  <button onClick={prev} className="text-amber-800">Back</button>
                  <button
                    onClick={() => { calculateQuote(); next(); saveQuoteForDesigner(); }}
                    disabled={!material}
                    className="bg-amber-800 text-white px-6 py-2 rounded-full disabled:opacity-50"
                  >
                    Get Quote
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* ---------- FINAL QUOTE VIEW ---------- */}
        {step === flow.length && price !== null && (
          <>
            <h2 className="text-2xl font-semibold text-center mb-6">Your Estimated Quote</h2>
            <div className="p-6 border rounded-xl bg-gray-50 shadow-inner">
              {category === "Wardrobe" ? (
                <>
                  <p><strong>Height:</strong> {height}</p>
                  <p><strong>Type:</strong> {wardrobeType}</p>
                  <p><strong>Finish:</strong> {finish}</p>
                  <p><strong>Material:</strong> {material}</p>
                </>
              ) : (
                <>
                  <p><strong>BHK:</strong> {bhk}</p>
                  <p><strong>Rooms:</strong> {rooms.join(", ") || "—"}</p>
                  <p><strong>Package:</strong> {packageType}</p>
                </>
              )}
              <p className="mt-3"><strong>Category:</strong> {category}</p>
              <hr className="my-4" />
              <h3 className="text-xl font-semibold text-center text-amber-800">
                Estimated Price: ₹{price.toLocaleString()}
              </h3>
            </div>

            {/* <div className="flex justify-between mt-8">
              <button
                onClick={() => { setStep(1);

                 setPrice(null); }} className="amber-pink-800">Start Over</button>
              <div className="space-x-3">
                <button onClick={contactDesigner} className="bg-amber-800 text-white px-6 py-2 rounded">Contact Designer</button>
              </div>
            </div> */}
          </>
        )}

      </div>
    </div>
  );
};

export default PriceEstimator;     