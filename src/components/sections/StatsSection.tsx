import { motion } from "framer-motion";
import { TrendingUp, Users, Award, Clock } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: "500+",
    label: "Projects Delivered",
    description: "Successful implementations",
  },
  {
    icon: Users,
    value: "200+",
    label: "Happy Clients",
    description: "Across industries",
  },
  {
    icon: Award,
    value: "99%",
    label: "Client Satisfaction",
    description: "5-star reviews",
  },
  {
    icon: Clock,
    value: "5+",
    label: "Years Experience",
    description: "Since 2019",
  },
];

export function StatsSection() {
  return (
    <section className="section-padding relative overflow-hidden bg-secondary/30">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-4">
                <stat.icon size={28} />
              </div>
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="font-semibold text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
