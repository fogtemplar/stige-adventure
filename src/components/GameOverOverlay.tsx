import { useState } from "react";
import { useGameServer } from "@agent8/gameserver";
import type { GameLanguage } from "../App";

interface GameOverOverlayProps {
  score: number;
  language: GameLanguage;
  onRestart: () => void;
  onScoreSubmitted: () => void;
}

const copy = {
  ko: {
    title: "게임 오버",
    finalScore: "최종 점수",
    nickname: "닉네임 입력",
    submit: "점수 등록",
    submitting: "등록 중...",
    leaderboard: "리더보드 보기",
    retry: "다시 시작",
    connecting: "서버에 연결 중...",
    serverError: "서버에 연결되지 않았습니다.",
    nicknameRequired: "닉네임을 입력해주세요.",
    nicknameTooLong: "닉네임은 15자 이하로 입력해주세요.",
    submitError: "점수 등록에 실패했습니다."
  },
  en: {
    title: "Game Over",
    finalScore: "Final Score",
    nickname: "Enter your nickname",
    submit: "Submit Score",
    submitting: "Submitting...",
    leaderboard: "View Leaderboard",
    retry: "Play Again",
    connecting: "Connecting to server...",
    serverError: "Server not connected.",
    nicknameRequired: "Please enter a nickname.",
    nicknameTooLong: "Nickname cannot exceed 15 characters.",
    submitError: "Failed to submit score."
  }
};

export default function GameOverOverlay({ score, language, onRestart, onScoreSubmitted }: GameOverOverlayProps) {
  const { connected, server } = useGameServer();
  const [nickname, setNickname] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const t = copy[language];

  const handleSubmit = async () => {
    if (!connected) {
      setError(t.serverError);
      return;
    }
    if (nickname.trim().length === 0) {
      setError(t.nicknameRequired);
      return;
    }
    if (nickname.length > 15) {
      setError(t.nicknameTooLong);
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      await server.remoteFunction("submitScore", [score, nickname.trim()]);
      onScoreSubmitted();
    } catch (e: any) {
      setError(e.message || t.submitError);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full mx-4 shadow-2xl">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">{t.title}</h2>

        <div className="text-center mb-5">
          <p className="text-sm text-gray-500">{t.finalScore}</p>
          <p className="text-4xl font-black text-blue-600">
            {score.toLocaleString()}
          </p>
        </div>

        {connected ? (
          <div className="space-y-3">
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={t.nickname}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 text-base"
              maxLength={15}
              disabled={isSubmitting}
              autoFocus
            />

            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !nickname.trim()}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-bold text-base transition-colors"
            >
              {isSubmitting ? t.submitting : t.submit}
            </button>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}
          </div>
        ) : (
          <div className="text-center py-4 text-gray-400 text-sm">
            {t.connecting}
          </div>
        )}

        <div className="flex gap-2 mt-3">
          <button
            onClick={onScoreSubmitted}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 font-bold text-sm transition-colors"
          >
            {t.leaderboard}
          </button>
          <button
            onClick={onRestart}
            className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-800 font-bold text-sm transition-colors"
          >
            {t.retry}
          </button>
        </div>
      </div>
    </div>
  );
}
