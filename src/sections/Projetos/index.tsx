"use client";
import React, { useState } from "react";
import { ProjectsContainer } from "./styles";
import ProjectDisplay from "@/components/ProjectDisplay";
import { StyledSubtitle, StyledTitle, TitleWrapper } from "../styles";
import { Lock, PawPrint, Pill } from "lucide-react";
import { projects } from "@/data/projects";

const projectIcons: Record<string, React.ReactNode> = {
  Lock: <Lock />,
  PawPrint: <PawPrint />,
  Pill: <Pill />,
};

export default function Projetos() {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  return (
    <ProjectsContainer id="projetos">
      <TitleWrapper>
        <StyledTitle>Nossos projetos</StyledTitle>
        <StyledSubtitle>Projetos que criamos para apresentar na Expotech</StyledSubtitle>
      </TitleWrapper>
      <ProjectDisplay
        tabs={projects.map((p) => ({
          title: p.title,
          slug: p.slug,
          description: p.description,
          img: { src: p.img.src },
          icon: p.iconName ? projectIcons[p.iconName] : null,
        }))}
        activeTabIndex={activeTabIndex}
        onTabChange={(index) => setActiveTabIndex(index)}
      />
    </ProjectsContainer>
  );
}
