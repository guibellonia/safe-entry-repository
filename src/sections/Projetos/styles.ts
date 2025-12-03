import { theme } from "@/constants/theme";
import styled from "styled-components";

export const ProjectsContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 2rem;
  padding: 6rem 1rem 4rem 1rem;
  /* background: radial-gradient(
    circle at right,
    ${theme.colors.primary},
    ${theme.colors.background} 20%
  ); */
  @media ${theme.media.tablet} {
    /* background: radial-gradient(
      circle at right,
      ${theme.colors.primary},
      ${theme.colors.background} 40%
    ); */
  }
`;
