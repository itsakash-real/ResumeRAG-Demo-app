"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, FileText, Briefcase, Key, Globe, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function APIDocsPage() {
  const apiEndpoints = [
    {
      method: "POST",
      endpoint: "/api/process-cv",
      description: "Upload CV and extract skills using AI",
      requestBody: {
        file: "FormData with CV file (PDF, DOC, DOCX)"
      },
      response: {
        success: true,
        skills: {
          technical: [
            { name: "React", level: "Expert", years: 5 },
            { name: "Node.js", level: "Advanced", years: 4 }
          ],
          soft: ["Leadership", "Communication"],
          experience: {
            totalYears: 5,
            roles: ["Senior Developer", "Team Lead"]
          }
        }
      }
    },
    {
      method: "POST",
      endpoint: "/api/match-jobs",
      description: "Match extracted skills with relevant job opportunities",
      requestBody: {
        skills: {
          technical: "Array of technical skills",
          soft: "Array of soft skills",
          experience: "Experience object"
        }
      },
      response: {
        success: true,
        jobs: [
          {
            id: "job_1",
            title: "Senior React Developer",
            company: "TechCorp",
            location: "Remote",
            salary: "$120K - $150K",
            matchScore: 95,
            description: "Job description...",
            skills: ["React", "Node.js"],
            posted: "2 days ago"
          }
        ]
      }
    }
  ];

  const demoCredentials = {
    email: "admin@mail.com",
    password: "admin123"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              ResumeRAG
            </h1>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" className="border-white/20 hover:bg-white/10 text-white">
              Try Dashboard
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Title */}
          <div className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-4"
            >
              <Code className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-5xl font-bold">API Documentation</h1>
            <p className="text-xl text-blue-200/70">
              Complete API access for hackathon judges and integration
            </p>
          </div>

          {/* Demo Access Card */}
          <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Key className="w-5 h-5 text-green-400" />
                Demo Access Credentials
              </CardTitle>
              <CardDescription className="text-green-200/70">
                Use these credentials to access the full application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <p className="text-sm text-blue-300/70 mb-1">Email</p>
                  <code className="text-lg text-green-400 font-mono">{demoCredentials.email}</code>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <p className="text-sm text-blue-300/70 mb-1">Password</p>
                  <code className="text-lg text-green-400 font-mono">{demoCredentials.password}</code>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-green-300">
                <CheckCircle className="w-4 h-4" />
                <span>Full access to all features including CV upload, skill extraction, and job matching</span>
              </div>
            </CardContent>
          </Card>

          {/* Base URL */}
          <Card className="bg-white/5 backdrop-blur-2xl border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Globe className="w-5 h-5 text-blue-400" />
                Base URL
              </CardTitle>
            </CardHeader>
            <CardContent>
              <code className="block bg-black/30 p-4 rounded-lg text-blue-300 font-mono">
                https://your-app.vercel.app
              </code>
              <p className="mt-3 text-sm text-blue-200/70">
                Replace with your deployed Vercel URL after deployment
              </p>
            </CardContent>
          </Card>

          {/* API Endpoints */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold flex items-center gap-2">
              <Code className="w-7 h-7 text-purple-400" />
              API Endpoints
            </h2>

            {apiEndpoints.map((endpoint, index) => (
              <motion.div
                key={endpoint.endpoint}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-white/5 backdrop-blur-2xl border-white/10">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className="bg-blue-600 text-white font-mono">
                            {endpoint.method}
                          </Badge>
                          <code className="text-lg text-blue-300 font-mono">
                            {endpoint.endpoint}
                          </code>
                        </div>
                        <CardDescription className="text-blue-200/70">
                          {endpoint.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Request Body */}
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-blue-200">Request Body:</h4>
                      <pre className="bg-black/40 p-4 rounded-lg overflow-x-auto text-sm">
                        <code className="text-green-300">
                          {JSON.stringify(endpoint.requestBody, null, 2)}
                        </code>
                      </pre>
                    </div>

                    {/* Response */}
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-blue-200">Response:</h4>
                      <pre className="bg-black/40 p-4 rounded-lg overflow-x-auto text-sm">
                        <code className="text-blue-300">
                          {JSON.stringify(endpoint.response, null, 2)}
                        </code>
                      </pre>
                    </div>

                    {/* cURL Example */}
                    <div>
                      <h4 className="text-sm font-semibold mb-2 text-blue-200">Example cURL:</h4>
                      <pre className="bg-black/40 p-4 rounded-lg overflow-x-auto text-sm">
                        <code className="text-yellow-300">
                          {endpoint.method === "POST" && endpoint.endpoint.includes("process-cv")
                            ? `curl -X POST https://your-app.vercel.app${endpoint.endpoint} \\
  -F "file=@resume.pdf"`
                            : `curl -X POST https://your-app.vercel.app${endpoint.endpoint} \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(endpoint.requestBody, null, 2)}'`}
                        </code>
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Integration Guide */}
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white">🎯 For Hackathon Judges</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <p className="font-medium text-white">1. Access the Web App</p>
                  <p className="text-sm text-purple-200/70">Visit the deployed URL and login with demo credentials</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <p className="font-medium text-white">2. Test the Workflow</p>
                  <p className="text-sm text-purple-200/70">Upload a CV → View extracted skills → See job matches</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <p className="font-medium text-white">3. Try the API Endpoints</p>
                  <p className="text-sm text-purple-200/70">Use cURL or Postman to test the API endpoints directly</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 mt-0.5" />
                <div>
                  <p className="font-medium text-white">4. Review the Code</p>
                  <p className="text-sm text-purple-200/70">GitHub repository link provided in submission</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technologies Used */}
          <Card className="bg-white/5 backdrop-blur-2xl border-white/10">
            <CardHeader>
              <CardTitle className="text-white">🛠️ Tech Stack</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Next.js 15", "React 18", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini AI", "Adzuna API", "Vercel"].map((tech) => (
                  <Badge key={tech} variant="outline" className="border-white/20 text-blue-200">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 backdrop-blur-xl mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-blue-200/60">
          <p>© 2024 ResumeRAG. Hackathon Demo Project.</p>
        </div>
      </footer>
    </div>
  );
}