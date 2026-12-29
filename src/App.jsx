
import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import BriefForm from "./components/BriefForm";
import BriefResult from "./components/BriefResult";
import Briefs from "./Briefs";

function App() {
  const [request, setRequest] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateBrief = async () => {
    if (!request.trim()) {
      setError("Please enter a project request.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/brief/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            projectRequest: request,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to generate brief");
      }

      setResult(data.brief || data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <section className="hero">
          <span className="hero-tag">AI POWERED PROJECT ANALYSIS</span>

          <h1>
            Turn vague ideas into
            <span> clear project briefs.</span>
          </h1>

          <p>
            Paste your client's project request.
            BriefReady will identify requirements,
            missing details and questions that need answers.
          </p>
        </section>

        <BriefForm
          request={request}
          setRequest={setRequest}
          onGenerate={generateBrief}
          loading={loading}
        />

        {error && <div className="error">{error}</div>}

        {result && <BriefResult result={result} />}
      </main>

      <footer>
        <p>BriefReady © 2026 | HackTheFuture Hackathon</p>
      </footer>
    </div>
  );
}

export default App;
