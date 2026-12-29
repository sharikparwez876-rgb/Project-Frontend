
import React from "react";

function BriefForm({
  request,
  setRequest,
  onGenerate,
  loading,
}) {
  return (
    <section className="form-card" id="generator">
      <div className="section-heading">
        <div>
          <span className="small-label">STEP 01</span>
          <h2>Enter project request</h2>
        </div>
        <span className="ai-badge">✦ AI Analysis</span>
      </div>

      <label htmlFor="projectRequest">
        Paste your client's original message
      </label>

      <textarea
        id="projectRequest"
        value={request}
        onChange={(e) => setRequest(e.target.value)}
        placeholder="Example: I want a modern website for my clothing business. Customers should be able to view products, buy them online and track orders. I also need an admin panel..."
        rows={7}
      />

      <div className="form-bottom">
        <span>{request.length} characters</span>

        <button
          className="generate-btn"
          onClick={onGenerate}
          disabled={loading || !request.trim()}
        >
          {loading ? "Analysing..." : "✦ Generate Brief"}
        </button>
      </div>

      {loading && (
        <div className="loading-message">
          Analysing requirements and identifying missing details...
        </div>
      )}
    </section>
  );
}

export default BriefForm;
