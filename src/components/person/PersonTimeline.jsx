import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { 
  Baby, 
  GraduationCap, 
  Briefcase, 
  Heart, 
  Users, 
  Award, 
  Plane, 
  Star 
} from "lucide-react";

const eventIcons = {
  birth: Baby,
  education: GraduationCap,
  career: Briefcase,
  marriage: Heart,
  children: Users,
  achievement: Award,
  travel: Plane,
  other: Star
};

const eventColors = {
  birth: "from-pink-500 to-rose-400",
  education: "from-blue-500 to-indigo-400",
  career: "from-green-500 to-emerald-400",
  marriage: "from-red-500 to-pink-400",
  children: "from-purple-500 to-violet-400",
  achievement: "from-yellow-500 to-orange-400",
  travel: "from-cyan-500 to-blue-400",
  other: "from-gray-500 to-slate-400"
};

export default function PersonTimeline({ events = [] }) {
  const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));

  if (sortedEvents.length === 0) {
    return (
      <div className="text-center py-16">
        <Star className="w-16 h-16 mx-auto mb-4 opacity-30" style={{ color: 'var(--heritage-sage)' }} />
        <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--heritage-forest)' }}>
          No Life Events Yet
        </h3>
        <p className="opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
          Life events and milestones will appear here as they're added.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        {/* Timeline Line */}
        <div 
          className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-current via-current to-transparent"
          style={{ color: 'var(--heritage-sage)' }}
        />

        {/* Events */}
        <div className="space-y-8">
          {sortedEvents.map((event, index) => {
            const IconComponent = eventIcons[event.event_type] || eventIcons.other;
            const gradientClass = eventColors[event.event_type] || eventColors.other;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="relative flex items-start"
              >
                {/* Timeline Icon */}
                <div className={`relative z-10 w-16 h-16 rounded-full bg-gradient-to-r ${gradientClass} 
                                flex items-center justify-center shadow-lg mr-6`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Event Card */}
                <Card className="flex-1 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--heritage-forest)' }}>
                          {event.title}
                        </h3>
                        <Badge 
                          variant="outline"
                          className="text-xs"
                          style={{ 
                            borderColor: 'var(--heritage-sage)',
                            color: 'var(--heritage-sage)'
                          }}
                        >
                          {event.event_type.replace('_', ' ')}
                        </Badge>
                      </div>
                      
                      <div className="mt-2 md:mt-0 text-right">
                        <p className="text-lg font-semibold" style={{ color: 'var(--heritage-gold)' }}>
                          {format(new Date(event.date), "MMM d, yyyy")}
                        </p>
                        {event.location && (
                          <p className="text-sm opacity-70" style={{ color: 'var(--heritage-charcoal)' }}>
                            📍 {event.location}
                          </p>
                        )}
                      </div>
                    </div>

                    {event.description && (
                      <p className="leading-relaxed" style={{ color: 'var(--heritage-charcoal)' }}>
                        {event.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}