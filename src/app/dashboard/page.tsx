"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Upload,
  FileText,
  Briefcase,
  TrendingUp,
  LogOut,
  Loader2,
  CheckCircle2,
  MapPin,
  DollarSign,
  Sparkles,
  Brain,
  Zap,
  Star,
} from "lucide-react";

interface Skill {
  name: string;
  level: string;
  years: number;
}

interface Skills {
  technical: Skill[];
  soft: string[];
  experience: {
    totalYears: number;
    roles: string[];
  };
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  description: string;
  skills: string[];
  posted: string;
}

// Animated background particles
function BackgroundParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0],
            y: ["100%", "-10%"],
            x: [0, Math.random() * 50 - 25],
          }}
          transition={{
            duration: Math.random() * 5 + 8,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
          style={{
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [skills, setSkills] = useState<Skills | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [matchingJobs, setMatchingJobs] = useState(false);
  const [step, setStep] = useState<"upload" | "skills" | "jobs">("upload");
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/process-cv", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSkills(data.skills);
        setStep("skills");
        handleMatchJobs(data.skills);
      }
    } catch (error) {
      console.error("Error uploading CV:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMatchJobs = async (extractedSkills: Skills) => {
    setMatchingJobs(true);

    try {
      const response = await fetch("/api/match-jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ skills: extractedSkills }),
      });

      const data = await response.json();

      if (data.success) {
        setJobs(data.jobs);
        setStep("jobs");
      }
    } catch (error) {
      console.error("Error matching jobs:", error);
    } finally {
      setMatchingJobs(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    router.push("/login");
  };

  const handleReset = () => {
    setFile(null);
    setSkills(null);
    setJobs([]);
    setStep("upload");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      <BackgroundParticles />

      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl sticky top-0"
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <FileText className="w-6 h-6 text-blue-400" />
            </motion.div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              ResumeRAG
            </h1>
          </motion.div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleLogout}
            className="border-white/20 hover:bg-white/10 text-white"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl relative z-40">
        {/* Progress Steps */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-center gap-4">
            {["Upload CV", "Extract Skills", "Match Jobs"].map((label, index) => {
              const stepValue = ["upload", "skills", "jobs"][index];
              const isActive = step === stepValue;
              const isCompleted =
                (step === "skills" && index === 0) ||
                (step === "jobs" && index <= 1);

              return (
                <div key={label} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={{
                        scale: isActive ? 1.2 : 1,
                      }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white relative overflow-hidden ${
                        isActive || isCompleted
                          ? "bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg shadow-blue-500/50"
                          : "bg-white/10"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          style={{ opacity: 0.3 }}
                        />
                      )}
                      {isCompleted ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <CheckCircle2 className="w-6 h-6" />
                        </motion.div>
                      ) : (
                        <span className="relative z-10">{index + 1}</span>
                      )}
                    </motion.div>
                    <span className="text-sm mt-2 font-medium text-blue-200/80">{label}</span>
                  </div>
                  {index < 2 && (
                    <motion.div
                      className="w-32 h-1 mx-4 rounded-full bg-white/10 overflow-hidden"
                      initial={false}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                        initial={{ width: "0%" }}
                        animate={{ width: isCompleted ? "100%" : "0%" }}
                        transition={{ duration: 0.5 }}
                      />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Step 1: Upload CV */}
          {step === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="max-w-2xl mx-auto bg-white/5 backdrop-blur-2xl border-white/10 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10"
                  animate={{
                    background: [
                      "radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.1), transparent 50%)",
                      "radial-gradient(circle at 100% 100%, rgba(168, 85, 247, 0.1), transparent 50%)",
                      "radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.1), transparent 50%)",
                    ],
                  }}
                  transition={{ duration: 8, repeat: Infinity }}
                />
                
                <CardHeader className="relative">
                  <CardTitle className="flex items-center gap-2 text-white">
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Upload className="w-5 h-5 text-blue-400" />
                    </motion.div>
                    Upload Your Resume
                  </CardTitle>
                  <CardDescription className="text-blue-200/70">
                    Upload your CV to unlock AI-powered insights
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 relative">
                  <motion.div
                    className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
                      dragActive
                        ? "border-blue-400 bg-blue-500/10 scale-105"
                        : file
                        ? "border-green-400 bg-green-500/10"
                        : "border-white/20 hover:border-blue-400/50 bg-white/5"
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    whileHover={{ scale: 1.02 }}
                  >
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                      id="cv-upload"
                    />
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      <motion.div
                        animate={file ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        <FileText className={`w-16 h-16 mx-auto mb-4 ${file ? "text-green-400" : "text-blue-400"}`} />
                      </motion.div>
                      <p className="text-lg font-medium mb-2 text-white">
                        {file ? (
                          <span className="flex items-center justify-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                            {file.name}
                          </span>
                        ) : dragActive ? (
                          "Drop your file here"
                        ) : (
                          "Click to upload or drag and drop"
                        )}
                      </p>
                      <p className="text-sm text-blue-300/70">
                        PDF, DOC, or DOCX (Max 5MB)
                      </p>
                    </label>
                  </motion.div>

                  <Button
                    onClick={handleUpload}
                    disabled={!file || loading}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/50 relative overflow-hidden group h-14 text-lg"
                    size="lg"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Brain className="w-5 h-5" />
                        </motion.div>
                        AI Processing...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 relative z-10">
                        <Zap className="w-5 h-5" />
                        Extract Skills with AI
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <Sparkles className="w-5 h-5" />
                        </motion.div>
                      </span>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 2 & 3: Skills & Jobs */}
          {(step === "skills" || step === "jobs") && skills && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Skills Section */}
              <Card className="bg-white/5 backdrop-blur-2xl border-white/10 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"
                />
                
                <CardHeader className="relative">
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2 text-white">
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      >
                        <Brain className="w-6 h-6 text-blue-400" />
                      </motion.div>
                      AI-Extracted Skills
                    </CardTitle>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handleReset}
                        className="border-white/20 hover:bg-white/10 text-white"
                      >
                        Upload New CV
                      </Button>
                    </motion.div>
                  </div>
                  <CardDescription className="text-blue-200/70 flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    {skills.experience.totalYears} years of professional experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 relative">
                  <div>
                    <h3 className="font-semibold mb-4 text-lg text-blue-200 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-yellow-400" />
                      Technical Skills
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {skills.technical.map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1, type: "spring" }}
                          className="space-y-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:border-blue-400/50 transition-all"
                          whileHover={{ scale: 1.03, y: -2 }}
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-white">{skill.name}</span>
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                            >
                              <Badge 
                                variant="secondary" 
                                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0"
                              >
                                {skill.level}
                              </Badge>
                            </motion.div>
                          </div>
                          <Progress 
                            value={(skill.years / 5) * 100} 
                            className="h-2 bg-white/10"
                          />
                          <p className="text-xs text-blue-300/70 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {skill.years} years experience
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-4 text-lg text-blue-200 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-400" />
                      Soft Skills
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {skills.soft.map((skill, index) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05, type: "spring", stiffness: 200 }}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <Badge 
                            variant="outline" 
                            className="border-white/20 text-white hover:border-purple-400/50 hover:bg-purple-500/10 transition-all px-4 py-2 text-sm"
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Jobs Section */}
              {matchingJobs ? (
                <Card className="bg-white/5 backdrop-blur-2xl border-white/10">
                  <CardContent className="py-16 text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Brain className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                    </motion.div>
                    <motion.p 
                      className="text-blue-200/80 text-lg"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      AI is finding your perfect matches...
                    </motion.p>
                  </CardContent>
                </Card>
              ) : jobs.length > 0 ? (
                <div className="space-y-6">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between"
                  >
                    <h2 className="text-3xl font-bold flex items-center gap-3 text-white">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Briefcase className="w-8 h-8 text-blue-400" />
                      </motion.div>
                      Perfect Matches
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 text-lg px-4 py-1">
                        {jobs.length} Jobs
                      </Badge>
                    </h2>
                  </motion.div>

                  <div className="grid gap-6">
                    {jobs.map((job, index) => (
                      <motion.div
                        key={job.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                        whileHover={{ scale: 1.02, y: -5 }}
                      >
                        <Card className="bg-white/5 backdrop-blur-2xl border-white/10 hover:border-blue-400/50 transition-all relative overflow-hidden group">
                          {/* Animated gradient on hover */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100"
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{ duration: 3, repeat: Infinity }}
                          />
                          
                          <CardHeader className="relative">
                            <div className="flex justify-between items-start">
                              <div className="space-y-2">
                                <CardTitle className="text-white text-xl">{job.title}</CardTitle>
                                <CardDescription className="text-blue-200/70 text-base">
                                  {job.company}
                                </CardDescription>
                              </div>
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                              >
                                <Badge
                                  className={`text-base px-4 py-2 ${
                                    job.matchScore >= 90
                                      ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                      : job.matchScore >= 80
                                      ? "bg-gradient-to-r from-blue-500 to-purple-500"
                                      : "bg-gradient-to-r from-purple-500 to-pink-500"
                                  } text-white border-0 shadow-lg`}
                                >
                                  <Star className="w-4 h-4 mr-1" />
                                  {job.matchScore}% Match
                                </Badge>
                              </motion.div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4 relative">
                            <p className="text-sm text-blue-100/80">
                              {job.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                              {job.skills.map((skill, skillIndex) => (
                                <motion.div
                                  key={skill}
                                  initial={{ opacity: 0, scale: 0 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                                  whileHover={{ scale: 1.1 }}
                                >
                                  <Badge 
                                    variant="outline" 
                                    className="border-blue-400/30 text-blue-200 bg-blue-500/10"
                                  >
                                    {skill}
                                  </Badge>
                                </motion.div>
                              ))}
                            </div>

                            <div className="flex items-center justify-between text-sm pt-2">
                              <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1 text-blue-300/80">
                                  <MapPin className="w-4 h-4" />
                                  {job.location}
                                </span>
                                <span className="flex items-center gap-1 text-green-300/80">
                                  <DollarSign className="w-4 h-4" />
                                  {job.salary}
                                </span>
                              </div>
                              <span className="text-blue-300/60">
                                {job.posted}
                              </span>
                            </div>

                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                              <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/30 relative overflow-hidden group">
                                <motion.div
                                  className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400"
                                  initial={{ x: "-100%" }}
                                  whileHover={{ x: "100%" }}
                                  transition={{ duration: 0.5 }}
                                  style={{ opacity: 0.3 }}
                                />
                                <span className="relative">Apply Now</span>
                              </Button>
                            </motion.div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}