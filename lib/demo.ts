export const demoUser = {
  id: "demo-user-123",
  name: "Ahunna Demo",
  email: "demo@example.com",
};

export const demoInterview = {
  id: "interview-1",
  role: "Frontend Engineer",
  type: "Technical",
  techStack: ["React", "Next.js", "TypeScript"],
  createdAt: new Date().toISOString(),
  questions: [
    "Explain useEffect to a beginner.",
    "How does React render under the hood?",
  ],
  feedback: {
    totalScore: 87,
    strengths: ["Clear communication", "Logical explanation structure"],
    improvementAreas: ["More detail when explaining advanced hooks"],
    finalAssessment: "Strong intermediate candidate with high potential.",
  },
};
