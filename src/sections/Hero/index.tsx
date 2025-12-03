"use client";
import { Computer, Users } from "lucide-react";
import {
  ButtonsWrapper,
  HeroContainer,
  StyledHeroSubtitle,
  StyledHeroTitle,
  TitleWrapper,
} from "./styles";
import Button from "@/components/Button";

export default function Hero() {
  const handleNavigateToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <HeroContainer id="inicio">
      <TitleWrapper>
        <StyledHeroTitle>FOURCODING</StyledHeroTitle>
        <StyledHeroSubtitle>
          Equipe de desenvolvimento da faculdade que cria projetos para
          apresentar na Expotech desde 2023
        </StyledHeroSubtitle>
      </TitleWrapper>
      <ButtonsWrapper>
        <Button
          type="button"
          color="primary"
          text="Ver projetos"
          icon={<Computer size={16} />}
          onClick={() => handleNavigateToSection("projetos")}
        />
        <Button
          type="button"
          color="hollow"
          text="Conheça o time"
          icon={<Users size={16} />}
          onClick={() => handleNavigateToSection("time")}
        />
      </ButtonsWrapper>
    </HeroContainer>
  );
}
