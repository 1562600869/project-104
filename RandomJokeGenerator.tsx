import React, { useState, useCallback } from "react";

interface JokeData {
  id: string;
  joke: string;
  status?: number;
}

const RandomJokeGenerator: React.FC = () => {
  const [joke, setJoke] = useState<JokeData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJoke = useCallback(async () => {
    setLoading(true);
    setError(null);
    setJoke(null);

    try {
      const response = await fetch("https://icanhazdadjoke.com/", {
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: JokeData = await response.json();

      if (!data.joke || data.joke.trim() === "") {
        setError("Received an empty joke from the API.");
        return;
      }

      setJoke(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch joke";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Random Joke Generator</h1>

      <button onClick={fetchJoke} disabled={loading} style={styles.button}>
        {loading ? "Loading..." : joke ? "Get Another Joke" : "Get a Joke"}
      </button>

      {loading && <p style={styles.loading}>Fetching a joke...</p>}

      {error && (
        <div style={styles.error}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {joke && !loading && (
        <div style={styles.jokeCard}>
          <p style={styles.jokeText}>{joke.joke}</p>
          <p style={styles.jokeId}>ID: {joke.id}</p>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 600,
    margin: "40px auto",
    padding: 24,
    fontFamily: "system-ui, -apple-system, sans-serif",
    textAlign: "center",
  },
  title: {
    marginBottom: 24,
  },
  button: {
    padding: "12px 24px",
    fontSize: 16,
    cursor: "pointer",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#4f46e5",
    color: "#fff",
  },
  loading: {
    marginTop: 20,
    color: "#6b7280",
  },
  error: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    borderRadius: 8,
    border: "1px solid #fecaca",
  },
  jokeCard: {
    marginTop: 24,
    padding: 20,
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    textAlign: "left",
  },
  jokeText: {
    fontSize: 18,
    lineHeight: 1.6,
    margin: 0,
  },
  jokeId: {
    fontSize: 12,
    color: "#9ca3af",
    margin: 0,
    marginTop: 12,
  },
};

export default RandomJokeGenerator;
