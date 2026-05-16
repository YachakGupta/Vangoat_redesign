import { motion } from 'framer-motion';

const Testimonials = () => {
  const reviews = [
    {
      name: "Marcus T.",
      location: "Toronto",
      product: "Tactical Windbreaker",
      quote: "The windbreaker is insane. Wore it through rain and light snow — barely felt a thing. The reflective tape is such a cool detail nobody else does.",
      avatar: "MT"
    },
    {
      name: "Priya K.",
      location: "Vancouver",
      product: "Tactical Jogger (Women)",
      quote: "Got the women's hoodie and jogger set. The fit is perfect and the fabric is incredibly soft. I wear these every day now.",
      avatar: "PK"
    },
    {
      name: "Jordan L.",
      location: "New York",
      product: "Tactical Pack (Full Set)",
      quote: "Best activewear I've ever owned. The silver-ion thing actually works — no smell after the gym. Worth every penny.",
      avatar: "JL"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-vangoat-gray">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl uppercase text-vangoat-black mb-4">
            Trusted By The Community
          </h2>
          <p className="font-body text-vangoat-mid text-lg max-w-xl mx-auto">
            Real reviews from real customers building their urban loadout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              className="bg-vangoat-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-vangoat-mid/10 flex flex-col h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex text-yellow-500 mb-6 text-xl">
                ⭐⭐⭐⭐⭐
              </div>
              
              <p className="font-body text-vangoat-black text-lg leading-relaxed flex-grow mb-8 italic">
                "{review.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-vangoat-black text-vangoat-accent flex justify-center items-center font-display tracking-wider text-xl shrink-0">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-display text-xl tracking-wider text-vangoat-black leading-none mb-1">
                    {review.name}
                  </h4>
                  <p className="font-body text-vangoat-mid text-sm">
                    {review.location} • <span className="text-vangoat-black">{review.product}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
