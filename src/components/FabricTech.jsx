import { motion } from 'framer-motion';

const FabricTech = () => {
  const features = [
    {
      icon: "🦠",
      title: "Anti-Bacterial",
      desc: "Silver-ion processing eliminates bacteria before they form"
    },
    {
      icon: "💨",
      title: "Anti-Odour",
      desc: "Smart knit pattern lets odour evaporate throughout the day"
    },
    {
      icon: "⚡",
      title: "Quick-Dry",
      desc: "Active-wear properties keep you cool and dry on the move"
    },
    {
      icon: "💧",
      title: "Water-Repellent",
      desc: "Light drizzle treatment sheds moisture effortlessly"
    }
  ];

  return (
    <section id="fabric" className="bg-vangoat-black py-20 md:py-32 text-vangoat-white scroll-mt-28">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-wider mb-4">
            The Technology Inside
          </h2>
          <p className="font-body text-vangoat-mid text-lg max-w-2xl mx-auto">
            Our fabrics are engineered at a molecular level for maximum performance and protection.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="flex flex-col items-center text-center p-6 border border-vangoat-mid/20 rounded-2xl bg-vangoat-white/5 hover:bg-vangoat-white/10 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <span className="text-4xl md:text-5xl mb-6">{feature.icon}</span>
              <h3 className="font-display text-2xl tracking-widest uppercase text-vangoat-accent mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-vangoat-mid leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FabricTech;
