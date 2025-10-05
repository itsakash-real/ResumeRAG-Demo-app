import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock skill extraction (in real app, this would use Gemini API)
    const mockSkills = {
      technical: [
        { name: "JavaScript", level: "Advanced", years: 5 },
        { name: "React", level: "Advanced", years: 4 },
        { name: "TypeScript", level: "Intermediate", years: 3 },
        { name: "Node.js", level: "Advanced", years: 4 },
        { name: "Python", level: "Intermediate", years: 2 },
        { name: "SQL", level: "Intermediate", years: 3 },
      ],
      soft: [
        "Communication",
        "Team Leadership",
        "Problem Solving",
        "Project Management",
        "Agile Methodologies",
      ],
      experience: {
        totalYears: 5,
        roles: [
          "Senior Frontend Developer",
          "Full Stack Developer",
          "Software Engineer",
        ],
      },
    };

    return NextResponse.json({
      success: true,
      skills: mockSkills,
      fileName: file.name,
    });
  } catch (error) {
    console.error("Error processing CV:", error);
    return NextResponse.json(
      { error: "Failed to process CV" },
      { status: 500 }
    );
  }
}