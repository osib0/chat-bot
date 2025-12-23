// "use client";
// import React from "react";

// export default function Answers({ product }) {
//   const text = product.trim();

//   // 1️⃣ Main Heading (can be multiple)
//   const isMainHeading =
//     text.endsWith(":") &&
//     !text.startsWith("**") &&
//     !/^\d+\./.test(text);

//   if (isMainHeading) {
//     return (
//       <h1 className="text-xl font-bold text-white mt-4 mb-2">
//         {text.replace(":", "")}
//       </h1>
//     );
//   }

//   // 2️⃣ Numbered + **Title**: description
//   const numberedBoldMatch = text.match(
//     /^(\d+)\.\s*\*\*(.*?)\*\*:\s*(.*)$/
//   );

//   if (numberedBoldMatch) {
//     const [, number, title, desc] = numberedBoldMatch;

//     return (
//       <div className="ml-6 mt-2">
//         <h5 className="font-semibold text-zinc-200">
//           {number}. {title}
//         </h5>
//         <p className="text-sm text-zinc-400 ml-4">
//           {desc}
//         </p>
//       </div>
//     );
//   }

//   // 3️⃣ **Sub heading**
//   const boldOnlyMatch = text.match(/^\*\*(.*?)\*\*(.*)$/);

//   if (boldOnlyMatch) {
//     return (
//       <h5 className="text-lg font-semibold text-zinc-200 mt-3">
//         {boldOnlyMatch[1]} {boldOnlyMatch[2]}
//       </h5>
//     );
//   }

//   // 4️⃣ Normal paragraph
//   return (
//     <p className="pl-4 text-sm text-zinc-300 mt-2">
//       {text}
//     </p>
//   );
// }

