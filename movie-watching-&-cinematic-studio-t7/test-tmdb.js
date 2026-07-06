const DEFAULT_API_KEY = "e60640e48770b7fa9625a13c4fffb27c";
const DEFAULT_READ_ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNjA2NDBlNDg3NzBiN2ZhOTYyNWExM2M0ZmZmYjI3YyIsIm5iZiI6MTc4MTgwNjMwMy40NTQwMDAyLCJzdWIiOiI2YTM0MzRkZjIyYjZmYmQwZTA1MmMxNzAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.640SWObNE5j7AIOq-Xqqd1_R0qq1XqNNJ6XXQ5wkldw";

async function runTest() {
  const endpoint = "/trending/movie/week";
  const buildUrl = (useToken, customKey) => {
    const urlObj = new URL(`https://api.themoviedb.org/3${endpoint}`);
    const apiKeyToUse = customKey || process.env.TMDB_API_KEY || DEFAULT_API_KEY;
    if (!useToken && apiKeyToUse) {
      urlObj.searchParams.set("api_key", apiKeyToUse);
    }
    return urlObj.toString();
  };

  const attempts = [
    {
      name: "Fallback Read Access Token",
      applicable: !!DEFAULT_READ_ACCESS_TOKEN,
      action: async () => {
        const url = buildUrl(true);
        console.log("Attempting Fallback Read Access Token with URL:", url);
        const res = await fetch(url, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${DEFAULT_READ_ACCESS_TOKEN}`
          }
        });
        if (res.ok) return await res.json();
        throw new Error(`Fallback Read Token status: ${res.status}`);
      }
    },
    {
      name: "Fallback API Key",
      applicable: !!DEFAULT_API_KEY,
      action: async () => {
        const url = buildUrl(false, DEFAULT_API_KEY);
        console.log("Attempting Fallback API Key with URL:", url);
        const res = await fetch(url, {
          headers: { Accept: "application/json" }
        });
        if (res.ok) return await res.json();
        throw new Error(`Fallback API Key status: ${res.status}`);
      }
    }
  ];

  for (const attempt of attempts) {
    try {
      const data = await attempt.action();
      console.log(`Success with [${attempt.name}]! Result count:`, data.results ? data.results.length : "none");
      return;
    } catch (err) {
      console.log(`Failed [${attempt.name}]:`, err.message);
    }
  }
}

runTest();
