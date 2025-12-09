module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/result/page.jsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// "use client";
// import React, { useEffect, useState } from "react";
// import { useSearchParams } from "next/navigation";
// export default function ResultsPage() {
//   const searchParams = useSearchParams();
//   const userMessage = searchParams.get("message");
//   const [status, setStatus] = useState("");
//   const [results, setResults] = useState([]);
//   useEffect(() => {
//     setStatus("🤖 MyKamra AI Assistant is thinking…");
//     setTimeout(() => {
//       setStatus(
//         "🔍 Sure, let me search for apartments in Bangalore under a budget of ₹19,500."
//       );
//     }, 1200);
//     setTimeout(() => {
//       setStatus("🏠 MyKamra AI Assistant is searching properties…");
//     }, 2500);
//     setTimeout(() => {
//       setStatus("");
//       setResults([
//         {
//           id: 1,
//           title: "Spacious 2BHK Flat in HSR Layout",
//           price: "₹18,500 / month",
//           location: "HSR Layout, Bangalore"
//         },
//         {
//           id: 2,
//           title: "Modern 1BHK near Electronic City",
//           price: "₹19,000 / month",
//           location: "Electronic City, Bangalore"
//         }
//       ]);
//     }, 4000);
//   }, []);
//   return (
//     <div className="min-h-screen bg-black text-white px-4 py-6 flex flex-col items-center">
//       {/* User query */}
//       <div className="max-w-2xl w-full bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 shadow-xl">
//         <p className="text-xs text-white/50 mb-1">Your request</p>
//         <p className="text-base">{userMessage}</p>
//       </div>
//       {/* Status */}
//       {status && (
//         <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-3 shadow-md animate-pulse text-sm mb-8">
//           <span>{status}</span>
//         </div>
//       )}
//       {/* Property cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-6xl">
//         {results.map((item) => (
//           <div
//             key={item.id}
//             className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg hover:bg-white/10 transition-all"
//           >
//             <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
//             <p className="text-sm text-white/70 mb-3">{item.location}</p>
//             <div className="flex items-center justify-between">
//               <span className="text-purple-400 font-semibold">
//                 {item.price}
//               </span>
//               <button className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 text-xs px-3 py-1.5 rounded-lg transition">
//                 View Details
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
}),
"[project]/app/result/page.jsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/result/page.jsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__31930bde._.js.map