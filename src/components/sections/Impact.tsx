"use client";

import { Grid } from "@mui/material";
import {
  Building2,
  Users,
  CalendarRange,
  Layers,
  Award,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionTitle from "@/components/ui/SectionTitle";
import StatCard from "@/components/ui/StatCard";
import Reveal from "@/components/ui/Reveal";

const impactStats = [
  {
    icon: Building2,
    value: "300+",
    label: "Schools Across Anambra",
  },
  {
    icon: Users,
    value: "5+",
    label: "Students Per School",
  },
  {
    icon: CalendarRange,
    value: "6–7",
    label: "Months Intensive Training",
  },
  {
    icon: Layers,
    value: "6+",
    label: "Digital Career Tracks",
  },
  {
    icon: Award,
    value: "100%",
    label: "Certification & Empowerment",
  },
];

export default function Impact() {
  return (
    <section id="impact" style={{ background: "#F4F8FC" }}>
      <SectionContainer>
        <Reveal>
          <SectionTitle
            eyebrow="Our Impact"
            title="Our Impact at a Glance"
            center
          />
        </Reveal>
        <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
          {impactStats.map((item, idx) => (
            <Grid
              key={item.label}
              item
              xs={6}
              sm={6}
              md={4}
              lg={12 / 5}
              sx={{
                maxWidth: { lg: "20%" },
              }}
            >
              <Reveal delay={0.05 * idx}>
                <StatCard
                  icon={item.icon}
                  value={item.value}
                  label={item.label}
                  sx={{ height: "100%" }}
                />
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </SectionContainer>
    </section>
  );
}
