import { motion } from 'framer-motion';

const TrustBar = () => {
  const items = [
    { icon: "🧬", text: "Silver-Ion Fabric" },
    { icon: "💧", text: "Water-Repellent" },
    { icon: "🔄", text: "30-Day Exchange" },
    { icon: "🌍", text: "Ships Worldwide" },
  ];

  return (
    <div className="bg-vangoat-gray border-y border-vangoat-mid/20 overflow-hidden py-4">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        {/* Desktop View */}
        <div className="hidden md:flex justify-between items-center w-full">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <span className="font-display tracking-widest text-lg uppercase text-vangoat-black">
                {item.text}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile Marquee View */}
        <div className="md:hidden flex overflow-hidden whitespace-nowrap relative">
          <motion.div
            className="flex gap-12"
            animate={{ x: [0, -1035] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 15,
                ease: "linear",
              },
            }}
          >
            {[...items, ...items, ...items, ...items].map((item, index) => (
              <div key={index} className="flex items-center gap-3 shrink-0">
                <span className="text-2xl">{item.icon}</span>
                <span className="font-display tracking-widest text-lg uppercase text-vangoat-black">
                  {item.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
