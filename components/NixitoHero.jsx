import React from "react";
import "../styles/NixitoHero.css";
import Image from "next/image";
import Link from "next/link"

export default function NixitoHero() {
  return (
    <div className="nixito-wrapper">
      {/* Top Bar */}
      <div className="topbar">
        <div className="logo hidden md:flex">
          ⚙️ <span>Assistant v2.6</span>
        </div>

        <Link href="https://www.mykamra.in" className="flex items-center flex-shrink-0 gap-2 center-title ">
          <span className="text-xl font-bold text-primary">
            <img
              src="/images/app_logo.png"
              alt="RentEverything Logo"
              className="h-8 w-auto"
            />
          </span>
          <span className="text-2xl font-semibold tracking-wide bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent font-[Poppins]">
            MyKamra
          </span>

        </Link>

        <button className="upgrade-btn">✨ Upgrade</button>
      </div>

      {/* Hero Section */}
      <div className="hero-content">
        <h1>
          Hi Nixito, Ready to <br /> Achieve Great Things?
        </h1>

        <div className="bot-section">
          <div className="speech-bubble">
            Hey there! 👋
            <br />
            Need a boost?
          </div>
          <div className="bot">
            <img src="/chatbotlogo.gif" alt="Bot" />
          </div>

        </div>
      </div>

      {/* Cards */}
      <div className="cards-row">
        <div className="card">
          <div className="icon orange">🧩</div>
          <h3>
            Contribute ideas, offer feedback, and manage tasks — all in sync.
          </h3>
          <p>Fast Start</p>
        </div>

        <div className="card card-center">
          <div className="icon slack">💬</div>
          <h3>
            Stay connected, share ideas, and align goals effortlessly. Boost
            your productivity with AI Bot
          </h3>
          <p>Collaborate with Team</p>
        </div>

        <div className="card">
          <div className="icon blue">📅</div>
          <h3>
            Organize your time efficiently, set clear priorities, and stay
            focused
          </h3>
          <p>Planning</p>
        </div>
      </div>
    </div>
  );
}





// import React from "react";
// import "../styles/NixitoHero.css";
// import Image from "next/image";
// import Link from "next/link"

// export default function NixitoHero() {
//   return (
//     <div className="nixito-wrapper">
//       {/* Top Bar */}
//       <div className="topbar">
//         <div className="logo hidden md:flex">
//           ⚙️ <span>Assistant v2.6</span>
//         </div>

//         <Link href="https://www.mykamra.in" className="flex items-center flex-shrink-0 gap-2 center-title ">
//           <span className="text-xl font-bold text-primary">
//             <img
//               src="/images/app_logo.png"
//               alt="RentEverything Logo"
//               className="h-8 w-auto"
//             />
//           </span>
//           <span className="text-2xl font-semibold tracking-wide bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent font-[Poppins]">
//             MyKamra
//           </span>

//         </Link>

//         <button className="upgrade-btn">✨ Upgrade</button>
//       </div>

//       {/* Hero Section */}
//       <div className="hero-content">
//         <h1>
//           Hi Nixito, Ready to <br /> Achieve Great Things?
//         </h1>

//         <div className="bot-section">
//           <div className="speech-bubble">
//             Hey there! 👋
//             <br />
//             Need a boost?
//           </div>
//           <div className="bot">
//             <img src="/chatbotlogo.gif" alt="Bot" />
//           </div>

//         </div>
//       </div>

//       {/* Cards */}
// <div className="cards-row">

//   {/* Left Image Card */}
//   <div className="card">
//     <Image 
//       src="/longcard1.png"
//       alt="Image 1"
//       width={400}
//       height={300}
//       className="card-image"
//     />
//   </div>

//   {/* Center (Lamba) Image Card */}
//   <div className="card card-center">
//     <Image 
//       src="/longcard2.png"
//       alt="Image 2"
//       width={400}
//       height={350}
//       className="card-image"
//     />
//   </div>

//   {/* Right Image Card */}
//   <div className="card">
//     <Image 
//       src="/longcard3.png"
//       alt="Image 3"
//       width={400}
//       height={300}
//       className="card-image"
//     />
//   </div>

// </div>


//     </div>
//   );
// }
