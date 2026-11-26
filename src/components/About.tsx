"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const services = [
    {
      icon: "/services/mobile.webp",
      title: "Mobile Games",
      description: "Native iOS and Android games with stunning graphics and smooth gameplay."
    },
    {
      icon: "/services/desktop.webp",
      title: "Desktop Games",
      description: "PC and Mac games with immersive experiences and cutting-edge technology."
    },
    {
      icon: "/services/cross.webp",
      title: "Cross-Platform",
      description: "Games that work seamlessly across all devices and platforms."
    },
    {
      icon: "/services/design.webp",
      title: "Game Design",
      description: "Complete game development from concept to publishing and beyond."
    }
  ];

  return (
    <section id="about" className="scroll-mt-6 sm:scroll-mt-0 py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-6">Why Choose Ingveri Cat?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We&rsquo;re passionate game developers who combine creativity, technical expertise, and years of experience 
            to create games that players love across all platforms.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-primary/10">
                <CardContent className="p-6 text-center">
                  <img
                    src={service.icon}
                    alt=""
                    width={320}
                    height={320}
                    loading="lazy"
                    className="w-32 h-32 mx-auto mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-primary/5 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Ingveri Cat, we believe games should be more than entertainment – they should be experiences 
              that bring joy, challenge minds, and connect people. Our team is dedicated to pushing the boundaries 
              of what&rsquo;s possible in game development while maintaining the highest standards of quality and innovation.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}