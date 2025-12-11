import styled from "styled-components";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { keyframes } from 'styled-components';

const glowPulse = keyframes`
   rgba(0, 213, 255, 0.3)
`;

const Section = styled.section`
  background-color: #2e52c1ff;
  padding: 6rem 2rem;
  text-align: center;
  color: #eafcff;
`;

const CardsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 4rem;
  flex-wrap: wrap;
  margin-top: 3rem;
`;

const FeatureCard = styled.div`
  background: #223a83ff;
  border-radius: 20px;
  padding: 2rem;
  width: 300px;
  box-shadow: 0 10px 20px hsla(229, 100%, 50%, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 30px rgba(0, 213, 255, 0.3);
  }
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const LoginButton = styled.button`
  font-size: 1.5rem;
  padding: 1rem 3rem;
  border: 2px solid #ffffffff;
  background-color: transparent;
  color: #ffffffff;
  border-radius: 50px;
  cursor: pointer;
  animation: ${glowPulse} 2s infinite ease-in-out;
  transition: 0.4s ease;

  &:hover {
    background: #0084ffff;
    color: #001d2f;
    box-shadow: 0 0 40px #ffffffff;
  }
`;

export default function Courses() {
  const navigate = useNavigate();

  return (
    <>
    <Navbar/>
    <Section id="features">
      <Title>Simulations</Title>
      <CardsContainer>
        <FeatureCard>
          <h1>Business</h1>
          <p>This business simulation teaches students how organizations operate and prepares them with skills in management, finance, and problem-solving for real-world careers.
</p>
        </FeatureCard>
        <FeatureCard>
          <h1>Education</h1>
          <p>This education simulation prepares students to understand how people learn and equips them with the skills to teach, support, and guide learners in school and community settings.
</p>
        </FeatureCard>
        <FeatureCard>
            <h1>Law</h1>
            <p>This law simulation focuses on understanding legal systems, rights, and justice while building skills in critical thinking, argumentation, and interpreting laws for real-world issues.
</p>
        </FeatureCard>
                <FeatureCard>
          <h1>Engineering</h1>
          <p>This engineering simulation teaches students how to design, build, and improve systems and technologies using math, science, and creative problem-solving to address real-world challenges.
</p>
        </FeatureCard>
        <FeatureCard>
          <h1>Medicine</h1>
          <p>This medicine simulation focuses on understanding the human body and developing the knowledge and skills needed to diagnose, treat, and care for patients.
</p>
        </FeatureCard>
        <FeatureCard>
            <h1>Math</h1>
            <p>This math simulation develops strong analytical and problem-solving skills by studying patterns, structures, and logical reasoning used to understand and model real-world situations.
</p>
        </FeatureCard>
        <LoginButton onClick={() => navigate('/OdysseyAI')}>
              Odyssey AI
        </LoginButton>
      </CardsContainer>
    </Section>
    </>

  );
};
