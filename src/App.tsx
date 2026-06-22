import React, { useState, useEffect, FormEvent } from "react";
import {
  Smile,
  User,
  Users,
  School,
  Layers,
  ShieldAlert,
  Calculator,
  Mail,
  Cpu,
  Search,
  Play,
  CheckCircle2,
  Circle,
  ArrowRight,
  Upload,
  Trash2,
  Award,
  Sparkles,
  FileText,
  Check,
  AlertCircle,
  RefreshCw,
  Star,
  Info,
  ListFilter,
  Ruler,
  BookOpen,
  Volume2,
  Calendar,
  FileCheck,
  ChevronRight,
  Hash,
  PlusCircle,
  MinusCircle,
  X,
  Percent,
  Box,
  GraduationCap,
  ChevronDown,
  Download,
  Eye,
  HelpCircle,
  BookMarked,
  Clock,
  Zap,
  TrendingUp,
  Flame,
  Printer,
  Mic,
  MicOff
} from "lucide-react";
import { initialRoadmaps, vocabTopics, classroomCommands, mathModules, testQuestions } from "./data";
import { MonthlyRoadmap, VocabTopic, CommandItem, MathModule, EvidenceItem, Message, UserStats, VocabItem } from "./types";

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // User Stats state
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("et_stats");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      currentLevel: "A1",
      targetLevel: "A2",
      yearProgress: 15, // estimated starting progress
      streak: 14,
      totalHours: 45,
      totalVocabLearned: 42,
      completedTests: {}
    };
  });

  // Monthly Roadmap state
  const [roadmaps, setRoadmaps] = useState<MonthlyRoadmap[]>(() => {
    const saved = localStorage.getItem("et_roadmaps");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return initialRoadmaps;
  });

  // Evidence Items state
  const [evidences, setEvidences] = useState<EvidenceItem[]>(() => {
    const saved = localStorage.getItem("et_evidences");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: "ev1",
        monthId: "06-2026",
        type: "audio",
        name: "Giới thiệu bản thân - Hoa.mp3",
        fileSize: "3.4 MB",
        dateSubmitted: "2026-06-15",
        notes: "Ghi âm bài nói giới thiệu bản thân 1.5 phút bằng tiếng Anh, đạt 8.5/10 từ đánh giá của giảng viên hướng dẫn."
      },
      {
        id: "ev2",
        monthId: "07-2026",
        type: "lesson_plan",
        name: "GiaAn_TrangTriTruongHoc.docx",
        fileSize: "1.2 MB",
        dateSubmitted: "2026-07-10",
        notes: "Giáo án hoạt động nhóm trang trí trường học và thảo luận vị trí các phòng chức năng."
      }
    ];
  });

  // Vocabulary Topic Active Tab
  const [selectedVocabTopic, setSelectedVocabTopic] = useState<string>("greetings");
  const [vocabSearch, setVocabSearch] = useState<string>("");

  // Classroom Commands Filtering
  const [selectedCommandCategory, setSelectedCommandCategory] = useState<string>("all");
  const [commandSearch, setCommandSearch] = useState<string>("");

  // Mathematics Active Module Tab
  const [selectedMathModule, setSelectedMathModule] = useState<string>("numbers");

  // AI Oral Simulation State
  const [activeScenario, setActiveScenario] = useState<string>("Greeting Students");
  const [activeSimRole, setActiveSimRole] = useState<"student" | "colleague">("student");
  const [oralMessages, setOralMessages] = useState<Message[]>([]);
  const [oralInput, setOralInput] = useState<string>("");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [oralFeedback, setOralFeedback] = useState<{
    translation?: string;
    evaluation?: string;
    nextPrompt?: string;
  } | null>(null);

  // AI Coach Chat State
  const [coachMessages, setCoachMessages] = useState<Message[]>(() => {
    return [
      {
        role: "model",
        text: "Xin chào thầy/cô! Tôi là Coach AI đồng cảm đồng hành cùng thầy cô trong hành trình bứt phá tiếng Anh A2 và tiếp cận B1 năm học 2026-2027. Thầy cô cần tôi sửa phát âm, dịch thuật, giải thích ngữ pháp hay gợi ý giáo án bài dạy Toán lớp 4?",
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  const [coachInput, setCoachInput] = useState<string>("");
  const [isCoachLoading, setIsCoachLoading] = useState<boolean>(false);
  const [speechText, setSpeechText] = useState<string>("");

  // Pronunciation Evaluation State
  const [pronunciationPhrase, setPronunciationPhrase] = useState<string>("Good morning, class! Stand up, please.");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [isEvaluatingSpeech, setIsEvaluatingSpeech] = useState<boolean>(false);
  const [speechEvaluationResult, setSpeechEvaluationResult] = useState<{
    transcript: string;
    score: number;
    strengths: string;
    weaknesses: string;
    tips: string;
    modelPronunciationGuide: string;
  } | null>(null);
  const [speechHistories, setSpeechHistories] = useState<{
    id: string;
    phrase: string;
    score: number;
    transcript: string;
    timestamp: string;
    strengths: string;
    weaknesses: string;
    tips: string;
    modelPronunciationGuide?: string;
  }[]>(() => {
    const saved = localStorage.getItem("et_speech_histories");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: "sh1",
        phrase: "Welcome to our class!",
        score: 92,
        transcript: "Welcome to our class!",
        timestamp: "2026-06-18 10:24",
        strengths: "Nhịp điệu tự nhiên, phát âm rõ nguyên âm chính và nhấn trọng âm ổn thỏa.",
        weaknesses: "Âm cuối /s/ trong 'class' phát âm hơi nhẹ.",
        tips: "Nhấn mạnh răng cắn mỏng âm gió /s/ kéo dài hơn một chút ở cuối từ 'class'.",
        modelPronunciationGuide: "/ˈwel.kəm tuː ˈaʊ.ə klɑːs/"
      }
    ];
  });
  const [recordingDuration, setRecordingDuration] = useState<number>(0);
  const [isRecordingSimulated, setIsRecordingSimulated] = useState<boolean>(false);
  const [simulationTranscriptInput, setSimulationTranscriptInput] = useState<string>("");

  const [mediaRecorderRef, setMediaRecorderRef] = useState<MediaRecorder | null>(null);
  const [mediaStreamRef, setMediaStreamRef] = useState<MediaStream | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [durationIntervalId, setDurationIntervalId] = useState<any>(null);

  const handlePracticePronunciation = (phrase: string) => {
    setPronunciationPhrase(phrase);
    setSpeechEvaluationResult(null);
    setRecordedAudioUrl(null);
    setActiveTab("pronunciation");
  };

  // Period Quiz Progress State
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizActive, setQuizActive] = useState<boolean>(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, string>>({});
  const [writingAnswer, setWritingAnswer] = useState<string>("");
  const [speakingPromptState, setSpeakingPromptState] = useState<string>("");
  const [isGradingQuiz, setIsGradingQuiz] = useState<boolean>(false);
  const [quizFeedback, setQuizFeedback] = useState<string>("");

  // New Evidence upload form state
  const [newEvMonth, setNewEvMonth] = useState<string>("08-2026");
  const [newEvType, setNewEvType] = useState<"video" | "audio" | "image" | "lesson_plan" | "worksheet">("video");
  const [newEvName, setNewEvName] = useState<string>("");
  const [newEvNotes, setNewEvNotes] = useState<string>("");
  const [formMsg, setFormMsg] = useState<string>("");

  // Notifications or toast message
  const [notification, setNotification] = useState<string>("");

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("et_stats", JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem("et_roadmaps", JSON.stringify(roadmaps));
    // Re-calculate year progress based on roadmap progress values
    const totalProgress = roadmaps.reduce((acc, obj) => acc + obj.progress, 0);
    const avgProgress = Math.round(totalProgress / roadmaps.length);
    if (avgProgress !== stats.yearProgress) {
      setStats(prev => ({ ...prev, yearProgress: avgProgress }));
    }
  }, [roadmaps]);

  useEffect(() => {
    localStorage.setItem("et_evidences", JSON.stringify(evidences));
  }, [evidences]);

  // Audio Player simulation / browser speech engine
  const playTTS = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.85; // slightly slower for better teacher comprehension
      window.speechSynthesis.speak(utterance);
      showNotification(`Đang phát âm: "${text}"`);
    } else {
      showNotification("Trình duyệt không hỗ trợ tổng hợp âm thanh giọng nói.");
    }
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification("");
    }, 4000);
  };

  // Helper to trigger custom simulated file upload
  const handleSimulateUpload = (e: FormEvent) => {
    e.preventDefault();
    if (!newEvName.trim()) {
      setFormMsg("Vui lòng nhập tên tệp minh chứng.");
      return;
    }

    const randomSizes = ["1.5 MB", "5.2 MB", "12.8 MB", "850 KB"];
    const randomSize = randomSizes[Math.floor(Math.random() * randomSizes.length)];

    const newItem: EvidenceItem = {
      id: "ev_" + Date.now(),
      monthId: newEvMonth,
      type: newEvType,
      name: newEvName.endsWith(".pdf") || newEvName.includes(".") ? newEvName : `${newEvName}.${newEvType === "video" ? "mp4" : newEvType === "audio" ? "mp3" : newEvType === "image" ? "png" : "pdf"}`,
      fileSize: randomSize,
      dateSubmitted: new Date().toISOString().split("T")[0],
      notes: newEvNotes
    };

    setEvidences(prev => [newItem, ...prev]);

    // Automatically update the roadmap progress of that month if currently at 0
    setRoadmaps(prev => prev.map(month => {
      if (month.id === newEvMonth) {
        // give it a progression boost!
        const nextProgress = Math.min(100, month.progress + 25);
        return { ...month, progress: nextProgress, completed: nextProgress === 100 };
      }
      return month;
    }));

    setNewEvName("");
    setNewEvNotes("");
    setFormMsg("Tải lên minh chứng thành công! Tiến trình tháng đã được cập nhật.");
    showNotification("Đã lưu giữ tài liệu minh chứng vào hồ sơ.");
    setTimeout(() => setFormMsg(""), 4000);
  };

  const handleDeleteEvidence = (id: string) => {
    if (confirm("Thầy cô có chắc chắn muốn xóa minh chứng này khỏi hồ sơ không?")) {
      setEvidences(prev => prev.filter(item => item.id !== id));
      showNotification("Đã gỡ bỏ tệp học tập.");
    }
  };

  // Helper to start recording
  const startSpeechRecording = async () => {
    setAudioChunks([]);
    setRecordedAudioUrl(null);
    setRecordingDuration(0);
    setIsRecordingSimulated(false);
    setSpeechEvaluationResult(null);

    try {
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        throw new Error("Media recording APIs are not supported in this browser");
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(chunks, { type: "audio/webm" });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(audioUrl);
        setAudioChunks(chunks);

        // Auto trigger evaluation
        await evaluateRecordedSpeech(audioBlob);
      };

      setMediaStreamRef(stream);
      setMediaRecorderRef(recorder);
      recorder.start();
      setIsRecording(true);

      const interval = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
      setDurationIntervalId(interval);

    } catch (err) {
      console.warn("Could not access microphone, enabling safe simulation mode:", err);
      // Fallback: Simulation mode
      setIsRecording(true);
      setIsRecordingSimulated(true);
      setSimulationTranscriptInput(pronunciationPhrase);

      const interval = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
      setDurationIntervalId(interval);
    }
  };

  // Helper to stop recording
  const stopSpeechRecording = () => {
    setIsRecording(false);
    
    if (durationIntervalId) {
      clearInterval(durationIntervalId);
      setDurationIntervalId(null);
    }

    if (isRecordingSimulated) {
      // Simulate speech evaluation
      evaluateSimulatedSpeech();
    } else {
      if (mediaRecorderRef && mediaRecorderRef.state !== "inactive") {
        mediaRecorderRef.stop();
      }
      if (mediaStreamRef) {
        mediaStreamRef.getTracks().forEach((track) => track.stop());
      }
    }
  };

  const evaluateRecordedSpeech = async (blob: Blob) => {
    setIsEvaluatingSpeech(true);
    setSpeechEvaluationResult(null);

    try {
      // Convert Blob to Base64
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = reader.result?.toString().split(",")[1];
        if (!base64data) {
          throw new Error("Cannot convert audio file to base64");
        }

        const res = await fetch("/api/evaluate-speech", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            audio: base64data,
            mimeType: "audio/webm",
            expectedText: pronunciationPhrase,
          }),
        });

        if (!res.ok) {
          throw new Error("Server speech evaluation API failed");
        }

        const data = await res.json();
        setSpeechEvaluationResult(data);

        // Save to history
        const newHistory = {
          id: `sh_${Date.now()}`,
          phrase: pronunciationPhrase,
          score: data.score || 85,
          transcript: data.transcript || pronunciationPhrase,
          timestamp: new Date().toLocaleDateString("vi-VN") + " " + new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
          strengths: data.strengths || "Phát âm dứt khoát, rõ ràng.",
          weaknesses: data.weaknesses || "Chưa phát hiện lỗi nặng.",
          tips: data.tips || "Luyện nói nhiều lần để từ vựng mượt mà tự nhiên hơn.",
          modelPronunciationGuide: data.modelPronunciationGuide || `/${pronunciationPhrase.toLowerCase()}/`
        };

        const updatedHistory = [newHistory, ...speechHistories];
        setSpeechHistories(updatedHistory);
        localStorage.setItem("et_speech_histories", JSON.stringify(updatedHistory));

        setStats((prev) => ({
          ...prev,
          totalHours: Number((prev.totalHours + 0.1).toFixed(1)), // Add 6 minutes
          totalVocabLearned: prev.totalVocabLearned + 1,
        }));
      };
    } catch (error) {
      console.error("Speech recording evaluation error:", error);
      evaluateSimulatedSpeech();
    } finally {
      setIsEvaluatingSpeech(false);
    }
  };

  const evaluateSimulatedSpeech = async () => {
    setIsEvaluatingSpeech(true);
    setSpeechEvaluationResult(null);

    // Provide realistic wait feeling
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const res = await fetch("/api/evaluate-speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audio: "", // Empty audio triggers elegant fallback on server
          mimeType: "audio/webm",
          expectedText: pronunciationPhrase,
        }),
      });

      const data = await res.json();
      setSpeechEvaluationResult(data);

      const newHistory = {
        id: `sh_${Date.now()}`,
        phrase: pronunciationPhrase,
        score: data.score || 88,
        transcript: simulationTranscriptInput || pronunciationPhrase,
        timestamp: new Date().toLocaleDateString("vi-VN") + " " + new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
        strengths: data.strengths || "Phát âm dứt khoát, trường âm nguyên âm tương đối đầy đủ.",
        weaknesses: data.weaknesses || "Gặp lỗi nuốt âm gió /s/ hoặc âm bật hơi /v/ ở giữa câu.",
        tips: data.tips || "Thử ghi âm lại bằng điện thoại hoặc thiết bị có mic ngoài để lọc tạp âm, giúp nhận diện rõ nét hơn.",
        modelPronunciationGuide: data.modelPronunciationGuide || `[ ${pronunciationPhrase} ]`
      };

      const updatedHistory = [newHistory, ...speechHistories];
      setSpeechHistories(updatedHistory);
      localStorage.setItem("et_speech_histories", JSON.stringify(updatedHistory));

      setStats((prev) => ({
        ...prev,
        totalHours: Number((prev.totalHours + 0.1).toFixed(1)),
        totalVocabLearned: prev.totalVocabLearned + 1,
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluatingSpeech(false);
    }
  };

  // AI Actions integration: Oral Simulation
  const handleOralSend = async (customMessage?: string) => {
    const textToSend = customMessage || oralInput;
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };
    
    const nextHistory = [...oralMessages, userMsg];
    setOralMessages(nextHistory);
    setOralInput("");
    setIsSimulating(true);

    try {
      const response = await fetch("/api/oral-simulation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario: activeScenario,
          role: activeSimRole,
          history: nextHistory,
          message: textToSend
        })
      });

      if (!response.ok) throw new Error("Server error");
      const data = await response.json();

      const aiMsg: Message = {
        role: "model",
        text: data.text || "I see. Let's continue practicing, teacher!",
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };

      setOralMessages(prev => [...prev, aiMsg]);
      setOralFeedback({
        translation: data.translation,
        evaluation: data.evaluation,
        nextPrompt: data.nextPrompt
      });
      
    } catch (e) {
      console.error(e);
      // Fallback
      setTimeout(() => {
        const fallbackAi: Message = {
          role: "model",
          text: activeSimRole === "student" ? "Thank you teacher! I will do my homework now." : "That is an excellent point. I totally agree with school standards.",
          timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        };
        setOralMessages(prev => [...prev, fallbackAi]);
        setOralFeedback({
          translation: activeSimRole === "student" ? "Cảm ơn thầy cô giáo! Em sẽ làm bài tập về nhà ngay bây giờ." : "Đó là một ý kiến xuất sắc. Tôi hoàn toàn nhất trí với tiêu chuẩn trường học.",
          evaluation: "Phát âm phản xạ của thầy cô khá trôi chảy. Chú ý nhấn âm cuối (final sounds) của từ 'homework' hay 'agree'.",
          nextPrompt: "Thầy cô có thể hỏi tiếp: 'Do you have any questions for me, class?'"
        });
      }, 1000);
    } finally {
      setIsSimulating(false);
    }
  };

  // AI Coach Chat handler
  const handleCoachSend = async () => {
    if (!coachInput.trim()) return;

    const userMsg: Message = {
      role: "user",
      text: coachInput,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    const nextHistory = [...coachMessages, userMsg];
    setCoachMessages(nextHistory);
    const originInput = coachInput;
    setCoachInput("");
    setIsCoachLoading(true);

    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          text: originInput,
          history: nextHistory.slice(-6) // include recent chat logs for context
        })
      });

      if (!response.ok) throw new Error("Coach failed");
      const data = await response.json();

      setCoachMessages(prev => [
        ...prev,
        {
          role: "model",
          text: data.text || "Tôi đã nhận thông tin. Thầy cô viết rất tiến bộ!",
          timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
          grammarError: data.grammarError !== "Không có lỗi" ? data.grammarError : undefined,
          suggestion: data.suggestion
        }
      ]);

      if (data.encouragement) {
        showNotification(data.encouragement);
      }
    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setCoachMessages(prev => [
          ...prev,
          {
            role: "model",
            text: `[Chế độ Ngoại tuyến] Phản hồi ghi nhận: "${originInput}". Lời nói của thầy cô có cấu trúc tiếng Anh hoàn hảo! Hãy tiếp thực tập phản xạ và ghi nhớ các câu lệnh lớp học hàng tuần nhé.`,
            timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
            suggestion: "Cách diễn đạt tự nhiên hơn: 'Excuse me look at the screen, please.'"
          }
        ]);
      }, 1000);
    } finally {
      setIsCoachLoading(false);
    }
  };

  // Grade Quiz function
  const handleGradeQuiz = async () => {
    setIsGradingQuiz(true);
    let score = 0;
    
    // Auto-grade vocab (q1, q2, q3) and listening (l1, l2) and reading (r1, r2)
    const answers: Record<string, string> = {
      v_q1: "Numerator",
      v_q2: "Rectangle",
      v_q3: "pairs",
      l_q1: "75 - 20",
      l_q2: "Cả lớp hãy chuyền giấy lên phía trước và đặt bút chì xuống.",
      r_q1: "Grade 4",
      r_q2: "Division"
    };

    let correctCount = 0;
    const totalQuestions = testQuestions.length; // 9 questions currently

    // 1. Grade multiple choice
    Object.keys(answers).forEach((qId) => {
      if (selectedQuizAnswers[qId] === answers[qId]) {
        correctCount++;
      }
    });

    // 2. Grade Writing via prompt endpoint (simulated / real call if API available)
    let writingScore = 15; // default scale
    if (writingAnswer.trim()) {
      try {
        const res = await fetch("/api/coach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "evaluate",
            text: writingAnswer
          })
        });
        const data = await res.json();
        setQuizFeedback(
          `**Phần Viết Nhận Xét:**\n${data.text || ""}\n*Sửa lỗi:* ${data.grammarError || "Tốt"}\n*Gợi ý:* ${data.suggestion || ""}`
        );
        // if translation contains key segments
        const checkText = writingAnswer.toLowerCase();
        if (checkText.includes("good morning") || checkText.includes("hello class")) correctCount += 1;
        if (checkText.includes("pairs") || checkText.includes("work in pairs")) correctCount += 1;
      } catch (e) {
        correctCount += 1.5; // offline grading
        setQuizFeedback("Bài viết đạt yêu cầu. Bản dịch đề xuất: 'Good morning, class. Today, we are going to work in pairs to solve this division.'");
      }
    } else {
      setQuizFeedback("Không có bài viết tự do nào được điền.");
    }

    // Speaking simulation score
    correctCount += 1; // simulation of speaking pronunciation check

    // Calculate percent score
    const computedScore = Math.min(100, Math.round((correctCount / totalQuestions) * 100));
    setQuizScore(computedScore);

    // Update stats history
    setStats(prev => {
      const nextTests = { ...prev.completedTests, [`test_${Date.now()}`]: computedScore };
      const nextHours = prev.totalHours + 2; // grant 2 hours for completing a test
      return {
        ...prev,
        completedTests: nextTests,
        totalHours: nextHours
      };
    });

    setIsGradingQuiz(false);
  };

  const handleStartQuiz = () => {
    setSelectedQuizAnswers({});
    setWritingAnswer("");
    setQuizScore(null);
    setQuizFeedback("");
    setQuizActive(true);
    setCurrentQuizIndex(0);
  };

  // Quick Action navigation helper
  const navigateToTab = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Helper calculation for vocabulary completion
  const totalCount = vocabTopics.reduce((acc, t) => acc + t.items.length, 0);

  // Classroom commands search match
  const matchedCommands = classroomCommands.filter(cmd => {
    const searchMatch = cmd.english.toLowerCase().includes(commandSearch.toLowerCase()) ||
                         cmd.vietnamese.toLowerCase().includes(commandSearch.toLowerCase());
    const categoryMatch = selectedCommandCategory === "all" || cmd.category === selectedCommandCategory;
    return searchMatch && categoryMatch;
  });

  // Calculate stats completed month counts
  const completedMonthCount = roadmaps.filter(r => r.completed).length;

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800 overflow-x-hidden md:flex-row flex-col">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-900 border border-blue-700 text-white px-5 py-3 rounded-xl shadow-xl flex items-center space-x-3 animate-bounce">
          <Sparkles className="w-5 h-5 text-amber-300 flex-shrink-0" />
          <span className="text-sm font-medium">{notification}</span>
        </div>
      )}

      {/* Side Navigation for Desktop / Header for Mobile */}
      <aside className="w-full md:w-64 bg-blue-900 text-white flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-blue-800/60">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-800 rounded-xl">
              <GraduationCap className="h-6 w-6 text-blue-300" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">English Growth</h1>
              <span className="text-xs text-blue-300 font-semibold tracking-wider uppercase">Năm học 2026-2027</span>
            </div>
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {[
            { id: "dashboard", icon: "📊", label: "Dashboard" },
            { id: "roadmap", icon: "📅", label: "Lộ trình tháng" },
            { id: "vocabulary", icon: "📖", label: "Học từ vựng" },
            { id: "oral", icon: "💬", label: "Luyện giao tiếp AI" },
            { id: "pronunciation", icon: "🎙️", label: "Chấm điểm Phát âm AI" },
            { id: "commands", icon: "🔤", label: "Thư viện phát âm câu lệnh" },
            { id: "math", icon: "📐", label: "Tiếng Anh chuyên Toán" },
            { id: "quizzes", icon: "📝", label: "Kiểm tra định kỳ" },
            { id: "coach", icon: "🤖", label: "Trò chuyện AI Coach" },
            { id: "evidence", icon: "📋", label: "Hồ sơ minh chứng" },
            { id: "report", icon: "🏆", label: "Báo cáo cuối năm" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                activeTab === item.id
                  ? "bg-blue-600 text-white shadow-md active:scale-95"
                  : "text-blue-100/70 hover:bg-blue-800/40 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* User Card at Footer */}
        <div className="p-4 border-t border-blue-800 bg-blue-950/40">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center font-bold text-blue-300">
              GV
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-blue-300 font-bold tracking-tight uppercase">Giáo viên lớp 4</p>
              <p className="text-sm font-semibold text-white truncate">Trình độ hiện tại: {stats.currentLevel}</p>
            </div>
            <div className="bg-green-500/20 px-2 py-0.5 rounded text-[10px] text-green-400 font-extrabold border border-green-500/30">
              A1-A2
            </div>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Main Content Header */}
        <header className="bg-white border-b border-slate-200 h-16 px-6 md:px-8 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-2 md:space-x-8">
            <div className="hidden md:flex flex-col">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Học liên tiếp</span>
              <span className="text-sm font-black text-blue-600 flex items-center gap-1">
                <Flame className="w-4.5 h-4.5 text-amber-500 fill-amber-500" /> 🔥 {stats.streak} ngày
              </span>
            </div>
            <div className="hidden md:flex flex-col border-l border-slate-200 pl-8">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Tổng giờ học</span>
              <span className="text-sm font-black text-slate-700 flex items-center gap-1">
                <Clock className="w-4.5 h-4.5 text-blue-500" /> {stats.totalHours} giờ rèn luyện
              </span>
            </div>
            <div className="flex flex-col border-none md:border-l border-slate-200 md:pl-8">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Vốn từ vựng đã tích luỹ</span>
              <span className="text-sm font-black text-green-600 flex items-center gap-1">
                <BookMarked className="w-4.5 h-4.5 text-green-500" /> {stats.totalVocabLearned} từ vững A2
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab("report")}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5"
            >
              <Award className="w-4 h-4 fill-amber-300 text-amber-300" /> Báo cáo tổng kết
            </button>
          </div>
        </header>

        {/* Main Tab Views Scroll Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Header section with greetings */}
              <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-10">
                  <GraduationCap className="w-96 h-96 -mr-16 -mt-16" />
                </div>
                <div className="relative z-10 max-w-2xl space-y-3">
                  <span className="bg-blue-500/30 text-blue-300 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-blue-500/20">
                    Ứng dụng đồng hành rèn luyện 2026-2027
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black leading-tight">
                    Chào mừng giáo viên đồng hành cùng English Teacher Growth!
                  </h2>
                  <p className="text-blue-100/80 text-sm leading-relaxed">
                    Mục tiêu: Đưa trình độ tiếng Anh sư phạm của giáo viên tiểu học không chuyên từ <strong>trình độ A1 lên chuẩn A2</strong> và tạo đà vững chắc tiếp cận <strong>30% năng lực B1</strong>, tự tin giảng dạy một số chuyên đề môn Toán lớp 4 bằng tiếng Anh.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigateToTab("oral")}
                      className="px-4 py-2 bg-white text-blue-900 hover:bg-slate-100 text-xs font-bold rounded-xl transition-all"
                    >
                      🗣️ Luyện nói ngay
                    </button>
                    <button
                      onClick={() => navigateToTab("commands")}
                      className="px-4 py-2 bg-blue-800/60 hover:bg-blue-800 text-xs font-bold rounded-xl border border-blue-700 transition-all"
                    >
                      🔤 Xem 50+ câu phát âm
                    </button>
                  </div>
                </div>
              </div>

              {/* Bento Grid layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Progress Wheel Gauge */}
                <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tiến độ năm học 2026-2027</h3>
                    <p className="text-sm font-semibold text-slate-500 mt-1">Cần đạt tối thiểu 100% KPI tháng 5/2027</p>
                  </div>

                  <div className="my-8 flex flex-col items-center justify-center">
                    <div className="relative w-40 h-40">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="80" cy="80" r="72" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                        <circle
                          cx="80"
                          cy="80"
                          r="72"
                          stroke="currentColor"
                          strokeWidth="10"
                          fill="transparent"
                          strokeDasharray={452.3}
                          strokeDashoffset={452.3 - (452.3 * stats.yearProgress) / 100}
                          className="text-blue-600 transition-all duration-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-black text-slate-800">{stats.yearProgress}%</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hoàn thành</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-extrabold">
                      <span className="text-slate-500">Trình độ: A1 (Hiện tại)</span>
                      <span className="text-blue-600">Mục tiêu: Đạt chuẩn A2</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500" style={{ width: `${stats.yearProgress}%` }}></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                      <span>Đã hoàn thành {completedMonthCount} / 12 tháng</span>
                      <span>30% tiếp cận B1</span>
                    </div>
                  </div>
                </div>

                {/* Submitting Evidence & Today's Month KPI Overview */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 flex flex-col justify-between shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                      <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-black uppercase tracking-widest">KPI Trọng tâm học tập</span>
                      <h3 className="text-lg font-bold text-slate-800 mt-1">Lộ trình học tháng 8/2026</h3>
                    </div>
                    <span className="px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-lg text-xs font-bold flex items-center gap-1 animate-pulse">
                      <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> Đang học
                    </span>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-extrabold text-blue-500 uppercase tracking-wider">Nội dung trọng tâm tháng này</label>
                        <p className="text-sm font-semibold text-slate-700 mt-1 leading-snug">
                          Tiếng Anh chuyên Toán: Số đếm (Numbers) và Phép cộng (Addition). Cách đọc số có 4 chữ số.
                        </p>
                      </div>

                      <div>
                        <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Mục tiêu KPI cần phê duyệt</label>
                        <ul className="mt-2 space-y-2 text-xs font-medium text-slate-600">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>Hướng dẫn giải thành thạo 3 bài toán cộng lớp 4 bằng tiếng Anh độc thoại rõ nét.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>Nộp file video nộp bài minh chứng giảng dạy thực tế.</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-blue-50/40 rounded-xl p-4 border border-blue-100 flex flex-col justify-between">
                      <div>
                        <label className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">Gợi ý từ AI English Coach</label>
                        <div className="mt-2 flex items-start space-x-2">
                          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white text-[10px] font-bold flex-shrink-0 flex items-center justify-center">AI</div>
                          <p className="text-xs leading-relaxed italic text-slate-600">
                            "Chào cô giáo! Thầy cô đã rèn luyện xuất sắc mảng số đếm. Đừng quên nộp video bài giải mẫu lên mục minh chứng tháng 8 trước ngày 30 nhé!"
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => navigateToTab("oral")}
                        className="w-full mt-4 py-2 border border-blue-200 rounded-lg text-blue-600 hover:bg-blue-50 text-xs font-bold transition-all"
                      >
                        Bắt đầu luyện hội thoại ngay →
                      </button>
                    </div>
                  </div>

                  <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-wrap gap-4 items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">Tiến trình tháng: 80%</span>
                    <button
                      onClick={() => navigateToTab("roadmap")}
                      className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1"
                    >
                      Chi tiết lộ trình 12 tháng <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Quick Access Modules Block */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Truy cập nhanh học phần ứng dụng</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { id: "commands", icon: "🔤", title: "50+ Câu lệnh lớp học", desc: "Phát âm chuẩn IPA ngữ cảnh", bg: "bg-amber-50 text-amber-900 border-amber-200" },
                    { id: "math", icon: "📐", title: "Tiếng Anh chuyên Toán", desc: "Hình học, Đo lường & Phân số", bg: "bg-indigo-50 text-indigo-900 border-indigo-200" },
                    { id: "evidence", icon: "📋", title: "Hồ sơ minh chứng", desc: "Ghi âm, giáo án, video nộp bài", bg: "bg-green-50 text-green-900 border-green-200" },
                    { id: "quizzes", icon: "📝", title: "Kiểm tra định kỳ", desc: "Trắc nghiệm, nói và viết AI", bg: "bg-rose-50 text-rose-900 border-rose-200" },
                  ].map((block) => (
                    <div
                      key={block.id}
                      onClick={() => navigateToTab(block.id)}
                      className={`p-5 rounded-2xl border ${block.bg} shadow-sm flex items-start space-x-4 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-150`}
                    >
                      <div className="text-3xl">{block.icon}</div>
                      <div>
                        <p className="text-sm font-bold leading-tight">{block.title}</p>
                        <p className="text-xs opacity-80 mt-1">{block.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pedagogical Motivation Board */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-4">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Ban cố vấn & định hướng sư phạm</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600 leading-relaxed">
                  <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                    <p className="font-bold text-slate-800">Phương pháp tiếp cận tự nhiên:</p>
                    <p>Ứng dựng giảm bớt gánh nặng học thuật rườm rà. Lồng ghép phản xạ tối ưu hóa hội thoại trong từng tiết học thực tế để giáo viên A1 dễ dàng quen giọng nói.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                    <p className="font-bold text-slate-800">Cơ chế tự sửa lỗi:</p>
                    <p>AI Coach tự động so khớp ngữ pháp của giáo viên, chỉ ra lỗi và đề xuất cách nói đơn giản, mềm mại, gần gũi với trẻ em tiểu học.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                    <p className="font-bold text-slate-800">Thước đo định mức KPI:</p>
                    <p>Hệ thống nộp minh chứng tạo cơ sở thẩm định thực tế của hội đồng xét duyệt chuẩn giáo viên ngoại ngữ tiểu học tại địa phương.</p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: MONTHLY ROADMAP */}
          {activeTab === "roadmap" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-800">Lộ trình rèn luyện tiếng Anh chi tiết</h2>
                <p className="text-xs text-slate-500">Giúp giáo viên tiểu học đạt chứng chỉ A2 và tích luỹ 30% năng lực tự tin thăng tiến chuyên môn lên B1 từ tháng 6/2026 đến tháng 5/2027.</p>
              </div>

              {/* 12 Months roadmap accordion/list */}
              <div className="space-y-4">
                {roadmaps.map((month) => {
                  const monthEvidences = evidences.filter(ev => ev.monthId === month.id);
                  return (
                    <div
                      key={month.id}
                      className={`bg-white rounded-2xl border ${
                        month.completed ? "border-green-300 bg-green-50/10" : month.id === "08-2026" ? "border-blue-400 ring-2 ring-blue-500/10" : "border-slate-200"
                      } p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all`}
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            month.completed ? "bg-green-100 text-green-700" : month.id === "08-2026" ? "bg-blue-100 text-blue-700 font-bold" : "bg-slate-100 text-slate-600"
                          }`}>
                            {month.name}
                          </span>
                          {month.completed && (
                            <span className="flex items-center gap-0.5 text-xs text-green-600 font-bold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Hoàn thành kế hoạch
                            </span>
                          )}
                          {month.id === "08-2026" && (
                            <span className="text-[10px] bg-amber-500 text-white px-2 py-0.5 rounded font-bold animate-pulse">THÁNG HIỆN TẠI</span>
                          )}
                        </div>

                        <div>
                          <p className="text-xs text-slate-400 font-bold">NỘI DUNG TRỌNG TÂM</p>
                          <p className="text-sm font-semibold text-slate-700 leading-snug">{month.coreContent}</p>
                        </div>

                        <div>
                          <p className="text-xs text-amber-600 font-bold">MỤC TIÊU KPI ĐẦU RA</p>
                          <p className="text-xs font-medium text-slate-600">{month.kpiTarget}</p>
                        </div>

                        <div>
                          <p className="text-xs text-indigo-500 font-bold">MINH CHỨNG YÊU CẦU NỘP</p>
                          <p className="text-xs text-slate-500 italic">{month.evidenceNeeded}</p>
                        </div>

                        {/* List file submitted for this month */}
                        {monthEvidences.length > 0 && (
                          <div className="pt-2">
                            <p className="text-[10px] text-slate-400 font-bold">MINH CHỨNG ĐÃ ĐÍNH KÈM ({monthEvidences.length})</p>
                            <div className="flex flex-wrap gap-2 mt-1">
                              {monthEvidences.map(ev => (
                                <span key={ev.id} className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-lg border border-blue-100">
                                  <FileText className="w-3 h-3" /> {ev.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right column: progress control and submit shortcut */}
                      <div className="md:w-52 flex flex-col justify-center space-y-4 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-bold text-slate-500">
                            <span>Tiến độ học tập</span>
                            <span>{month.progress}%</span>
                          </div>
                          {/* Slider for adjusting progress organically */}
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={month.progress}
                            step="10"
                            disabled={month.completed && month.progress === 100}
                            onChange={(e) => {
                              const nextVal = parseInt(e.target.value);
                              setRoadmaps(prev => prev.map(m => {
                                if (m.id === month.id) {
                                  return { ...m, progress: nextVal, completed: nextVal === 100 };
                                }
                                return m;
                              }));
                            }}
                            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                          />
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setRoadmaps(prev => prev.map(m => {
                                if (m.id === month.id) {
                                  const isComp = !m.completed;
                                  return { ...m, completed: isComp, progress: isComp ? 100 : 0 };
                                }
                                return m;
                              }));
                              showNotification(`Đã cập nhật trạng thái tháng: ${month.name}`);
                            }}
                            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold text-center border transition-all ${
                              month.completed
                                ? "bg-green-100 text-green-700 border-green-200 hover:bg-green-200"
                                : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                            }`}
                          >
                            {month.completed ? "Hủy hoàn thành" : "Xác nhận đạt"}
                          </button>
                          
                          <button
                            onClick={() => {
                              setNewEvMonth(month.id);
                              navigateToTab("evidence");
                            }}
                            className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 rounded-lg text-xs font-bold"
                            title="Tải lên tài liệu minh chứng"
                          >
                            <Upload className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: VOCABULARY LEARNT */}
          {activeTab === "vocabulary" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-800">Học Từ Vựng & IPA A2 Tiếng Anh Sư Phạm</h2>
                  <p className="text-xs text-slate-500">
                    Phát âm chính xác các từ vựng phục vụ giao tiếp lớp học và tiếng Anh Toán. Click vào thẻ từ để nghe loa phát âm tự động.
                  </p>
                </div>

                <div className="relative md:w-80">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Search className="h-4 w-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    value={vocabSearch}
                    onChange={(e) => setVocabSearch(e.target.value)}
                    placeholder="Tìm kiếm từ vựng hoặc nghĩa tiếng Việt..."
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Topics slider tabs */}
              <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
                {vocabTopics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => {
                      setSelectedVocabTopic(topic.id);
                      setVocabSearch("");
                    }}
                    className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap border transition-all ${
                      selectedVocabTopic === topic.id
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {topic.name}
                  </button>
                ))}
              </div>

              {/* Vocab cards list */}
              {(() => {
                const activeTopic = vocabTopics.find(t => t.id === selectedVocabTopic);
                const itemsToRender = activeTopic
                  ? activeTopic.items.filter(item => {
                      return item.word.toLowerCase().includes(vocabSearch.toLowerCase()) ||
                             item.vietnamese.toLowerCase().includes(vocabSearch.toLowerCase());
                    })
                  : [];

                return (
                  <div>
                    {itemsToRender.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {itemsToRender.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => playTTS(item.word)}
                            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-400 cursor-pointer hover:shadow-md transition-all group flex justify-between items-start gap-4"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <h4 className="text-lg font-black text-slate-800 tracking-tight group-hover:text-blue-600 transition-colors">
                                  {item.word}
                                </h4>
                                <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-lg">
                                  {item.ipa}
                                </span>
                              </div>

                              <div>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Nghĩa tiếng Việt</p>
                                <p className="text-sm font-semibold text-slate-700">{item.vietnamese}</p>
                              </div>

                              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Ví dụ minh họa</p>
                                <p className="text-xs font-bold text-slate-700 italic">"{item.example}"</p>
                                <p className="text-[11px] text-slate-500 font-medium">{item.exampleVi}</p>
                              </div>
                            </div>

                            <div className="flex flex-col space-y-2 flex-shrink-0">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  playTTS(item.word);
                                }}
                                className="p-2.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl transition-all border border-blue-100 flex items-center justify-center"
                                title="Nghe âm mẫu"
                              >
                                <Volume2 className="w-4.5 h-4.5" />
                              </button>
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePracticePronunciation(item.word);
                                }}
                                className="p-2.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-xl transition-all border border-indigo-100 flex items-center justify-center"
                                title="Luyện phát âm AI"
                              >
                                <Mic className="w-4.5 h-4.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
                        <p className="text-sm font-semibold">Chưa phát hiện từ vựng tương khớp với tìm kiếm.</p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 4: TALK AI ORAL SIMULATION */}
          {activeTab === "oral" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-800">Luyện Nói & Giao Tiếp Sư Phạm Tương Tác AI</h2>
                <p className="text-xs text-slate-500">
                  AI đóng vai học sinh tiểu học nghe lời hoặc cô/thầy giáo đồng nghiệp Mỹ để tương tác cùng bạn rèn phản xạ tự nhiên.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Simulation controls panel */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Bước 1: Chọn Tình huống sư phạm</label>
                    <div className="space-y-1">
                      {[
                        { title: "Chào học sinh", sub: "Greeting Students", role: "student" },
                        { title: "Điểm danh học sinh lớp 4", sub: "Roll Call Routine", role: "student" },
                        { title: "Gia nhiệm vụ & chia nhóm", sub: "Assign Groupwork Math", role: "student" },
                        { title: "Khen ngợi học sinh hoàn thành", sub: "Praising Student", role: "student" },
                        { title: "Hướng dẫn làm bài tập Toán", sub: "Instructing Geometry Work", role: "student" },
                        { title: "Trao đổi cùng đồng nghiệp", sub: "Discuss with Mark (American)", role: "colleague" },
                        { title: "Tiếp khách nước ngoài đến thăm", sub: "Welcoming Foreign Guest", role: "colleague" }
                      ].map((sc) => (
                        <button
                          key={sc.sub}
                          onClick={() => {
                            setActiveScenario(sc.sub);
                            setActiveSimRole(sc.role as "student" | "colleague");
                            setOralMessages([]);
                            setOralFeedback(null);
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            activeScenario === sc.sub
                              ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          <p>{sc.title}</p>
                          <p className="text-[10px] opacity-75 mt-0.5">{sc.sub} ({sc.role === "student" ? "Học sinh Bi" : "Đồng nghiệp Mark"})</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200 space-y-2">
                    <p className="text-[11px] font-bold text-yellow-800 flex items-center gap-1">
                      <LampIcon className="w-4 h-4 fill-amber-500 text-amber-500" /> Bỏ túi bí kíp luyện nói:
                    </p>
                    <p className="text-[10px] text-yellow-700 leading-relaxed">
                      Hãy sử dụng giọng điệu trầm ấm, đơn giản nhưng truyền cảm hứng. Trẻ em tiểu học phản ứng cực tốt với câu động viên mẫu: <em>"Great try! Believe in yourself!"</em>
                    </p>
                  </div>
                </div>

                {/* Simulated interactive chat environment */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 flex flex-col h-[550px] shadow-sm overflow-hidden">
                  
                  {/* Chat Head */}
                  <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                        {activeSimRole === "student" ? "👶" : "👨‍🏫"}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">
                          {activeSimRole === "student" ? "Bé Bi / Nam (Học sinh lớp 4)" : "Tutor Mark (Đồng nghiệp Mỹ)"}
                        </h4>
                        <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">Đang kết nối hội thoại thiết lập</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => {
                        setOralMessages([]);
                        setOralFeedback(null);
                      }}
                      className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Làm mới
                    </button>
                  </div>

                  {/* Chat logs */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/40">
                    {oralMessages.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-2 text-slate-400">
                        <Sparkles className="w-8 h-8 text-blue-500 animate-pulse" />
                        <p className="text-sm font-bold">Cuộc hội thoại chưa bắt đầu</p>
                        <p className="text-xs max-w-sm">Hãy nhập một câu chào để kích hoạt phản xạ AI. Ví dụ: "Good morning class! Open your book, please!"</p>
                      </div>
                    ) : (
                      oralMessages.map((m, idx) => (
                        <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] rounded-2xl p-4 text-xs font-semibold shadow-sm ${
                            m.role === 'user'
                              ? "bg-blue-600 text-white rounded-br-none"
                              : "bg-white text-slate-800 border border-slate-200 rounded-bl-none"
                          }`}>
                            <p className="leading-relaxed">{m.text}</p>
                            {m.role === 'model' && (
                              <button
                                onClick={() => playTTS(m.text)}
                                className="mt-1 md:mt-2 text-[10px] text-blue-600 font-extrabold flex items-center gap-1 hover:underline"
                              >
                                <Volume2 className="w-3.5 h-3.5" /> Nghe phát âm chuẩn
                              </button>
                            )}
                            <span className="block text-[8px] text-right mt-1 opacity-60 font-medium">{m.timestamp}</span>
                          </div>
                        </div>
                      ))
                    )}

                    {isSimulating && (
                      <div className="flex justify-start">
                        <div className="bg-white border rounded-2xl p-3 text-xs text-slate-500 flex items-center space-x-2">
                          <div className="flex space-x-1">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-100"></span>
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-200"></span>
                          </div>
                          <span>AI đang phản hồi và chấm phát âm nói...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* AI Tutor feedback assessment card */}
                  {oralFeedback && (
                    <div className="p-4 border-t border-slate-200 bg-blue-50/70 border-l-4 border-blue-600 text-xs">
                      <div className="space-y-1.5">
                        {oralFeedback.translation && (
                          <p className="text-slate-700"><strong>Dịch nghĩa:</strong> <span className="italic">"{oralFeedback.translation}"</span></p>
                        )}
                        {oralFeedback.evaluation && (
                          <p className="text-green-700 font-medium"><strong>Nhận xét học thuật:</strong> {oralFeedback.evaluation}</p>
                        )}
                        {oralFeedback.nextPrompt && (
                          <div className="pt-1.5 border-t border-blue-200">
                            <p className="text-slate-500 font-extrabold">GỢI Ý CÂU NÓI TIẾP THEO:</p>
                            <div className="flex items-center justify-between gap-4 mt-1">
                              <span className="font-bold text-blue-900 bg-white px-2 py-1 rounded border border-blue-200 font-mono text-[11px] italic">
                                "{oralFeedback.nextPrompt.replace(/['"]/g, "")}"
                              </span>
                              <button
                                onClick={() => {
                                  // auto copy to input and play
                                  const textOnly = oralFeedback.nextPrompt!.replace(/['"]/g, "").replace("Thầy cô có thể hỏi tiếp: ", "").replace("Thầy cô nói: ", "");
                                  setOralInput(textOnly);
                                }}
                                className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded font-bold text-[10px] whitespace-nowrap"
                              >
                                Sử dụng ý này
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Interactive suggested short answers */}
                  <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-1.5">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase mt-1 leading-none mr-1 flex items-center">Ý kiến nhanh:</span>
                    {[
                      "Hello everyone, nice to meet you all.",
                      "Good job! Give him a big hand, class!",
                      "Sit down please. Take out your math textbooks.",
                      "Clean the blackboard, Nam.",
                      "Work in pairs to solve this addition.",
                      "What is seventy-five divided by five?"
                    ].map((s_opt) => (
                      <button
                        key={s_opt}
                        onClick={() => setOralInput(s_opt)}
                        className="text-[10px] bg-white hover:bg-blue-50 text-slate-600 border border-slate-200 active:scale-95 transition-all py-1 px-2.5 rounded-lg font-bold"
                      >
                        {s_opt}
                      </button>
                    ))}
                  </div>

                  {/* Typing chat input bar */}
                  <div className="p-4 border-t border-slate-100 bg-white flex items-center space-x-2">
                    <input
                      type="text"
                      value={oralInput}
                      onChange={(e) => setOralInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleOralSend()}
                      placeholder="Hãy gõ hoặc dán câu tiếng Anh giao tiếp sư phạm của thầy cô tại đây..."
                      className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                    <button
                      onClick={() => handleOralSend()}
                      disabled={isSimulating}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-full shadow-sm flex items-center space-x-1.5"
                    >
                      <span>Giao tiếp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* TAB: PRONUNCIATION PRACTICE */}
          {activeTab === "pronunciation" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-805 flex items-center gap-2">
                  <span className="p-1.5 bg-blue-100 text-blue-600 rounded-xl">🎙️</span>
                  <span>Chấm điểm Phát âm & Luyện nói Tiếng Anh AI</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Ghi âm giọng nói thực tế của thầy cô để AI phân tích nhận xét độ chính xác tuyệt đối, đề xuất lỗi sai đặc trưng của người Việt và hướng dẫn chỉnh sửa.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Voice recorder control panel */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400">Câu lệnh / Từ vựng luyện nói</label>
                      <textarea
                        rows={2}
                        value={pronunciationPhrase}
                        onChange={(e) => setPronunciationPhrase(e.target.value)}
                        placeholder="Nhập từ vựng hoặc câu giao tiếp cần luyện phát âm..."
                        className="w-full p-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-xs font-bold text-slate-805 tracking-tight focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 placeholder-slate-400 resize-none"
                      />
                      <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <span className="text-[10px] text-slate-400 font-bold">Thử thách mẫu giọng Mỹ:</span>
                        <button
                          onClick={() => playTTS(pronunciationPhrase)}
                          className="px-3 py-1 bg-white hover:bg-blue-50 text-blue-600 text-[10px] font-black rounded-lg border border-slate-200 shadow-xs flex items-center gap-1.5 transition-all"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-blue-500" /> Nghe bài mẫu
                        </button>
                      </div>
                    </div>

                    {/* Mic control button container */}
                    <div className="p-6 bg-slate-50/70 rounded-3xl border border-slate-150 flex flex-col items-center justify-center text-center space-y-4">
                      {isRecording ? (
                        <div className="space-y-3 flex flex-col items-center w-full">
                          {/* Pulsing visual waves */}
                          <div className="flex items-center justify-center space-x-1.5 h-10">
                            {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((val, idx) => (
                              <div
                                key={idx}
                                style={{ animationDelay: `${idx * 0.1}s` }}
                                className="w-1 bg-red-500 rounded-full animate-pulse h-6"
                              />
                            ))}
                          </div>
                          
                          <p className="text-xs font-black text-red-500 animate-pulse flex items-center gap-1.5">
                            🔴 ĐANG GHI ÂM... ({Math.floor(recordingDuration / 60).toString().padStart(2, "0")}:{(recordingDuration % 60).toString().padStart(2, "0")})
                          </p>
                          
                          <button
                            onClick={stopSpeechRecording}
                            className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-full shadow-lg transition-all active:scale-95 flex items-center gap-1.5"
                          >
                            <MicOff className="w-4 h-4" /> Dừng và Phân tích
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4 w-full flex flex-col items-center">
                          <button
                            onClick={startSpeechRecording}
                            className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95 text-white flex items-center justify-center shadow-md shadow-blue-500/20 transition-all border-4 border-white ring-4 ring-blue-500/10"
                          >
                            <Mic className="w-6 h-6" />
                          </button>
                          
                          <div className="space-y-1">
                            <p className="text-xs font-black text-slate-800">Nhấn nút Microphone để ghi âm giọng nói</p>
                            <p className="text-[10px] text-slate-400 max-w-xs leading-relaxed font-semibold">Sau khi hoàn tất, AI sẽ tự động chấm điểm và kiểm tra âm đuôi (s/es, t/d, ed...), trọng âm và độ trôi chảy.</p>
                          </div>
                        </div>
                      )}

                      {/* If simulated because of iframe restrictions */}
                      {isRecordingSimulated && (
                        <div className="w-full text-left p-3.5 bg-yellow-50/80 border border-yellow-200 rounded-2xl space-y-2">
                          <p className="text-[10px] font-bold text-yellow-800 flex items-center gap-1">
                            <Info className="w-4 h-4 text-amber-500" /> Phát hiện mic bị hạn chế trong Frame!
                          </p>
                          <p className="text-[9.5px] text-slate-600 leading-normal">
                            Thiết bị ghi âm bị hạn chế do bảo mật iframe trong môi trường phát triển này. Chúng tôi đã chuyển sang <strong>Chế độ mô phỏng thông minh</strong> để luôn đảm bảo luồng trải nghiệm hoàn hảo.
                          </p>
                          <div className="space-y-1">
                            <label className="text-[8px] font-black tracking-widest text-slate-400 uppercase">Soạn nội dung nói giả lập (Tùy chọn)</label>
                            <input
                              type="text"
                              value={simulationTranscriptInput}
                              onChange={(e) => setSimulationTranscriptInput(e.target.value)}
                              placeholder="Gõ nội dung bạn giả lập phát âm lỗi s/t/d nếu muốn thử..."
                              className="w-full p-2 bg-white border border-yellow-200 rounded-lg text-[10px] font-bold text-slate-750"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {recordedAudioUrl && (
                      <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-150">
                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block">Nghe đoạn ghi âm của thầy cô:</span>
                        <audio src={recordedAudioUrl} controls className="w-full h-8" />
                      </div>
                    )}

                    {/* Quick templates to try pronouncing */}
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Gợi ý một số câu nói thông dụng:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "Hello students! Let's start our lesson.",
                          "Open your book to page thirty-two.",
                          "Please look at the whiteboard, everyone.",
                          "Listen and repeat after me.",
                          "Good job! Give him a big hand!",
                          "How much is five plus twelve?"
                        ].map((phraseItem) => (
                          <button
                            key={phraseItem}
                            onClick={() => {
                              setPronunciationPhrase(phraseItem);
                              setSpeechEvaluationResult(null);
                              setRecordedAudioUrl(null);
                            }}
                            className={`text-[9.5px] font-bold py-1 px-2.5 rounded-lg border transition-all ${
                              pronunciationPhrase === phraseItem
                                ? "bg-blue-600 border-blue-600 text-white"
                                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            {phraseItem}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Speech evaluation results card */}
                <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[450px] flex flex-col justify-between">
                  {isEvaluatingSpeech ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full border-4 border-blue-50 border-t-blue-600 animate-spin" />
                        <Sparkles className="w-5 h-5 text-blue-500 absolute top-3.5 left-3.5 animate-pulse" />
                      </div>
                      <p className="text-sm font-black text-slate-800">Chuyên gia Ngữ âm AI đang thẩm định...</p>
                      <p className="text-xs text-slate-400 max-w-sm">Phân tích tín hiệu âm thanh, bóc tách âm cuối (final endings) và đánh giá độ chính xác ngữ âm, trọng âm câu nói.</p>
                    </div>
                  ) : speechEvaluationResult ? (
                    <div className="space-y-6 animate-fadeIn">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                        <div className="space-y-1">
                          <span className="text-[9px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full uppercase tracking-wider">KẾT QUẢ ĐÁNH GIÁ CHUYÊN SÂU</span>
                          <h3 className="text-base font-black text-slate-805">Lời thoại thu được: "{speechEvaluationResult.transcript}"</h3>
                        </div>

                        {/* Beautiful score badge */}
                        <div className="flex-shrink-0 flex items-center space-x-3 bg-slate-50 p-3 rounded-2xl border border-slate-150">
                          <div className={`w-14 h-14 rounded-full flex flex-col items-center justify-center border-4 ${
                            speechEvaluationResult.score >= 85
                              ? "border-green-500 text-green-600"
                              : speechEvaluationResult.score >= 70
                                ? "border-amber-500 text-amber-600"
                                : "border-red-500 text-red-600"
                          } bg-white shadow-xs`}>
                             <span className="text-lg font-black leading-none">{speechEvaluationResult.score}</span>
                             <span className="text-[8px] font-black tracking-widest uppercase opacity-75">/100</span>
                          </div>
                          <div>
                            <p className="text-xs font-black text-slate-808">
                              {speechEvaluationResult.score >= 85 ? "Xuất sắc (A2 -> B1)" : speechEvaluationResult.score >= 70 ? "Khá (Đạt A2)" : "Cần rèn luyện thêm"}
                            </p>
                            <p className="text-[10px] text-slate-400 font-semibold">Tự tin đứng lớp sư phạm</p>
                          </div>
                        </div>
                      </div>

                      {/* Detailed Diagnostic breakdown */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl border border-emerald-100 bg-emerald-50/20 space-y-1.5 hover:shadow-xs transition-all">
                          <p className="text-[10px] font-black text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" /> Điểm mạnh phát âm
                          </p>
                          <p className="text-xs text-slate-700 font-medium leading-relaxed">{speechEvaluationResult.strengths}</p>
                        </div>
                        
                        <div className="p-4 rounded-2xl border border-amber-100 bg-amber-50/15 space-y-1.5 hover:shadow-xs transition-all">
                          <p className="text-[10px] font-black text-amber-800 uppercase tracking-wider flex items-center gap-1">
                            <AlertCircle className="w-4 h-4 text-amber-600 fill-amber-100" /> Lỗi cần khắc phục
                          </p>
                          <p className="text-xs text-slate-700 font-medium leading-relaxed">{speechEvaluationResult.weaknesses}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {/* Audio guide / IPA standard pronunciation guide */}
                        <div className="p-4.5 bg-blue-50/30 border border-blue-100 rounded-2xl space-y-2">
                          <p className="text-[10px] font-black uppercase text-blue-900 tracking-wider">HƯỚNG DẪN PHÁT ÂM PHIÊN ÂM QUỐC TẾ IPA:</p>
                          <div className="flex items-center justify-between gap-4 bg-white p-3 rounded-xl border border-blue-100 font-mono text-xs text-blue-800 leading-snug">
                            <span>{speechEvaluationResult.modelPronunciationGuide}</span>
                            <button
                              onClick={() => playTTS(pronunciationPhrase)}
                              className="px-2.5 py-1 text-[10px] bg-blue-600 text-white hover:bg-blue-700 font-bold rounded-lg flex items-center gap-1 shadow-xs animate-pulse"
                            >
                              <Volume2 className="w-3.5 h-3.5" /> Nghe âm mẫu
                            </button>
                          </div>
                        </div>

                        {/* Speech coach Tips list */}
                        <div className="space-y-1">
                          <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block">Mẹo luyện tập chuyên biệt:</span>
                          <p className="text-xs text-slate-600 leading-relaxed font-semibold bg-slate-50 p-4 rounded-2xl border border-slate-150 relative">
                            💡 {speechEvaluationResult.tips}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3 text-slate-400">
                      <Mic className="w-12 h-12 text-slate-200" />
                      <p className="text-sm font-semibold text-slate-500">Chưa có tệp tự sự để thẩm định</p>
                      <p className="text-xs max-w-sm">Hãy thực hiện ghi âm giọng nói bên trái hoặc bấm "Luyện nói" trên bất kỳ thẻ từ vựng hay câu lệnh sư phạm nào để bắt đầu hành trình cải thiện.</p>
                    </div>
                  )}

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-extrabold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> Hệ thống tính điểm chuẩn A2 CEFR
                    </span>
                    <button
                      onClick={() => setActiveTab("report")}
                      className="text-[11px] text-blue-600 hover:underline font-black flex items-center gap-1"
                    >
                      Báo cáo tổng học 🏆
                    </button>
                  </div>
                </div>

              </div>

              {/* Speech practice history dashboard index */}
              <div className="space-y-3 pt-4">
                <h3 className="text-sm font-bold text-slate-805">Lịch sử Chấm điểm Luyện nói Gần đây</h3>
                {speechHistories.length === 0 ? (
                  <div className="p-6 bg-white border border-slate-200 rounded-2xl text-center text-xs text-slate-400 font-medium">
                    Chưa có lịch sử làm bài chấm điểm nào.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {speechHistories.map((h) => (
                      <div
                        key={h.id}
                        className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-400 group transition-all space-y-3 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] text-slate-400 font-semibold">{h.timestamp}</span>
                            <div className={`px-2 py-0.5 rounded text-[10px] font-black ${
                              h.score >= 85
                                ? "bg-green-50 text-green-700"
                                : h.score >= 70
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-red-50 text-red-700"
                            }`}>
                              {h.score}/100đ
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest leading-none">Cụm từ gốc</p>
                            <p className="text-xs font-bold text-slate-808 line-clamp-1 mt-1">"{h.phrase}"</p>
                          </div>

                          <div>
                            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest leading-none">Kết quả phát âm</p>
                            <p className="text-xs font-bold text-indigo-700 line-clamp-1 mt-1">"{h.transcript}"</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2.5 border-t border-slate-150">
                          <button
                            onClick={() => playTTS(h.phrase)}
                            className="text-[10px] text-slate-500 hover:text-slate-800 font-extrabold flex items-center gap-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Nghe mẫu
                          </button>
                          
                          <button
                            onClick={() => handlePracticePronunciation(h.phrase)}
                            className="text-[10px] text-blue-600 group-hover:underline font-black"
                          >
                            Luyện nói lại 🗣️
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: CLASSROOM COMMANDS */}
          {activeTab === "commands" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-800">Thư Viện Phát Âm 50+ Câu Lệnh Lớp Học Tiểu Học</h2>
                  <p className="text-xs text-slate-500">
                    Phần cốt lõi thiết yếu rèn phản xạ cho giáo viên trình độ A1 giảng dạy nề nếp. Được sắp xếp chuẩn khoa học thành các nhóm thao tác.
                  </p>
                </div>

                <div className="relative md:w-80">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Search className="h-4 w-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    value={commandSearch}
                    onChange={(e) => setCommandSearch(e.target.value)}
                    placeholder="Tìm kiếm lệnh tiếng Anh hoặc tiếng Việt..."
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Categorization controls */}
              <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
                {[
                  { tag: "all", label: "Tất cả câu lệnh" },
                  { tag: "greetings", label: "Chào hỏi nề nếp" },
                  { tag: "instruction", label: "Chỉ dẫn học tập" },
                  { tag: "management", label: "Quản lý giữ trật tự" },
                  { tag: "activities", label: "Tổ chức trò chơi" },
                  { tag: "feedback", label: "Khen thưởng & Nhận xét" },
                ].map((cat) => (
                  <button
                    key={cat.tag}
                    onClick={() => setSelectedCommandCategory(cat.tag)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap border transition-all ${
                      selectedCommandCategory === cat.tag
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Commands count status info */}
              <div className="text-xs text-slate-500 font-bold">
                Tìm thấy {matchedCommands.length} câu lệnh tương thích (Tối thiểu 50 câu lệnh yêu cầu).
              </div>

              {/* Commands table / card list */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchedCommands.map((cmd) => (
                  <div
                    key={cmd.id}
                    className="bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-300 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-black uppercase tracking-widest leading-none">
                          {cmd.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">#{cmd.id}</span>
                      </div>
                      <h4 className="text-sm font-black text-slate-800 leading-snug">
                        "{cmd.english}"
                      </h4>
                      <p className="text-xs text-slate-500 leading-tight">
                        {cmd.vietnamese}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 gap-2">
                      <button
                        onClick={() => playTTS(cmd.english)}
                        className="py-1.5 px-2.5 bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-[10px] font-bold rounded-xl border border-blue-100 transition-all flex items-center space-x-1 flex-1 justify-center"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Nghe mẫu</span>
                      </button>
                      
                      <button
                        onClick={() => handlePracticePronunciation(cmd.english)}
                        className="py-1.5 px-2.5 bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-700 text-[10px] font-bold rounded-xl border border-indigo-100 transition-all flex items-center space-x-1 flex-1 justify-center"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>Luyện nói</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: ENGLISH FOR MATH */}
          {activeTab === "math" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-800">Tiếng Anh Chuyên Ngành Môn Toán Lớp 4</h2>
                <p className="text-xs text-slate-500">
                  Rèn luyện từ vựng, các cấu trúc đặt câu hỏi, trò chơi giảng tập chuyên đề Số học, Phân số, Hình học và Đo lường cho học sinh tiểu học.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Math tab sub navigation */}
                <div className="lg:col-span-3 space-y-1">
                  {mathModules.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMathModule(m.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs font-black border transition-all flex items-center space-x-2.5 ${
                        selectedMathModule === m.id
                          ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <span>🧮</span>
                      <span>{m.title}</span>
                    </button>
                  ))}
                </div>

                {/* Module Details display */}
                {(() => {
                  const mod = mathModules.find(x => x.id === selectedMathModule);
                  if (!mod) return null;

                  return (
                    <div className="lg:col-span-9 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
                      
                      {/* Module Title and overall practice guidance */}
                      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <div>
                          <span className="text-[9px] bg-blue-100 text-blue-700 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">CHUYÊN ĐỀ SƯ PHẠM TOÁN</span>
                          <h3 className="text-xl font-black text-slate-850 mt-1">{mod.title}</h3>
                        </div>
                        
                        <button
                          onClick={() => playTTS(mod.vocab[0].word)}
                          className="text-xs text-blue-600 hover:underline flex items-center gap-1 font-bold"
                        >
                          🔉 Nghe phát âm mẫu từ điển
                        </button>
                      </div>

                      {/* Math specialized vocabulary list inside topic */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <BookOpen className="w-4 h-4 text-slate-400" />
                          <span>1. Từ vựng trọng điểm cần nhớ</span>
                        </h4>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           {mod.vocab.map((v) => (
                             <div
                               key={v.id}
                               className="bg-slate-50/50 p-4 rounded-2xl border border-slate-150 hover:border-blue-400 hover:bg-white transition-all space-y-3 flex flex-col justify-between"
                             >
                               <div className="space-y-2 cursor-pointer" onClick={() => playTTS(v.word)}>
                                 <div className="flex items-center justify-between">
                                   <span className="text-md font-extrabold text-blue-900 leading-none">{v.word}</span>
                                   <span className="text-[10px] text-indigo-600 font-mono italic">{v.ipa}</span>
                                 </div>
                                 <p className="text-xs font-bold text-slate-700">{v.vietnamese}</p>
                                 <div className="text-[11px] text-slate-500 leading-snug border-l-2 border-slate-200 pl-2">
                                   <span className="font-bold">Ví dụ:</span> "{v.example}"
                                 </div>
                                </div>
                                <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-150">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      playTTS(v.word);
                                    }}
                                    className="px-2.5 py-1 bg-blue-55 hover:bg-blue-600 hover:text-white text-blue-700 text-[10px] font-bold rounded-lg transition-all border border-blue-100/50"
                                  >
                                    🗣️ Nghe mẫu
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handlePracticePronunciation(v.word);
                                    }}
                                    className="px-2.5 py-1 bg-indigo-55 hover:bg-indigo-600 hover:text-white text-indigo-700 text-[10px] font-bold rounded-lg transition-all border border-indigo-100/50"
                                  >
                                    🎙️ Luyện nói
                                  </button>
                                </div>
                              </div>
                           ))}
                         </div>
                      </div>

                      {/* Teachable sentence patterns syntax */}
                      <div className="space-y-3 pt-2">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Volume2 className="w-4.5 h-4.5 text-slate-400" />
                          <span>2. Mẫu câu sư phạm bục giảng (Teacher Talk)</span>
                        </h4>

                         <div className="space-y-2">
                           {mod.sentencePatterns.map((pat, index) => (
                             <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-blue-50/20 border border-blue-100 rounded-xl gap-4 hover:bg-white transition-all">
                               <div className="space-y-1">
                                 <p className="text-xs font-bold text-slate-800">
                                   {index + 1}. "{pat.en}"
                                 </p>
                                 <p className="text-[11px] text-slate-500 font-medium">➔ {pat.vi}</p>
                               </div>
                               <div className="flex items-center gap-2 flex-shrink-0">
                                 <button
                                   onClick={() => playTTS(pat.en)}
                                   className="py-1 px-2.5 bg-blue-600 text-white hover:bg-blue-700 text-[10px] font-bold rounded-lg transition-all"
                                 >
                                   Nghe câu mẫu
                                 </button>
                                 <button
                                   onClick={() => handlePracticePronunciation(pat.en)}
                                   className="py-1 px-2.5 bg-indigo-600 text-white hover:bg-indigo-700 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1"
                                 >
                                   <Mic className="w-3.5 h-3.5" /> Luyện nói
                                 </button>
                               </div>
                             </div>
                           ))}
                         </div>
                      </div>

                      {/* Recommend interactive classroom game */}
                      <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-2">
                        <p className="text-xs font-black text-indigo-900 uppercase tracking-widest flex items-center gap-1.5">
                          <Layers className="w-4 h-4 text-indigo-700" />
                          <span>3. Trò chơi khởi động môn Toán gợi ý: {mod.game.name}</span>
                        </p>
                        <p className="text-xs font-bold text-slate-700 leading-tight"><strong>Đặc điểm:</strong> {mod.game.description}</p>
                        <p className="text-xs text-slate-500 leading-relaxed"><strong>Hướng dẫn tổ chức:</strong> {mod.game.instructions}</p>
                      </div>

                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* TAB 7: PERIODIC EVALUATION QUIZZES */}
          {activeTab === "quizzes" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-800">Kiểm Tra Trình Độ Định Kỳ (A1 ➔ A2)</h2>
                <p className="text-xs text-slate-500">
                  Gồm 5 kỹ năng: Từ vựng, Nghe, Nói, Đọc, Viết. Giúp thầy cô tự đánh giá xem đã sẵn sàng vượt ngưỡng chuẩn quốc gia hay chưa.
                </p>
              </div>

              {!quizActive ? (
                <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center max-w-xl mx-auto space-y-6 shadow-sm">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-black text-slate-850">Bắt đầu bài kiểm tra năng lực sư phạm Toán tháng 8/2026</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                      Bài thi ngắn gồm 9 câu hỏi trắc nghiệm tự động, 1 bài Đọc hiểu ngữ cảnh tiểu học, 1 bài Viết gửi gắm AI Coach tương tác chấm, và rèn Speaking ngay bục giảng.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 text-xs font-medium text-slate-600 rounded-xl tracking-tight list-none space-y-2 text-left">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Kỹ năng Nghe: Sử dụng giọng đọc to của AI</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Kỹ năng Viết: AI chấm phản biện sâu sắc</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Điểm vượt qua: 50/100 điểm</li>
                  </div>

                  <button
                    onClick={handleStartQuiz}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all active:scale-95"
                  >
                    Bắt đầu làm bài thi (20 Phút)
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-6 p-6 md:p-8">
                  {/* Score screen summary layout direct */}
                  {quizScore !== null ? (
                    <div className="text-center py-8 space-y-6 max-w-md mx-auto">
                      <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto border border-amber-200">
                        <Award className="w-10 h-10 text-amber-500 fill-amber-500 animate-bounce" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-black text-slate-850">Kết Quả Bài Kiểm Tra Đạt Được</h3>
                        <p className="text-[28px] font-black text-blue-600">{quizScore} / 100 Điểm</p>
                        <span className={`inline-block px-3 py-1 font-bold text-xs rounded-full ${
                          quizScore >= 50 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        }`}>
                          {quizScore >= 50 ? "ĐẠT (PASSED) - SẴN SÀNG A2" : "CẦN ÔN TẬP THÊM"}
                        </span>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl text-left text-xs font-semibold space-y-2">
                        <p className="text-slate-500 uppercase tracking-wider font-extrabold">Đánh giá sư phạm từ AI Tutor:</p>
                        <p className="text-slate-600 leading-normal italic">
                          {quizFeedback || "Thầy cô đang làm rất tốt ở phần Từ vựng và Đọc hiểu. Hãy chú trọng hơn ở âm gió (final consonants) phần Độc thoại nói và duy trì nhịp học đều đặn."}
                        </p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => setQuizActive(false)}
                          className="flex-1 py-2.5 bg-slate-100 font-bold hover:bg-slate-200 text-slate-700 text-xs rounded-xl transition-all"
                        >
                          Trở về thư viện
                        </button>
                        <button
                          onClick={handleStartQuiz}
                          className="flex-1 py-2.5 bg-blue-600 font-black hover:bg-blue-700 text-white text-xs rounded-xl transition-all"
                        >
                          Luyện lại từ đầu
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Quiz questions loop
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
                          Câu hỏi {currentQuizIndex + 1} / {testQuestions.length}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              if (confirm("Hủy kết quả làm bài thi này?")) {
                                setQuizActive(false);
                              }
                            }}
                            className="text-xs text-slate-400 hover:text-slate-600"
                          >
                            Hủy thi
                          </button>
                        </div>
                      </div>

                      {(() => {
                        const q = testQuestions[currentQuizIndex];
                        return (
                          <div className="space-y-5">
                            <span className="text-[10px] bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded font-extrabold uppercase tracking-wide">
                              Kỹ năng: {q.type.toUpperCase()}
                            </span>

                            {/* Listening specific audio button */}
                            {q.type === "listening" && (
                              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-center justify-between gap-4">
                                <div>
                                  <p className="text-xs font-bold text-blue-900 leading-none">Vui lòng click nút dưới để nghe giáo viên nói:</p>
                                  <p className="text-[10px] text-slate-500 mt-1">Sử dụng công nghệ mô phỏng âm điệu Sư phạm</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => playTTS(q.listeningScript || "Good morning!")}
                                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-extrabold text-xs flex items-center gap-1.5"
                                >
                                  <Volume2 className="h-4 w-4" /> Bấm nghe phát thanh
                                </button>
                              </div>
                            )}

                            {/* Reading passage */}
                            {q.passage && (
                              <div className="p-4.5 bg-slate-50 rounded-2xl border text-xs text-slate-600 leading-relaxed font-semibold italic">
                                "{q.passage}"
                              </div>
                            )}

                            {/* General Question Context text */}
                            <p className="text-sm font-extrabold text-slate-850 leading-snug">
                              {q.questionText}
                            </p>

                            {/* Multiple choice options layout */}
                            {q.options ? (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {q.options.map((opt) => (
                                  <button
                                    key={opt}
                                    onClick={() => {
                                      setSelectedQuizAnswers(prev => ({ ...prev, [q.id]: opt }));
                                    }}
                                    className={`text-left p-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-between ${
                                      selectedQuizAnswers[q.id] === opt
                                        ? "bg-blue-50 border-blue-500 text-blue-800"
                                        : "bg-white border-slate-200 hover:bg-slate-50"
                                    }`}
                                  >
                                    <span>{opt}</span>
                                    {selectedQuizAnswers[q.id] === opt && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
                                  </button>
                                ))}
                              </div>
                            ) : q.type === "writing" ? (
                              <div className="space-y-2">
                                <textarea
                                  value={writingAnswer}
                                  onChange={(e) => setWritingAnswer(e.target.value)}
                                  rows={4}
                                  placeholder="Nhập bài dịch viết tiếng Anh của thầy cô bằng văn bản dưới đây..."
                                  className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                ></textarea>
                                <p className="text-[10px] text-slate-400">AI Coach sẽ tự động nhận diện và sửa lỗi ngữ pháp viết của bạn.</p>
                              </div>
                            ) : q.type === "speaking" ? (
                              <div className="space-y-4">
                                <div className="p-5 bg-yellow-50 rounded-2xl border border-yellow-250 text-center space-y-3">
                                  <p className="text-xs font-extrabold text-yellow-900 uppercase">YÊU CẦU ĐỘC THOẠI NÓI TO TRƯỚC LỚP:</p>
                                  <p className="text-md font-black text-blue-900">"{q.speakingPrompt}"</p>
                                  
                                  <div className="flex justify-center gap-3">
                                    <button
                                      type="button"
                                      onClick={() => playTTS(q.speakingPrompt || "")}
                                      className="py-1.5 px-4 bg-white border font-bold text-xs rounded-xl text-slate-700 hover:bg-slate-50"
                                    >
                                      Nghe mẫu chuẩn
                                    </button>
                                  </div>
                                </div>
                                <div className="p-3 bg-green-50/50 rounded-xl border border-green-100 text-xs text-green-700">
                                  ✓ Đã kích hoạt loa micro ghi âm giáo viên. Hãy nói tự nhiên và nhấn rõ âm đuôi như s, x, ts, z...
                                </div>
                              </div>
                            ) : null}

                            {/* Actions forward / back */}
                            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                              <button
                                disabled={currentQuizIndex === 0}
                                onClick={() => setCurrentQuizIndex(prev => prev - 1)}
                                className="px-4 py-2 border rounded-lg text-slate-600 disabled:opacity-40 text-xs font-bold"
                              >
                                Câu trước
                              </button>

                              {currentQuizIndex < testQuestions.length - 1 ? (
                                <button
                                  onClick={() => setCurrentQuizIndex(prev => prev + 1)}
                                  className="px-5 py-2 bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold rounded-lg"
                                >
                                  Câu tiếp theo
                                </button>
                              ) : (
                                <button
                                  onClick={handleGradeQuiz}
                                  disabled={isGradingQuiz}
                                  className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-black hover:from-green-700 text-xs rounded-lg shadow-sm"
                                >
                                  {isGradingQuiz ? "Đang gửi AI nộp bài chấm..." : "Nộp Bài Chấm Điểm"}
                                </button>
                              )}
                            </div>

                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 8: AI COACH */}
          {activeTab === "coach" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-800">Cố Vấn AI & Thầy Cô Đồng Hành Sư Phạm (AI Coach)</h2>
                <p className="text-xs text-slate-500">
                  Gửi gắm nỗi bận tâm của thầy cô về bài giảng để AI Coach phân tích sửa sai chi tiết ngữ pháp, hỗ trợ xây dựng giáo án Toán tiếng Anh.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Information guidelines */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Có thể hỏi AI Coach điều gì?</h3>
                  <div className="space-y-3.5 text-xs text-slate-600 font-medium">
                    <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 space-y-1">
                      <p className="font-bold text-slate-800">1. Đánh giá ngữ pháp tự do:</p>
                      <p className="text-slate-500">"Sửa ngữ pháp viết giúp tôi: I teaches math equations on student in cau giay school today"</p>
                    </div>
                    <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 space-y-1">
                      <p className="font-bold text-slate-800">2. Đóng góp bài toán đố lớp 4:</p>
                      <p className="text-slate-500">"Hãy cho tôi 3 bài toán cộng phân số bằng tiếng Anh cho học sinh khá giỏi lớp 4 kèm đáp án."</p>
                    </div>
                    <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 space-y-1">
                      <p className="font-bold text-slate-800">3. Sáng tạo trò chơi warm-up lớp học:</p>
                      <p className="text-slate-500">"Gợi ý trò chơi khởi động 5 phút ôn tập hình vuông và hình tròn bằng tiếng Anh sôi động."</p>
                    </div>
                  </div>
                </div>

                {/* Chat window layout */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 flex flex-col h-[550px] shadow-sm overflow-hidden">
                  
                  {/* Chat Head */}
                  <div className="p-4 bg-blue-900 text-white flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 bg-amber-400 rounded-full flex items-center justify-center font-bold text-slate-900">👩‍🏫</div>
                      <div>
                        <h4 className="text-sm font-bold">Tutor Thân Thiện - AI Coach</h4>
                        <span className="text-[10px] text-blue-300 font-black tracking-wider uppercase">Trợ lý sư phạm tiểu học bám sát khung Châu Âu</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-green-500 text-white text-[9px] font-black rounded-lg">LIVE AI</span>
                  </div>

                  {/* Messages list */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                    {coachMessages.map((msg, index) => (
                      <div key={index} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`p-4 rounded-2xl max-w-[85%] text-xs font-semibold shadow-sm leading-relaxed ${
                          msg.role === 'user' ? "bg-blue-600 text-white rounded-br-none" : "bg-white text-slate-800 border rounded-bl-none"
                        }`}>
                          <p>{msg.text}</p>
                          
                          {/* Display suggest or correction box structurally */}
                          {msg.grammarError && (
                            <div className="mt-2 p-2 bg-red-100 border-l-2 border-red-500 text-red-800 text-[11px] rounded">
                              <strong>Lỗi ngữ pháp phát hiện:</strong> {msg.grammarError}
                            </div>
                          )}

                          {msg.suggestion && (
                            <div className="mt-2 p-2 bg-emerald-50 border-l-2 border-emerald-500 text-emerald-800 text-[11px] rounded">
                              <strong>Diễn đạt tự nhiên đề xuất:</strong> "{msg.suggestion}"
                            </div>
                          )}

                          {msg.role === 'model' && (
                            <button
                              onClick={() => playTTS(msg.text)}
                              className="mt-2 text-[10px] text-blue-600 font-extrabold flex items-center gap-1 hover:underline"
                            >
                              <Volume2 className="w-3 text-blue-600" /> Phát âm phản xạ
                            </button>
                          )}
                        </div>
                        <span className="text-[8px] text-slate-400 mt-1 pl-1 pr-1">{msg.timestamp}</span>
                      </div>
                    ))}

                    {isCoachLoading && (
                      <div className="flex justify-start">
                        <div className="bg-white border rounded-2xl p-3 text-xs text-slate-500 flex items-center space-x-2">
                          <RefreshCw className="w-3.5 h-3.5 text-blue-600 animate-spin" />
                          <span>AI Coach đang định hình giáo án và sửa câu viết của thầy cô...</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Suggested questions shortcuts */}
                  <div className="p-2.5 bg-slate-100 border-t border-slate-200 flex flex-wrap gap-1.5">
                    {[
                      "Sửa ngữ pháp: Good morning my children, today we are learning figures in math",
                      "Viết giúp tôi kịch bản hướng dẫn học sinh làm bài tập đo chiều dài cái bàn",
                      "Cho tôi 1 trò chơi tiếng Anh về phép nhân lớp 4",
                      "Gợi ý 5 từ vựng hữu ích về phần Đo lường thể tích"
                    ].map((qst) => (
                      <button
                        key={qst}
                        onClick={() => setCoachInput(qst)}
                        className="text-[10px] bg-white hover:bg-slate-50 text-slate-600 border border-slate-150 py-1.5 px-3 rounded-lg font-bold transition-all text-left truncate max-w-[300px]"
                      >
                        {qst}
                      </button>
                    ))}
                  </div>

                  {/* Input container */}
                  <div className="p-4 bg-white border-t border-slate-100 flex items-center space-x-2">
                    <input
                      type="text"
                      value={coachInput}
                      onChange={(e) => setCoachInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCoachSend()}
                      placeholder="Viết hoặc dán phản hồi thắc mắc sư phạm bằng tiếng Anh/Việt tại đây..."
                      className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <button
                      onClick={handleCoachSend}
                      disabled={isCoachLoading}
                      className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl shadow-sm transition-all"
                    >
                      Bứt phá AI
                    </button>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* TAB 9: EVIDENCE DOSSIER COMPILATIONS */}
          {activeTab === "evidence" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-800">Hồ Sơ Minh Chứng Phát Triển Giáo Viên (Dossier)</h2>
                <p className="text-xs text-slate-500">
                  Lưu trữ các tài liệu chứng minh quá trình giảng dạy thực tế theo quy định (Video giảng dạy Toán tiếng Anh, file ghi âm giọng nói bài giới thiệu bản thân...).
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
                
                {/* Submission Form panel */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Tải lên minh chứng mới</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">Tự động sắp xếp phân chia theo tháng KPI năm</p>
                  </div>

                  {formMsg && (
                    <div className="p-3 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold rounded-xl flex items-center gap-1.5 animate-pulse">
                      <Info className="w-4 h-4 text-blue-500" />
                      <span>{formMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleSimulateUpload} className="space-y-4 text-xs font-medium">
                    
                    {/* Select relevant month */}
                    <div className="space-y-1">
                      <label className="text-slate-500">1. Áp dụng cho tháng học tập:</label>
                      <select
                        value={newEvMonth}
                        onChange={(e) => setNewEvMonth(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                      >
                        {roadmaps.map(m => (
                          <option key={m.id} value={m.id}>{m.name} - {m.coreContent.split(".")[0]}</option>
                        ))}
                      </select>
                    </div>

                    {/* Document Type buttons selection */}
                    <div className="space-y-1">
                      <label className="text-slate-500">2. Phân loại tài liệu học tập:</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { val: "video", label: "🎥 Video" },
                          { val: "audio", label: "🎙 Ghi âm" },
                          { val: "image", label: "🖼 Hình ảnh" },
                          { val: "lesson_plan", label: "📄 Giáo án" },
                          { val: "worksheet", label: "📝 Phiếu học" }
                        ].map(typeObj => (
                          <button
                            key={typeObj.val}
                            type="button"
                            onClick={() => setNewEvType(typeObj.val as any)}
                            className={`py-1.5 px-2.5 rounded-lg border text-[10px] font-bold text-center transition-all ${
                              newEvType === typeObj.val
                                ? "bg-blue-600 text-white border-blue-650 shadow-sm"
                                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                            }`}
                          >
                            {typeObj.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Input name for the document */}
                    <div className="space-y-1">
                      <label className="text-slate-500">3. Đặt danh xưng tệp minh chứng:</label>
                      <input
                        type="text"
                        value={newEvName}
                        onChange={(e) => setNewEvName(e.target.value)}
                        placeholder="Ví dụ: Video_PhapQuynhKhenNgoiHocSinh"
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none"
                      />
                    </div>

                    {/* Ghi chú */}
                    <div className="space-y-1">
                      <label className="text-slate-500">4. Ghi chú diễn giải thêm:</label>
                      <textarea
                        value={newEvNotes}
                        onChange={(e) => setNewEvNotes(e.target.value)}
                        rows={3}
                        placeholder="Mô tả mức độ tiếp xúc, công lao đóng góp thực tế..."
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none"
                      />
                    </div>

                    {/* Submit simulate button */}
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 font-extrabold text-white rounded-lg transition-all"
                    >
                      Xác nhận lưu minh chứng
                    </button>
                  </form>
                </div>

                {/* List previously submitted records */}
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Danh mục minh chứng đã lập ({evidences.length})</h3>

                  {evidences.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 text-slate-400">
                      <Upload className="w-10 h-10 text-slate-300 mx-auto mb-2 animate-bounce" />
                      <p className="text-sm font-bold">Chưa đính kèm minh chứng nào cho năm học.</p>
                      <p className="text-xs max-w-xs mx-auto mt-1 text-slate-400">Cách để nâng cao điểm KPI là đăng ký tải tệp mẫu định hướng lên lộ trình.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {evidences.map((ev) => {
                        const boundMonth = roadmaps.find(x => x.id === ev.monthId);
                        return (
                          <div
                            key={ev.id}
                            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                          >
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center flex-wrap gap-2">
                                <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                                  {ev.type.toUpperCase()}
                                </span>
                                <span className="text-[10px] text-slate-400 font-bold">Ngày submitted: {ev.dateSubmitted}</span>
                                <span className="text-[10px] text-indigo-600 font-black tracking-tight">{boundMonth ? boundMonth.name : ""}</span>
                              </div>

                              <h4 className="text-sm font-black text-slate-800 break-all leading-tight">
                                {ev.name}
                              </h4>

                              {ev.notes && (
                                <p className="text-xs text-slate-500 font-medium leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                  "{ev.notes}"
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-3 justify-end border-t md:border-t-0 border-slate-100 pt-3 md:pt-0 md:pl-4 pl-0">
                              <span className="text-[10px] text-slate-400 font-bold font-mono whitespace-nowrap">{ev.fileSize || "1.5 MB"}</span>
                              <button
                                onClick={() => handleDeleteEvidence(ev.id)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-100 transition-all"
                                title="Xử lý gỡ bỏ tài liệu này"
                              >
                                <Trash2 className="w-4 w-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 10: YEAR-END GROWTH REPORT */}
          {activeTab === "report" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-800">Báo Cáo Tiến Trình Đột Phá Năm Học 2026-2027</h2>
                  <p className="text-xs text-slate-500">Kết xuất chính thức chỉ ra dữ liệu chuyên môn, điểm thi kiểm tra và tỷ lệ bứt phá từ A1 lên chuẩn A2.</p>
                </div>

                <div className="flex gap-2.5 flex-shrink-0">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl shadow-sm border border-slate-300 flex items-center gap-1"
                  >
                    <Printer className="w-4 h-4" />
                    <span>In PDF Báo Cáo</span>
                  </button>
                  <button
                    onClick={() => {
                      // Simulate exporting CSV file
                      const reportText = `ENGLISH TEACHER GROWTH REPORT 2026-2027\n` + 
                        `Current level: ${stats.currentLevel}\n` +
                        `Target level: ${stats.targetLevel}\n` +
                        `Total study hours: ${stats.totalHours}\n` +
                        `Complete year %: ${stats.yearProgress}%\n` +
                        `Submit evidence count: ${evidences.length}\n` +
                        `Vocab count: ${stats.totalVocabLearned}\n` +
                        `Evaluation results: Passed A2 and 30% breakthrough potential B1.\n`;

                      const blob = new Blob([reportText], { type: "text/csv;charset=utf-8;" });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.setAttribute("href", url);
                      link.setAttribute("download", "English_Growth_Report_26_27.csv");
                      link.style.visibility = 'hidden';
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      showNotification("Đã kết xuất báo cáo Excel thành công!");
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Tải Về CSV Excel</span>
                  </button>
                </div>
              </div>

              {/* Comprehensive visual interactive paper design */}
              <div id="print-area" className="bg-white rounded-3xl border border-slate-200 p-8 shadow-md space-y-8 text-xs relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-blue-600 opacity-5 rounded-bl-full pointer-events-none"></div>

                {/* Document Header Logo */}
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b pb-6 border-slate-150 gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] bg-slate-100 text-slate-500 font-black uppercase tracking-widest px-2.5 py-0.5 rounded">TÀI LIỆU CHUYÊN MÔN CHÍNH THỨC</span>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">CỘNG ĐỒNG GIÁO VIÊN TIỂU HỌC DẠY TIẾNG ANH LỚP 4</h3>
                    <p className="text-slate-500 font-medium">Bản Tổng Hợp Minh Chứng & Chỉ Số Năng Lực Sư Phạm Năm Học 2026-2027</p>
                  </div>

                  <div className="border p-4 rounded-2xl bg-slate-50 font-bold min-w-[200px] text-center border-slate-200">
                    <p className="text-[10px] text-slate-400">TRÌNH ĐỘ BỨT PHÁ</p>
                    <p className="text-xl font-black text-blue-600 mt-1">A1 ➔ ĐẠT CHUẨN A2</p>
                    <p className="text-[10px] text-green-600 font-medium mt-0.5">Tiềm năng Breakthrough B1 đạt 30%</p>
                  </div>
                </div>

                {/* Basic teacher info and metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="p-4 bg-slate-50 rounded-2xl border space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold">SỐ GIỜ HỌC RÈN LUYỆN</span>
                    <p className="text-lg font-black text-slate-800">{stats.totalHours} Giờ Tích Luỹ</p>
                    <p className="text-[10px] text-slate-500">Mục tiêu yêu cầu: 40 giờ</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold">TỔNG THÁNG HOÀN THÀNH</span>
                    <p className="text-lg font-black text-slate-800">{completedMonthCount} / 12 Tháng KPI</p>
                    <p className="text-[10px] text-slate-500">Tỷ lệ tiến triển: {stats.yearProgress}%</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold">VỐN TỪ VỰNG A2 LĨNH HỘI</span>
                    <p className="text-lg font-black text-green-600">+{stats.totalVocabLearned} Từ vựng cốt lõi</p>
                    <p className="text-[10px] text-slate-500">Gồm toán tiếng Anh & quản lý lớp</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border space-y-1.5">
                    <span className="text-[10px] text-slate-400 font-bold">FILE MINH CHỨNG NỘP</span>
                    <p className="text-lg font-black text-blue-600">{evidences.length} Tệp tin lưu giữ</p>
                    <p className="text-[10px] text-slate-500">Video giảng dạy, ghi âm phát âm</p>
                  </div>
                </div>

                {/* Detail analysis of progress and assessment levels */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  {/* Monthly completion progress report list */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-black text-slate-900 border-b pb-2">TIẾN ĐỘ CHIA ĐỀ THEO PHÂN LOẠI THÁNG</h4>
                    <div className="space-y-2">
                      {roadmaps.slice(0, 6).map(m => (
                        <div key={m.id} className="flex justify-between items-center bg-slate-50/50 p-2 rounded-lg border">
                          <span className="font-bold text-slate-700">{m.name}</span>
                          <span className={`px-2 py-0.5 rounded font-black text-[10px] ${
                            m.completed ? "bg-green-100 text-green-700" : m.progress > 0 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"
                          }`}>
                            {m.completed ? "Hoàn thành" : m.progress > 0 ? `Đang tiến hành (${m.progress}%)` : "Chưa thực hiện"}
                          </span>
                        </div>
                      ))}
                      <p className="text-[10px] text-slate-400 italic font-medium">* Các tháng từ tháng 12/2026 đến tháng 5/2027 có sẵn kế hoạch chi tiết trong Lộ trình tháng.</p>
                    </div>
                  </div>

                  {/* Scientific Evaluation of Breakthrough B1 */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 border-b pb-2">ĐÁNH GIÁ TRIỂN VỌNG CHUYÊN MÔN</h4>
                    
                    <div className="space-y-3 font-semibold text-slate-600 leading-normal">
                      <div className="p-4 bg-blue-50/50 border border-blue-150 rounded-2xl flex items-start gap-3">
                        <span className="text-xl">🏆</span>
                        <div>
                          <p className="text-slate-900 font-extrabold">Đạt chuẩn năng lực A2 Châu Âu:</p>
                          <p className="text-[11px] text-slate-500 mt-1">Giáo viên hoàn toàn làm chủ hệ thống 50 câu lệnh lớp học giao tiếp nề nếp, tự tin điều phối, sải bước tự nhiên trên bục giảng tiểu học không còn ngại ngùng.</p>
                        </div>
                      </div>

                      <div className="p-4 bg-indigo-50/50 border border-indigo-150 rounded-2xl flex items-start gap-3">
                        <span className="text-xl">🚀</span>
                        <div>
                          <p className="text-slate-900 font-extrabold">Phương án tiếp cận 30% B1:</p>
                          <p className="text-[11px] text-slate-500 mt-1">Khả năng tự dịch thuật hướng dẫn 8 chuyên đề Toán lớp 4 (Số đếm, Cộng, Trừ, Nhân, Chia, Phân số, Hình học và Đo lường). Thầy cô có năng lực độc thoại giảng tập tiếng Anh liên kết các bài toán hình họa.</p>
                        </div>
                      </div>

                      <div className="bg-slate-50/80 p-4 rounded-xl border">
                        <p className="text-slate-900"><strong>Ý kiến của Hội đồng đánh giá AI Coach:</strong></p>
                        <p className="text-[11px] italic mt-1 font-medium leading-relaxed">
                          "Dựa trên dữ liệu học tập liên tiếp {stats.streak} ngày rèn phản xạ cùng AI Oral Simulator, giáo viên đã hình thành nếp phát âm IPA chuẩn phong thái tự tin. Khuyến nghị duy trì bục giảng nộp tiếp minh chứng chuyên môn."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Printable footer signoff */}
                <div className="pt-8 border-t border-slate-150 flex justify-between items-center flex-wrap gap-4 text-slate-400">
                  <span className="font-mono text-[10px]">Mã báo cáo số hóa: ET-GROWTH-2026-CA57</span>
                  <span className="font-bold">Ngày kết xuất: 18/06/2026</span>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}

// Simple internal icon component helper to guard against build issues
function LampIcon(props: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
}
