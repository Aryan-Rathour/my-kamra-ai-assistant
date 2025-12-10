import { Zap, MapPin, Home, Search } from "lucide-react"

export default function FeatureCards() {
  const features = [
    {
      icon: Zap,
      title: "AI Powered Search",
      description: "Advanced AI understands your needs and finds exactly what you're looking for",
    },
    {
      icon: MapPin,
      title: "Location-Based Suggestions",
      description: "Get personalized results based on your location and preferences",
    },
    {
      icon: Home,
      title: "Property + Vehicles + Services",
      description: "One platform for all your needs - properties, vehicles, and local services",
    },
    {
      icon: Search,
      title: "Instant Results",
      description: "Get comprehensive results in seconds, not minutes",
    },
  ]
  
    const cardImages = [
    "/card1.png",
    "/card2.png",
    "/card3.png",
    "/card4.png",
  ]


  return (
    // <section className="px-4 md:px-8 py-20 bg-gradient-to-b from-transparent to-black/50">
    //   <div className="max-w-6xl mx-auto">
    //     <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why MyKamra AI</h2>

    //     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    //       {features.map((feature, idx) => {
    //         const Icon = feature.icon
    //         return (
    //           <div
    //             key={idx}
    //             className="glass rounded-2xl p-8 border-white/20 hover:border-primary/50 transition-all hover:bg-white/20 group"
    //           >
    //             <Icon className="w-8 h-8 text-primary mb-4 group-hover:text-secondary transition-colors" />
    //             <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
    //             <p className="text-gray-400 text-sm">{feature.description}</p>
    //           </div>
    //         )
    //       })}
          
    //     </div>
    //   </div>
    // </section>
    <section className="px-4 md:px-8 py-20 bg-gradient-to-b from-transparent to-black/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why MyKamra AI</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cardImages.map((img, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl  transition-all hover:bg-white/10"
            >
              <img
                src={img}
                alt={`Feature ${idx + 1}`}
                className="w-full  h-48 object-cover rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
