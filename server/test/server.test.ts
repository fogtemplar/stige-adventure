describe('Server', () => {
  test('ping returns pong', async (server) => {
    const result = await server.ping();
    expect(result).toBe('pong');
  });

  test('getMyAccount returns account', async (server) => {
    const result = await server.getMyAccount();
    expect(result).toBeTruthy();
  });

  test('connect changes user', async (server) => {
    server.connect({ account: 'user-alice' });
    const account = await server.getMyAccount();
    expect(account).toBe('user-alice');
  });

  test('submitScore validates nickname length', async (server) => {
    server.connect({ account: 'player1' });

    try {
      await server.submitScore(100, '');
      expect(true).toBe(false);
    } catch (e: any) {
      expect(e.message).toContain('Nickname');
    }
  });

  test('submitScore validates score', async (server) => {
    server.connect({ account: 'player1' });

    try {
      await server.submitScore(-1, 'tester');
      expect(true).toBe(false);
    } catch (e: any) {
      expect(e.message).toContain('Invalid score');
    }
  });

  test('submitScore records first score', async (server) => {
    server.connect({ account: 'player2' });

    const result = await server.submitScore(100, 'tester2');
    expect(result.updated).toBe(true);
    expect(result.entry.score).toBe(100);
    expect(result.entry.nickname).toBe('tester2');
  });

  test('submitScore updates if higher', async (server) => {
    server.connect({ account: 'player3' });

    await server.submitScore(50, 'tester3');
    const result = await server.submitScore(200, 'tester3');
    expect(result.updated).toBe(true);
    expect(result.entry.score).toBe(200);
  });

  test('submitScore rejects lower score', async (server) => {
    server.connect({ account: 'player4' });

    await server.submitScore(300, 'tester4');
    const result = await server.submitScore(150, 'tester4');
    expect(result.updated).toBe(false);
  });

  test('getTopRankings returns sorted entries', async (server) => {
    server.connect({ account: 'p1' });
    await server.submitScore(10, 'p1');
    server.connect({ account: 'p2' });
    await server.submitScore(50, 'p2');
    server.connect({ account: 'p3' });
    await server.submitScore(30, 'p3');

    const top = await server.getTopRankings();
    expect(top.length).toBeGreaterThanOrEqual(3);
    expect(top[0].score).toBeGreaterThanOrEqual(top[top.length - 1].score);
  });

  test('getMyBestRank returns correct rank', async (server) => {
    server.connect({ account: 'rank-tester' });
    await server.submitScore(420, 'ranker');

    const best = await server.getMyBestRank();
    expect(best.bestEntry).toBeTruthy();
    expect(best.bestEntry.score).toBe(420);
    expect(best.rank).toBeGreaterThan(0);
  });
});
