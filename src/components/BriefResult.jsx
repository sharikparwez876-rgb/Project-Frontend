
import React, { useState } from "react";

function BriefResult({ result }) {
  const [brief, setBrief] = useState(
    result.draftBrief || ""
  );

  const [checklist, setChecklist] = useState(
    (result.deliverablesChecklist || []).map((item) => ({
      text: typeof item === "string" ? item : item.text,
      completed: false,
    }))
  );

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied successfully!");
    } catch {
      alert("Unable to copy. Please select and copy manually.");
    }
  };

  const toggleTask = (index) => {
    setChecklist((previous) =>
      previous.map((item, i) =>
        i === index
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const requirements = [
    {
      title: "Confirmed Requirements",
      data: result.confirmedRequirements || [],
      type: "confirmed",
    },
    {
      title: "Unclear Requirements",
      data: result.unclearRequirements || [],
      type: "unclear",
    },
    {
      title: "Missing Information",
      data: result.missingInformation || [],
      type: "missing",
    },
  ];

  const getText = (item) =>
    typeof item === "string" ? item : item.description || item.text || "";

  return (
    <section className="results" id="features">
      <div className="result-heading">
        <div>
          <span className="small-label">STEP 02</span>
          <h2>Project Analysis</h2>
          <p>Review the requirements identified by BriefReady.</p>
        </div>

        <span className="success-badge">Analysis Complete</span>
      </div>

      <div className="analysis-grid">
        {requirements.map((section) => (
          <div className="analysis-card" key={section.type}>
            <div className={`status-dot ${section.type}`} />

            <h3>{section.title}</h3>

            <h2>{section.data.length}</h2>

            <div className="requirement-list">
              {section.data.map((item, index) => (
                <div className="requirement-item" key={index}>
                  <p>{getText(item)}</p>

                  {typeof item === "object" && item.evidence && (
                    <small>
                      Evidence: "{item.evidence}"
                    </small>
                  )}

                  {typeof item === "object" && item.reason && (
                    <small>{item.reason}</small>
                  )}
                </div>
              ))}

              {section.data.length === 0 && (
                <p className="empty-text">No items identified.</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="output-card">
        <div className="output-header">
          <div>
            <span className="small-label">STEP 03</span>
            <h2>Editable Project Brief</h2>
          </div>

          <button
            className="copy-btn"
            onClick={() => copyText(brief)}
          >
            Copy Brief
          </button>
        </div>

        <textarea
          className="brief-editor"
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          rows={10}
        />
      </div>

      <div className="output-card">
        <h2>Deliverables Checklist</h2>

        {checklist.map((item, index) => (
          <label className="check-item" key={index}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleTask(index)}
            />

            <span className={item.completed ? "completed" : ""}>
              {item.text}
            </span>
          </label>
        ))}
      </div>

      <div className="output-card">
        <h2>Questions for the Client</h2>

        {(result.clientQuestions || []).map((question, index) => (
          <div className="question-item" key={index}>
            <span>{index + 1}</span>
            <p>{getText(question)}</p>
          </div>
        ))}

        {(!result.clientQuestions ||
          result.clientQuestions.length === 0) && (
          <p className="empty-text">No questions generated.</p>
        )}
      </div>

      <button
        className="generate-btn export-btn"
        onClick={() =>
          copyText(
            `PROJECT BRIEF\n\n${brief}\n\nCLIENT QUESTIONS\n${
              (result.clientQuestions || []).map(getText).join("\n")
            }`
          )
        }
      >
        Copy Complete Report
      </button>
    </section>
  );
}

export default BriefResult;
