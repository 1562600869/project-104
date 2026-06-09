import React, { useState, useEffect, useCallback } from "react";

interface Joke {
  id: string;
  joke: string;
  status: number;
}

const RandomJokeGenerator: React.FC = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJoke = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://icanhazdadjoke.com/", {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        throw new Error(`请求失败: ${response.status} ${response.statusText}`);
      }
      const data: Joke = await response.json();
      if (!data.joke) {
        throw new Error("返回的笑话内容为空");
      }
      setJoke(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "未知错误");
      setJoke(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJoke();
  }, [fetchJoke]);

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", textAlign: "center" }}>
      <h2>随机笑话生成器</h2>

      {loading && <p>加载中...</p>}

      {error && <p style={{ color: "red" }}>错误: {error}</p>}

      {!loading && !error && joke && (
        <div>
          <p style={{ fontSize: 18, lineHeight: 1.6 }}>{joke.joke}</p>
          <p style={{ color: "#888", fontSize: 12 }}>ID: {joke.id}</p>
        </div>
      )}

      {!loading && !error && !joke && <p>暂无笑话</p>}

      <button
        onClick={fetchJoke}
        disabled={loading}
        style={{ marginTop: 16, padding: "8px 24px", cursor: loading ? "not-allowed" : "pointer" }}
      >
        {loading ? "加载中..." : "换一个"}
      </button>
    </div>
  );
};

export default RandomJokeGenerator;
