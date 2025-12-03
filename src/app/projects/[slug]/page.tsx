import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { projectsDetails } from "@/data/projects-details";
import {
  PageContainer,
  HeaderBar,
  TitleGroup,
  Title,
  Subtitle,
  BackButton,
  HeroImageWrapper,
  ContentStack,
  SectionCard,
  SectionRow,
  SectionTitle,
  Text,
  TechList,
  TechTag,
  LinkBar,
  techColors,
  TechDot,
  Container,
} from "./styles";
import {
  ChevronLeft,
  BrainCircuit,
  Notebook,
  KanbanSquare,
  Projector,
  Trophy,
} from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await (params as Promise<{ slug: string }>);
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  const content = projectsDetails[slug] || {
    tecnologias: [],
    brainstorming: [],
    planejamento: [],
    processo: [],
    entrega: "",
    achievements: [],
  };

  return (
    <PageContainer>
      <Container>
        <HeaderBar>
          <TitleGroup>
            <Title>{project.title}</Title>
            <Subtitle>{project.description}</Subtitle>
          </TitleGroup>
          <BackButton href="/#projetos">
            <ChevronLeft size={18} /> Voltar
          </BackButton>
        </HeaderBar>

        <HeroImageWrapper>
          <Image
            src={project.img.src}
            alt={project.img.alt ?? project.title}
            width={1440}
            height={720}
            style={{ width: "100%", height: "auto" }}
          />
        </HeroImageWrapper>

        <ContentStack>
          {content.tecnologias.length > 0 && (
            <SectionCard>
              <SectionTitle>Tecnologias escolhidas</SectionTitle>
              <TechList>
                {content.tecnologias.map((t) => (
                  <TechTag key={t} $type={t as keyof typeof techColors}>
                    <TechDot $type={t as keyof typeof techColors} />
                    {t}
                  </TechTag>
                ))}
              </TechList>
            </SectionCard>
          )}

          <SectionRow>
            <SectionCard>
              <SectionTitle>
                <BrainCircuit /> Brainstorming
              </SectionTitle>
              {content.brainstorming.map((p, i) => (
                <Text key={i}>{p}</Text>
              ))}
            </SectionCard>

            <SectionCard>
              <SectionTitle>
                <Notebook /> Planejamento
              </SectionTitle>
              {content.planejamento.map((p, i) => (
                <Text key={i}>{p}</Text>
              ))}
            </SectionCard>
          </SectionRow>

          <SectionRow>
            <SectionCard>
              <SectionTitle>
                <KanbanSquare /> Processo de Desenvolvimento
              </SectionTitle>
              {content.processo.map((p, i) => (
                <Text key={i}>{p}</Text>
              ))}
            </SectionCard>

            <SectionCard>
              <SectionTitle>
                <Projector /> Entrega
              </SectionTitle>
              <Text>{content.entrega}</Text>
            </SectionCard>
          </SectionRow>

          <SectionCard>
            <SectionTitle>
              <Trophy size={20} /> Achievements
            </SectionTitle>
            {content.achievements.map((a, i) => (
              <Text key={i}>{a}</Text>
            ))}
          </SectionCard>

          {(project.github || project.liveUrl) && (
            <LinkBar>
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer">
                  Código no GitHub
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Ver ao vivo
                </a>
              )}
            </LinkBar>
          )}
        </ContentStack>
      </Container>
    </PageContainer>
  );
}
