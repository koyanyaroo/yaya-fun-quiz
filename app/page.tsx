"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Star, RotateCcw, Heart, Sparkles, BookOpen, ArrowLeft } from "lucide-react"

interface Choice {
  id: string
  text: string
}

interface Question {
  id: string
  subject: string
  topic: string
  skill: string
  prompt: string
  type: string
  choices: Choice[]
  answer: string
  explanation: string
  difficulty: string
  tags: string[]
}

interface QuizData {
  questions: Question[]
  sets: any[]
}

type Subject = "english" | "math" | "science"

export default function FirstGradeQuiz() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [quizComplete, setQuizComplete] = useState(false)
  const [answered, setAnswered] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  const loadSubjectQuestions = async (subject: Subject) => {
    try {
      const response = await fetch(`/${subject}-questions.json`)
      const data: QuizData = await response.json()
      const shuffled = [...data.questions].sort(() => Math.random() - 0.5).slice(0, 20)
      setQuestions(shuffled)
      setSelectedSubject(subject)
      setCurrentQuestion(0)
      setSelectedAnswer(null)
      setScore(0)
      setShowResult(false)
      setQuizComplete(false)
      setAnswered(false)
      setShowCelebration(false)
    } catch (error) {
      console.error(`Error loading ${subject} questions:`, error)
    }
  }

  const handleAnswerSelect = (selectedChoice: string) => {
    if (answered) return

    setSelectedAnswer(selectedChoice)
    setAnswered(true)
    setShowResult(true)

    if (selectedChoice === questions[currentQuestion].answer) {
      setScore(score + 1)
      setShowCelebration(true)
      setTimeout(() => setShowCelebration(false), 2000)
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
      setAnswered(false)
    } else {
      setQuizComplete(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setQuizComplete(false)
    setAnswered(false)
    setShowCelebration(false)
    if (selectedSubject) {
      loadSubjectQuestions(selectedSubject)
    }
  }

  const backToSubjects = () => {
    setSelectedSubject(null)
    setQuestions([])
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setQuizComplete(false)
    setAnswered(false)
    setShowCelebration(false)
  }

  const getTypeColor = (subject: string) => {
    switch (subject) {
      case "science":
        return "bg-gradient-to-r from-green-400 to-emerald-600"
      case "math":
        return "bg-gradient-to-r from-blue-400 to-blue-600"
      case "english":
        return "bg-gradient-to-r from-purple-400 to-purple-600"
      default:
        return "bg-gradient-to-r from-orange-400 to-orange-600"
    }
  }

  const getTypeEmoji = (subject: string) => {
    switch (subject) {
      case "science":
        return "🔬"
      case "math":
        return "🔢"
      case "english":
        return "📚"
      default:
        return "🌟"
    }
  }

  const getEncouragingMessage = () => {
    const messages = [
      "You're doing amazing! 🌟",
      "Keep up the great work! 🚀",
      "You're so smart! 🧠",
      "Fantastic job! 🎉",
      "You're a superstar! ⭐",
      "Awesome learning! 📖",
      "You rock! 🎸",
      "Brilliant thinking! 💡",
    ]
    return messages[Math.floor(Math.random() * messages.length)]
  }

  if (!selectedSubject) {
    return (
      <div className="h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 p-4 md:p-6 flex items-center justify-center overflow-hidden">
        <div className="max-w-6xl mx-auto text-center h-full flex flex-col justify-center">
          <div className="mb-6 md:mb-8">
            <div className="text-5xl md:text-7xl lg:text-8xl mb-4 animate-bounce">🎓</div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-purple-600 mb-3 animate-pulse">
              Choose Your Adventure!
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-purple-500 mb-6">
              Pick a subject and let's have fun learning! 🌈
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 flex-1 max-h-96">
            {/* English Card */}
            <Card
              className="cursor-pointer transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl border-4 md:border-6 border-purple-400 bg-gradient-to-br from-purple-100 to-pink-100 hover:shadow-3xl h-full flex items-center"
              onClick={() => loadSubjectQuestions("english")}
            >
              <CardContent className="p-4 md:p-6 lg:p-8 text-center w-full">
                <div className="text-4xl md:text-6xl lg:text-7xl mb-3 animate-bounce" style={{ animationDelay: "0s" }}>
                  📚
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-purple-600 mb-2">English</h2>
                <p className="text-sm md:text-lg text-purple-500 mb-4">Reading, spelling, and grammar fun!</p>
                <div className="bg-purple-200 rounded-full px-3 py-1 text-sm md:text-base text-purple-700 font-semibold">
                  20 Questions
                </div>
              </CardContent>
            </Card>

            {/* Math Card */}
            <Card
              className="cursor-pointer transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl border-4 md:border-6 border-blue-400 bg-gradient-to-br from-blue-100 to-cyan-100 hover:shadow-3xl h-full flex items-center"
              onClick={() => loadSubjectQuestions("math")}
            >
              <CardContent className="p-4 md:p-6 lg:p-8 text-center w-full">
                <div
                  className="text-4xl md:text-6xl lg:text-7xl mb-3 animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                >
                  🔢
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-600 mb-2">Math</h2>
                <p className="text-sm md:text-lg text-blue-500 mb-4">Numbers, shapes, and problem solving!</p>
                <div className="bg-blue-200 rounded-full px-3 py-1 text-sm md:text-base text-blue-700 font-semibold">
                  20 Questions
                </div>
              </CardContent>
            </Card>

            {/* Science Card */}
            <Card
              className="cursor-pointer transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl border-4 md:border-6 border-green-400 bg-gradient-to-br from-green-100 to-emerald-100 hover:shadow-3xl h-full flex items-center"
              onClick={() => loadSubjectQuestions("science")}
            >
              <CardContent className="p-4 md:p-6 lg:p-8 text-center w-full">
                <div
                  className="text-4xl md:text-6xl lg:text-7xl mb-3 animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                >
                  🔬
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-green-600 mb-2">Science</h2>
                <p className="text-sm md:text-lg text-green-500 mb-4">Explore nature and discover amazing facts!</p>
                <div className="bg-green-200 rounded-full px-3 py-1 text-sm md:text-base text-green-700 font-semibold">
                  20 Questions
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 text-base md:text-lg text-purple-600 font-semibold animate-pulse">
            Tap any subject to start your quiz adventure! ✨
          </div>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 flex items-center justify-center p-4 md:p-8 overflow-hidden">
        <div className="text-center animate-bounce">
          <div className="text-6xl md:text-8xl lg:text-9xl mb-4">🎪</div>
          <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-600">
            Getting your fun {selectedSubject} quiz ready...
          </div>
          <div className="text-lg md:text-xl lg:text-2xl text-purple-500 mt-2">Almost there! 🎈</div>
        </div>
      </div>
    )
  }

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <div className="h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 p-4 md:p-6 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-50 z-0"></div>

        <div className="absolute inset-0 pointer-events-none z-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce text-2xl md:text-3xl lg:text-4xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              {["🎉", "⭐", "🌟", "🎈", "🎊", "🏆", "💫", "✨"][Math.floor(Math.random() * 8)]}
            </div>
          ))}
        </div>

        <Card className="w-full max-w-2xl lg:max-w-4xl mx-auto shadow-2xl border-4 md:border-6 lg:border-8 border-yellow-400 bg-white relative z-20 max-h-full overflow-hidden">
          <CardContent className="p-4 md:p-8 lg:p-10 text-center">
            <div className="mb-4 md:mb-6 animate-pulse">
              {percentage >= 80 ? (
                <div className="text-5xl md:text-7xl lg:text-8xl mb-3">🏆</div>
              ) : percentage >= 60 ? (
                <div className="text-5xl md:text-7xl lg:text-8xl mb-3">🌟</div>
              ) : (
                <div className="text-5xl md:text-7xl lg:text-8xl mb-3">🎯</div>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-600 mb-3 md:mb-4 animate-bounce">
              {percentage >= 80
                ? "WOW! You're AMAZING! 🎉"
                : percentage >= 60
                  ? "FANTASTIC Job! 🌟"
                  : "You're Getting Better! 💪"}
            </h1>

            <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-green-600 mb-3 animate-pulse">
              {score} / {questions.length}
            </div>

            <div className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-4 md:mb-6">
              You got {percentage}% correct in {selectedSubject?.charAt(0).toUpperCase() + selectedSubject?.slice(1)}!{" "}
              {percentage >= 80 ? "Perfect!" : percentage >= 60 ? "Great!" : "Keep practicing!"}
            </div>

            <div className="flex gap-2 md:gap-3 justify-center mb-4 md:mb-6">
              {Array.from({ length: Math.min(score, 5) }).map((_, i) => (
                <Star
                  key={i}
                  className="w-8 h-8 md:w-12 md:h-12 lg:w-14 lg:h-14 text-yellow-500 fill-yellow-500 animate-spin"
                  style={{ animationDuration: "3s", animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>

            <div className="text-base md:text-lg lg:text-xl text-purple-600 mb-4 md:mb-6 font-semibold">
              {getEncouragingMessage()}
            </div>

            <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center">
              <Button
                onClick={resetQuiz}
                className="text-lg md:text-xl lg:text-2xl px-6 md:px-8 lg:px-10 py-4 md:py-5 lg:py-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-2xl md:rounded-3xl transform hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl border-3 md:border-4 border-white"
              >
                <RotateCcw className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 mr-2" />
                Try Again! 🎮
              </Button>

              <Button
                onClick={backToSubjects}
                className="text-lg md:text-xl lg:text-2xl px-6 md:px-8 lg:px-10 py-4 md:py-5 lg:py-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-2xl md:rounded-3xl transform hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl border-3 md:border-4 border-white"
              >
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 mr-2" />
                Pick New Subject! 📚
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 p-3 md:p-4 lg:p-6 relative overflow-hidden flex flex-col">
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black bg-opacity-70 z-0"></div>
          <div className="text-6xl md:text-8xl lg:text-9xl animate-bounce relative z-10">🎉</div>
          <div className="absolute inset-0 z-10">
            {Array.from({ length: 15 }).map((_, i) => (
              <div
                key={i}
                className="absolute animate-ping text-4xl md:text-5xl lg:text-6xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random()}s`,
                }}
              >
                ✨
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="fixed top-4 right-4 bg-white rounded-2xl p-4 shadow-2xl border-4 border-yellow-400 z-30">
        <div className="text-center">
          <div className="text-2xl animate-spin" style={{ animationDuration: "3s" }}>
            🏆
          </div>
          <div className="text-lg font-bold text-purple-600 mt-1">
            {score} / {currentQuestion + (answered ? 1 : 0)}
          </div>
          <div className="text-sm text-purple-500 font-semibold">Stars!</div>
        </div>
      </div>

      <div className="fixed bottom-4 left-4 bg-white rounded-2xl p-4 shadow-2xl border-4 border-pink-400 z-30">
        <div className="text-base font-bold text-purple-600 animate-bounce">You're doing great! 🌟</div>
      </div>

      <Button
        onClick={backToSubjects}
        className="fixed top-4 left-4 bg-white hover:bg-gray-50 text-gray-700 rounded-2xl p-3 shadow-2xl border-4 border-gray-400 transform hover:scale-105 active:scale-95 transition-all duration-300 z-30"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>

      <div className="max-w-4xl mx-auto h-full flex flex-col pt-20 pb-20 overflow-hidden">
        {/* Header Section */}
        <div className="text-center mb-3 flex-shrink-0">
          <h1 className="text-lg md:text-xl font-bold text-purple-600 mb-2 animate-pulse">
            🌈 Super Fun {selectedSubject?.charAt(0).toUpperCase() + selectedSubject?.slice(1)} Quiz! 🌈
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 mb-3">
            <span className="text-sm font-semibold text-gray-700 bg-white px-3 py-1 rounded-full shadow-lg border-2 border-yellow-400">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div
              className={`px-3 py-1 rounded-full text-white font-bold text-sm shadow-lg ${getTypeColor(question.subject)} border-2 border-white`}
            >
              {getTypeEmoji(question.subject)} {question.subject.charAt(0).toUpperCase() + question.subject.slice(1)}
            </div>
          </div>
          <div className="bg-white p-2 rounded-xl shadow-lg border-2 border-yellow-400">
            <Progress value={progress} className="w-full h-3 bg-gray-200" />
            <div className="text-sm font-semibold text-purple-600 mt-1">{Math.round(progress)}% Complete! 🚀</div>
          </div>
        </div>

        {/* Question Card */}
        <Card className="shadow-2xl border-4 border-yellow-400 bg-gradient-to-br from-white to-yellow-50 mb-3 flex-1 min-h-0 overflow-hidden">
          <CardContent className="p-4 h-full flex flex-col overflow-hidden">
            <div className="text-center mb-4 flex-shrink-0">
              <div className="text-3xl mb-2">🤔</div>
              <h2 className="text-lg md:text-xl font-bold text-gray-800 leading-tight bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {question.prompt}
              </h2>
            </div>

            {!showResult && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
                {question.choices.map((choice) => (
                  <Button
                    key={choice.id}
                    onClick={() => handleAnswerSelect(choice.text)}
                    className="h-14 text-base font-bold rounded-xl border-3 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl bg-gradient-to-r from-white to-blue-50 border-purple-400 text-purple-700 hover:from-purple-50 hover:to-pink-50 hover:border-purple-500 hover:shadow-2xl"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-center leading-tight">{choice.text}</span>
                      <Sparkles className="w-4 h-4 text-purple-400" />
                    </div>
                  </Button>
                ))}
              </div>
            )}

            {showResult && (
              <div className="flex-1 flex flex-col justify-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  {question.choices.map((choice) => {
                    let buttonClass = "h-14 text-base font-bold rounded-xl border-3 shadow-xl"

                    if (choice.text === question.answer) {
                      buttonClass +=
                        " bg-gradient-to-r from-green-400 to-green-600 border-green-700 text-white animate-pulse"
                    } else if (choice.text === selectedAnswer && choice.text !== question.answer) {
                      buttonClass += " bg-gradient-to-r from-red-400 to-red-600 border-red-700 text-white"
                    } else {
                      buttonClass += " bg-gradient-to-r from-gray-200 to-gray-300 border-gray-400 text-gray-600"
                    }

                    return (
                      <Button key={choice.id} className={buttonClass} disabled>
                        <div className="flex items-center justify-center gap-2">
                          {choice.text === question.answer && <CheckCircle className="w-5 h-5 animate-spin" />}
                          {choice.text === selectedAnswer && choice.text !== question.answer && (
                            <XCircle className="w-5 h-5 animate-bounce" />
                          )}
                          <span className="text-center leading-tight">{choice.text}</span>
                        </div>
                      </Button>
                    )
                  })}
                </div>

                <div className="text-center">
                  {selectedAnswer === question.answer ? (
                    <div className="text-green-600">
                      <div className="text-4xl mb-2 animate-bounce">🎊</div>
                      <div className="text-xl font-bold mb-1">AMAZING! You got it right! 🌟</div>
                      <div className="text-base text-purple-600 font-semibold">{getEncouragingMessage()}</div>
                    </div>
                  ) : (
                    <div className="text-orange-600">
                      <div className="text-4xl mb-2 animate-bounce">🤗</div>
                      <div className="text-xl font-bold mb-1">Good try! Let's learn together! 💪</div>
                      <div className="text-sm mt-2 bg-green-100 p-2 rounded-xl border-2 border-green-400">
                        The answer is: <span className="font-bold text-green-700">{question.answer}</span> ✨
                      </div>
                    </div>
                  )}

                  <div className="mt-2 bg-blue-50 p-2 rounded-xl border-2 border-blue-400">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-bold text-blue-600">Let's Learn!</span>
                    </div>
                    <div className="text-sm text-blue-800 leading-relaxed font-medium">{question.explanation}</div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Next Button */}
        {answered && (
          <div className="text-center flex-shrink-0">
            <Button
              onClick={handleNextQuestion}
              className="text-xl px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-3xl transform hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl border-3 border-white animate-pulse"
            >
              <Heart className="w-5 h-5 mr-2 animate-pulse" />
              {currentQuestion < questions.length - 1 ? "Next Adventure! 🚀" : "See My Results! 🏆"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
