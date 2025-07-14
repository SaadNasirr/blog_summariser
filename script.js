function summariseBlog() {
  const blogText = document.getElementById("blogInput").value;
  const useAI = document.getElementById("useAI").checked;

  if (!blogText.trim()) {
    alert("Please paste a blog first!");
    return;
  }

  // Show loading
  document.getElementById("loading").style.display = "block";
  document.getElementById("summaryBox").textContent = "";

  setTimeout(() => {
    if (useAI) {
      // Simulated AI summary (you can add real API later)
      document.getElementById("summaryBox").textContent = "AI summarization feature coming soon...";
    } else {
      // Keyword-based manual summarization
      const keywords = [
        "work", "remote", "technology", "productivity", "pandemic", "employee",
        "collaboration", "communication", "future", "flexibility", "organization"
      ];

      const rawSentences = blogText.match(/[^\.!\?]+[\.!\?]+/g) || [];

      const scoredSentences = rawSentences.map((sentence) => {
        let score = 0;
        const words = sentence.toLowerCase().split(/\W+/);
        words.forEach((word) => {
          if (keywords.includes(word)) {
            score++;
          }
        });
        return { sentence: sentence.trim(), score };
      });

      scoredSentences.sort((a, b) => b.score - a.score);

      const summary = scoredSentences.slice(0, 3).map(obj => obj.sentence).join(" ");
      document.getElementById("summaryBox").textContent = summary || "Summary could not be generated.";
    }

    document.getElementById("loading").style.display = "none";
  }, 1200);
}

function clearSummary() {
  document.getElementById("blogInput").value = "";
  document.getElementById("summaryBox").textContent = "";
  document.getElementById("loading").style.display = "none";
  document.getElementById("useAI").checked = false;
}
