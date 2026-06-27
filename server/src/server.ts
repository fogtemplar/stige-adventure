/**
 * Agent8 GameServer - 스티지의 모험 Leaderboard
 */

export class Server {
  async ping(): Promise<string> {
    return 'pong';
  }

  async getMyAccount(): Promise<string> {
    return $sender.account;
  }

  async submitScore(score: number, nickname: string) {
    if (typeof score !== "number" || score < 0) {
      throw new Error("Invalid score.");
    }
    if (
      typeof nickname !== "string" ||
      nickname.length < 1 ||
      nickname.length > 15
    ) {
      throw new Error("Nickname must be between 1 and 15 characters.");
    }

    const existingRankings = await this.getMyAllRankings();
    const currentBest = existingRankings.length > 0 ? existingRankings[0] : null;

    if (currentBest && score <= currentBest.score) {
      return { updated: false, entry: currentBest, message: "Score not higher than current best." };
    }

    for (const entry of existingRankings) {
      await $global.deleteCollectionItem("rankings", entry.__id);
    }

    const entry = {
      account: $sender.account,
      score,
      nickname,
      createdAt: Date.now(),
    };

    const newEntry = await $global.addCollectionItem("rankings", entry);

    return {
      updated: true,
      entry: newEntry,
      message: currentBest
        ? `New best score! Previous: ${currentBest.score}`
        : `First score recorded!`,
    };
  }

  async getTopRankings() {
    return $global.getCollectionItems("rankings", {
      orderBy: [{ field: "score", direction: "desc" }],
      limit: 20,
    });
  }

  async getMyBestRank() {
    const myRankings = await this.getMyAllRankings();

    if (myRankings.length === 0) {
      return { bestEntry: null, rank: -1 };
    }

    const bestEntry = myRankings[0];

    const higherRankCount = await $global.countCollectionItems("rankings", {
      filters: [{ field: "score", operator: ">", value: bestEntry.score }],
    });

    return {
      bestEntry,
      rank: higherRankCount + 1,
    };
  }

  async getMyAllRankings() {
    const myRankings = await $global.getCollectionItems("rankings", {
      filters: [{ field: "account", operator: "==", value: $sender.account }],
    });

    return myRankings.sort((a: any, b: any) => b.score - a.score);
  }
}
