import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { skills } = body;

    if (!skills) {
      return NextResponse.json(
        { error: "No skills provided" },
        { status: 400 }
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock job matching (in real app, this would use Adzuna API)
    const mockJobs = [
      {
        id: "1",
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        salary: "$120k - $160k",
        matchScore: 95,
        description: "Looking for an experienced React developer to join our team...",
        skills: ["React", "TypeScript", "JavaScript", "Node.js"],
        posted: "2 days ago",
      },
      {
        id: "2",
        title: "Full Stack Engineer",
        company: "StartupXYZ",
        location: "Remote",
        salary: "$100k - $140k",
        matchScore: 88,
        description: "Join our fast-growing startup as a full-stack engineer...",
        skills: ["JavaScript", "React", "Python", "SQL"],
        posted: "5 days ago",
      },
      {
        id: "3",
        title: "Software Engineer",
        company: "MegaCompany Ltd",
        location: "New York, NY",
        salary: "$110k - $150k",
        matchScore: 82,
        description: "We're seeking a talented software engineer to build scalable applications...",
        skills: ["JavaScript", "TypeScript", "Node.js", "SQL"],
        posted: "1 week ago",
      },
      {
        id: "4",
        title: "React Developer",
        company: "Digital Solutions",
        location: "Austin, TX",
        salary: "$95k - $130k",
        matchScore: 78,
        description: "Help us build amazing user experiences with React...",
        skills: ["React", "JavaScript", "TypeScript"],
        posted: "3 days ago",
      },
      {
        id: "5",
        title: "Frontend Engineer",
        company: "CloudTech",
        location: "Seattle, WA",
        salary: "$105k - $145k",
        matchScore: 75,
        description: "Looking for a frontend engineer passionate about performance...",
        skills: ["React", "JavaScript", "Node.js"],
        posted: "1 week ago",
      },
    ];

    return NextResponse.json({
      success: true,
      jobs: mockJobs,
      totalMatches: mockJobs.length,
    });
  } catch (error) {
    console.error("Error matching jobs:", error);
    return NextResponse.json(
      { error: "Failed to match jobs" },
      { status: 500 }
    );
  }
}