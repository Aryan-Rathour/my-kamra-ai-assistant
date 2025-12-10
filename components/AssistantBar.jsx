import React, { useEffect, useState } from "react";
import "../styles/AssistantBar.css";
import { BookOpen, MoreHorizontal, Users, Video } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import SuggestionCarousel from "./suggestion-carousel";

export default function AssistantBar() {

  const [prompt, setPrompt] = useState("");

  
  const router = useRouter()
  const handleSend = () => {
    if (!prompt.trim()) return;
    router.push(`/result?message=${encodeURIComponent(prompt)}`)
  };

  const handleKeyDown = (e)=>{
    if(e.key == "Enter"){
      handleSend();
    }
  }
  return (
    <>
      <div className="assistant-wrapper">
        <div className="top-row">
          <div className="upgrade">
            ✨ <span>Unlock more with Pro Plan</span>
          </div>
          <div className="powered">
            <span className="gear">⚙️</span>
            <span>Powered by Assistant v2.6</span>
          </div>
        </div>

        <div className="input-box">
          <button className="plus-btn">+</button>

          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="prompt-input"
            onKeyDown={handleKeyDown}
            placeholder='Example : “Explain quantum computing in simple terms”'
          />

          <div className="icon-group">
            <button className="icon-btn">🎤</button>
            <button className="send-btn"  onClick={handleSend}>➤</button>
          </div>
        </div>

        {/* <div className="chip-row">
        <button className="chip">🔍 Deep Research</button>
        <button className="chip">🎨 Make an Image</button>
        <button className="chip">🔎 Search</button>
        <button className="chip">🎵 Create music</button>
        <button className="chip more">•••</button>
      </div> */}


      </div>
      {/* <div className="flex flex-wrap items-center justify-center gap-2 py-2"> */}
        {/* <SuggestionCarousel />
 */}
        
          <div className="py-2 text-left">
  <SuggestionCarousel />
</div>


        {/* <button className="glass rounded-lg px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors group text-xs">
          <Users className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />
          <span className="text-muted-foreground group-hover:text-foreground">Any advice for me?</span>
        </button>
        <button className="glass rounded-lg px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors group text-xs">
          <Video className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />
          <span className="text-muted-foreground group-hover:text-foreground">Some youtube video idea</span>
        </button>
        <button className="glass rounded-lg px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors group text-xs">
          <BookOpen className="w-4 h-4 text-muted-foreground group-hover:text-foreground" />
          <span className="text-muted-foreground group-hover:text-foreground">Life lessons from kratos</span>
        </button>
        <button className="glass rounded-lg px-3 py-2 hover:bg-white/10 transition-colors text-xs">
          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
        </button> */}

      {/* </div> */}
    </>
  );
}


