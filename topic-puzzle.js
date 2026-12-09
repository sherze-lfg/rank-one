(function () {
  "use strict";

  const formats = {
    compare: {
      draft: "A Few Options We Like",
      intro: "Here are some options from our notes. Each option has a short description, followed by a list of related guides.",
      brief: "Help someone compare their options and choose one that fits.",
      sections: ["Our shortlist", "Notes on each option", "Related guides"],
      cards: [
        ["primary", "Content", "Compare the options side by side", "Add a table with the same decision criteria for each option.", "Readers can compare the options on equal terms.", "The shortlist gives each option different details, so it’s hard to compare them."],
        ["proof", "Evidence", "Add a documented side-by-side test", "Show how each option performed under the same conditions. Include the setup and limits of the test.", "The comparisons now have firsthand evidence.", "The shortlist contains opinions without a documented comparison."],
        ["answer", "Content", "Lead with a pick and who it suits", "Put one recommendation first. Name the person or situation it suits and give one reason.", "Readers who want a quick decision now have a starting point.", "The page starts with a list and leaves the main recommendation implicit."],
        ["support", "Content", "Show when to pick an alternative", "Add a short trade-off for each option so readers can adapt the recommendation to their situation.", "Readers can handle situations where the first pick is a poor fit.", "The page gives few clues about which options to rule out."]
      ],
      competitors: [
        ["Comparison Desk", "A side-by-side comparison", "Compares the options using the same criteria throughout."],
        ["Field Trials", "A shortlist with test notes", "Shows the comparison setup and where each option fell short."],
        ["Quick Pick", "What to choose for your situation", "Leads with a recommendation and gives alternatives."]
      ]
    },
    fix: {
      draft: "Notes on Common Problems",
      intro: "Several things can go wrong during a project. We’ve collected a few checks we often try when something looks off.",
      brief: "Help readers narrow down the cause and choose a useful next check.",
      sections: ["Common problems", "Things to check", "Further reading"],
      cards: [
        ["primary", "Content", "Match symptoms to likely causes", "Add a diagnostic table. For each visible symptom, say what to check and what the result suggests.", "Readers can narrow the list using what they actually see.", "The draft lists possible causes without giving readers a way to tell them apart."],
        ["proof", "Evidence", "Show a documented diagnosis", "Add an annotated example from a real test. Record what you checked first and why the result changed the diagnosis.", "The method now has a worked example that readers can compare with their own case.", "The draft has no worked example of the problem."],
        ["answer", "Content", "Put the first check above the intro", "Give one simple observation to make first. Explain which branch to follow based on the result.", "Readers can start troubleshooting immediately.", "The first useful check is buried in the guide."],
        ["support", "Content", "Add a way to verify the fix", "For each likely cause, explain what should change after the fix and when to revisit the diagnosis.", "Readers have a way to tell whether the change helped.", "The draft gives fixes without explaining how to check their results."]
      ],
      competitors: [
        ["Troubleshooting Notes", "Symptoms and the first checks to make", "Maps visible symptoms to possible causes."],
        ["The Test Bench", "A worked diagnosis", "Documents observations and shows how they narrow the cause."],
        ["First Check", "What to check when something goes wrong", "Starts with the simplest observation, then branches."]
      ]
    },
    how: {
      draft: "Getting Started",
      intro: "The basics are fairly straightforward. A little preparation usually makes the work easier to finish.",
      brief: "Give readers a plan they can follow from setup to a finished result.",
      sections: ["Preparation", "A few suggestions", "Related reading"],
      cards: [
        ["primary", "Content", "Write an ordered checklist", "Turn the broad advice into numbered actions. Put prerequisites before the steps that need them.", "The page now gives readers a start-to-finish sequence.", "The draft has helpful notes, but no ordered sequence."],
        ["proof", "Evidence", "Walk through a finished example", "Show one example from the initial setup to the result. Document the time, inputs, and adjustments.", "Readers can see what the process produces under stated conditions.", "The draft gives no example of a completed result."],
        ["answer", "Content", "Put the short plan at the top", "Summarize the essential steps in two or three lines and say what readers need before they start.", "The main steps can now be read before the details.", "The preparation section takes a while to reach the actual method."],
        ["support", "Content", "Mark checkpoints along the way", "After the most important steps, show what readers should see before moving on.", "Readers can check their work without waiting until the end.", "Readers have no way to tell whether the intermediate steps went as planned."]
      ],
      competitors: [
        ["The Practical Guide", "A numbered walkthrough", "Lists the setup, steps, and result in order."],
        ["Worked Examples", "A finished example with notes", "Shows inputs, the first attempt, and the changes that helped."],
        ["Start Here", "The short version first", "Gives the essentials before the longer explanation."]
      ]
    },
    explain: {
      draft: "A Note on the Basics",
      intro: "This term comes up regularly in guides on the subject. It’s connected to several other ideas that can make it seem more complicated than it is.",
      brief: "Explain the term in plain language and show how to recognize it.",
      sections: ["Background", "Related terms", "More reading"],
      cards: [
        ["primary", "Content", "Define the term and its limits", "Give a plain definition and show where the term applies. Distinguish it from a closely related term.", "The page now explains what the term covers.", "The draft discusses related ideas without clearly defining the term."],
        ["proof", "Evidence", "Document a concrete example", "Add a labeled illustration or observation. Explain what the reader can see and why it fits the definition.", "The definition is backed by a specific example readers can inspect.", "The draft has no example readers can point to."],
        ["answer", "Content", "Open with a one sentence answer", "Put the meaning in the first sentence and connect it to what readers are likely trying to understand.", "The page now has a short answer that stands on its own.", "Readers have to wade through background before finding the meaning."],
        ["support", "Content", "Address a common mix-up", "Explain a nearby term in one line, then use a concrete example to show the difference.", "The explanation now deals with an easy source of confusion.", "The related terms are listed without showing how they differ."]
      ],
      competitors: [
        ["Plain Terms", "The definition in context", "Explains the term in everyday language."],
        ["The Illustrated Index", "A labeled example", "Uses a specific example to show the definition in practice."],
        ["Reference Desk", "The difference between related terms", "Compares the apparent similarities and important distinctions."]
      ]
    }
  };

  const profiles = [
    { weights: [13, 8, 9, 10], leads: ["primary", "support", "answer", "proof"] },
    { weights: [9, 14, 10, 8], leads: ["proof", "primary", "answer", "support"] },
    { weights: [11, 10, 9, 8], leads: ["index", "primary", "proof", "answer"], requires: "index" },
    { weights: [10, 9, 13, 8], leads: ["answer", "primary", "proof", "support"] }
  ];

  function makeTopicPuzzle(topic, position) {
    const format = formats[topic.intent];
    const profile = profiles[position % profiles.length];
    const indexNote = "A noindex tag from the draft stage keeps this page out of search.";
    const content = format.cards.map(([id, type, label, preview, effect], index) => ({
      id, type, label, preview, effect, impact: profile.weights[index]
    }));
    const edits = [
      ...content,
      {
        id: "title", type: "SEO", label: "Write a more specific page title", impact: 6,
        preview: topic.query.charAt(0).toUpperCase() + topic.query.slice(1),
        effect: "The title now tells searchers which question the page addresses."
      },
      {
        id: "links", type: "SEO", label: "Link from the topic index", impact: 4,
        preview: `Add a descriptive link from the site’s index for ${topic.field}.`,
        effect: "Readers can find this guide from a relevant page."
      },
      profile.requires
        ? {
            id: "index", type: "Technical", label: "Remove the draft noindex tag", impact: 0,
            preview: "Allow this published page to be indexed by removing a directive left over from drafting.",
            effect: "The page can now appear in the simulated results."
          }
        : {
            id: "speed", type: "Technical", label: "Serve smaller images on phones", impact: 2,
            preview: "Use appropriately sized versions of existing images on small screens.",
            effect: "The page loads less image data on mobile."
          },
      {
        id: "banner", type: "Content", label: "Lead with a general welcome banner", impact: -3,
        preview: `Add a large welcome panel about ${topic.field} above the page’s main content.`,
        effect: "The welcome panel pushes the information searchers came for farther down the page."
      }
    ];
    const hints = Object.fromEntries(format.cards.map(([id, , , , , clue]) => [id, clue]));
    hints.index = indexNote;
    const deckStart = Math.floor(position / profiles.length) % edits.length;

    return {
      id: `topic-${topic.query.replace(/[^a-z0-9]+/g, "-")}`,
      site: topic.site,
      domain: `${topic.slug}.example`,
      path: `guides / ${topic.field}`,
      query: topic.query,
      brief: format.brief,
      title: format.draft,
      intro: format.intro,
      sections: format.sections,
      audit: profile.leads.slice(0, 3).map(id => hints[id]),
      competitors: format.competitors,
      base: 32,
      thresholds: [profile.requires ? 76 : 77, 66, 57, 51, 47, 42, 38, 34, 31],
      edits: [...edits.slice(deckStart), ...edits.slice(0, deckStart)],
      pairs: [["primary", "proof", 5], ["primary", "support", 4], ["primary", "answer", 3]],
      requires: profile.requires,
      answer: ["primary", "answer"],
      citation: ["primary", "proof"],
      leads: profile.leads,
      hints
    };
  }

  globalThis.RankOneTopicPuzzle = { makeTopicPuzzle };
})();
