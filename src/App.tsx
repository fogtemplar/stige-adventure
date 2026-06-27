import { useState, useCallback, useEffect } from "react";
import "./App.css";
import GameOverOverlay from "./components/GameOverOverlay";
import LeaderboardDialog from "./components/LeaderboardDialog";

export type GameLanguage = "ko" | "en";

function App() {
  const [showGameOver, setShowGameOver] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [language, setLanguage] = useState<GameLanguage>("ko");

  const handleRestart = useCallback(() => {
    setShowGameOver(false);
    setShowLeaderboard(false);
    const iframe = document.querySelector("iframe") as HTMLIFrameElement | null;
    iframe?.contentWindow?.location.reload();
  }, []);

  const handleScoreSubmitted = useCallback(() => {
    setShowGameOver(false);
    setShowLeaderboard(true);
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "gameOver") {
        if (event.data.lang === "ko" || event.data.lang === "en") {
          setLanguage(event.data.lang);
        }
        setFinalScore(event.data.score);
        setShowGameOver(true);
      } else if (event.data?.type === "gameStart") {
        if (event.data.lang === "ko" || event.data.lang === "en") {
          setLanguage(event.data.lang);
        }
        setShowGameOver(false);
        setShowLeaderboard(false);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <main className="game-shell">
      <iframe
        title="스티지의 모험"
        src="/game/index.html"
        className="game-frame"
        allow="autoplay; fullscreen"
      />

      {showGameOver && (
        <GameOverOverlay
          score={finalScore}
          language={language}
          onRestart={handleRestart}
          onScoreSubmitted={handleScoreSubmitted}
        />
      )}

      <LeaderboardDialog
        isOpen={showLeaderboard}
        language={language}
        onClose={() => setShowLeaderboard(false)}
      />
    </main>
  );
}

export default App;
