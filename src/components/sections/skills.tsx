"use client";

import { SectionHeading } from "@/components/common/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEV_TOOLS, SKILLS } from "@/lib/data";
import { motion } from "framer-motion";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to ship"
          description="Technologies and practices I work with across the stack."
        />

        <Tabs defaultValue={SKILLS[0]!.category} className="flex flex-col items-center">
          <TabsList className="flex-wrap h-auto gap-1">
            {SKILLS.map((s) => (
              <TabsTrigger key={s.category} value={s.category}>{s.category}</TabsTrigger>
            ))}
          </TabsList>

          {SKILLS.map((s) => (
            <TabsContent key={s.category} value={s.category} className="w-full max-w-3xl">
              <Card>
                <CardContent className="flex flex-wrap justify-center gap-3 p-6 sm:p-8">
                  {s.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.05 }}
                      className="rounded-full bg-surface-2 px-4 py-2 text-sm font-medium"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </CardContent>
              </Card>
              <p className="mt-4 text-center text-sm text-muted-foreground">{s.description}</p>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-16 text-center">
          <h3 className="mb-5 font-heading text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Core stack
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {DEV_TOOLS.map((tool) => (
              <span key={tool} className="glass rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
