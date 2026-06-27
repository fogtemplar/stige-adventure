import { useState, useEffect } from "react";
import { useGameServer } from "@agent8/gameserver";
import type { GameLanguage } from "../App";

interface ScoreEntry {
  __id: string;
  account: string;
  nickname: string;
  score: number;
}

interface LeaderboardDialogProps {
  isOpen: boolean;
  language: GameLanguage;
  onClose: () => void;
}

const copy = {
  ko: {
    title: "리더보드",
    loading: "불러오는 중...",
    empty: "아직 점수가 없습니다. 첫 기록을 남겨보세요!",
    yourBest: "내 최고 기록",
    close: "닫기"
  },
  en: {
    title: "Leaderboard",
    loading: "Loading...",
    empty: "No scores yet. Be the first!",
    yourBest: "Your Best",
    close: "Close"
  }
};

export default function LeaderboardDialog({ isOpen, language, onClose }: LeaderboardDialogProps) {
  const { connected, server } = useGameServer();
  const [topRanks, setTopRanks] = useState<ScoreEntry[]>([]);
  const [myRank, setMyRank] = useState<{
    bestEntry: ScoreEntry | null;
    rank: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen || !connected) return;

    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        const [top, my] = await Promise.all([
          server.remoteFunction("getTopRankings"),
          server.remoteFunction("getMyBestRank"),
        ]);
        setTopRanks(top as ScoreEntry[]);
        setMyRank(my as { bestEntry: ScoreEntry | null; rank: number });
      } catch (error) {
        console.error("Failed to fetch leaderboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [isOpen, connected, server]);

  if (!isOpen) return null;
  const t = copy[language];

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{t.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8 text-gray-400">{t.loading}</div>
        ) : (
          <div>
            {topRanks.length === 0 ? (
              <div className="text-center py-8 text-gray-400">{t.empty}</div>
            ) : (
              <div className="space-y-1.5 mb-6">
                {topRanks.map((entry, index) => (
                  <div
                    key={entry.__id}
                    className={`flex justify-between items-center p-2.5 rounded ${
                      entry.account === server.account
                        ? "bg-blue-100 border border-blue-200"
                        : "bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-bold w-7 text-right ${index < 3 ? "text-amber-500" : "text-gray-400"}`}>
                        {index === 0 ? "1st" : index === 1 ? "2nd" : index === 2 ? "3rd" : `#${index + 1}`}
                      </span>
                      <span className="text-gray-700 font-medium">{entry.nickname}</span>
                    </div>
                    <span className="font-bold text-gray-800">
                      {entry.score.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {myRank && myRank.bestEntry && myRank.rank > 20 && (
              <div className="border-t pt-4">
                <h3 className="text-sm font-semibold text-gray-500 mb-2">{t.yourBest}</h3>
                <div className="flex justify-between items-center p-2.5 bg-blue-50 border border-blue-200 rounded">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-500">#{myRank.rank}</span>
                    <span className="text-gray-700 font-medium">{myRank.bestEntry.nickname}</span>
                  </div>
                  <span className="font-bold text-gray-800">
                    {myRank.bestEntry.score.toLocaleString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full mt-4 px-4 py-2.5 bg-gray-700 text-white rounded-lg hover:bg-gray-800 font-medium transition-colors"
        >
          {t.close}
        </button>
      </div>
    </div>
  );
}
