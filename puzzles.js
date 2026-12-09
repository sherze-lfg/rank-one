(function () {
  "use strict";

  function edit(id, type, label, impact, preview, effect) {
    return { id, type, label, impact, preview, effect };
  }

  const puzzles = [
    {
      id: "carry-on",
      site: "Cabin Miles",
      domain: "cabinmiles.example",
      path: "gear / carry-on backpacks",
      query: "best carry-on backpack for budget airlines",
      brief: "Help travelers pick a bag that fits before they get to the gate.",
      title: "Eight Travel Backpacks We Love",
      intro: "We’re always looking for a great travel backpack. Here are eight favorites for everything from weekend trips to longer adventures.",
      sections: ["Our eight favorite bags", "How we picked them", "Where to buy"],
      audit: ["Eight bags are listed, with no airline size limits.", "Bag dimensions come from product listings.", "The first recommendation appears after a general introduction."],
      competitors: [
        ["Underseat Guide", "Budget Airline Personal Item Sizes & Bags", "An airline-by-airline size table with checked fits."],
        ["The Light Packer", "5 Carry-Ons for Strict Airline Limits", "Shortlists by airline, with one pick for tighter limits."],
        ["Gate Check", "What Actually Fits Under the Seat?", "Measurements taken with each backpack fully packed."]
      ],
      base: 34,
      thresholds: [78, 60, 45, 42, 40, 38, 36],
      edits: [
        edit("table", "Content", "Compare airline limits", 11, "Add a fit table. The Cove 20 fits Aster Air’s listed 40 × 30 × 20 cm allowance. Blue Finch allows 38 × 28 × 18 cm, so the Cove is too wide.", "Travelers can now compare sizes at a glance."),
        edit("measure", "Evidence", "Test the bags fully packed", 10, "Publish an overnight packing test. The Cove 20 expanded from 38 × 29 × 17 cm to 39 × 30 × 19 cm. The Tern 16 measured 37 × 27 × 17 cm when packed.", "The guide now shows how bag dimensions change once packed."),
        edit("answer", "Content", "Lead with one pick", 8, "Open with the recommendation: “Choose the Cove 20 if your allowance is at least 40 × 30 × 20 cm. For tighter limits, start with the Tern 16.”", "Readers can find a recommendation immediately."),
        edit("strict", "Content", "Add picks for stricter airlines", 9, "Add a shortlist for tight limits. Blue Finch travelers can choose between the slim Tern 16 and the lighter Finch Rolltop, with listed measurements for both.", "The page now serves travelers with the tightest limits."),
        edit("title", "SEO", "Rewrite the title", 6, "Best Carry-On Backpacks for Budget Airlines", "The result now describes what travelers are searching for."),
        edit("links", "SEO", "Add an internal link", 4, "Link this guide from the site’s popular carry-on rules page with a descriptive label.", "The related rules page now points travelers to this roundup."),
        edit("speed", "Technical", "Compress the photos", 2, "Serve smaller images to mobile readers while preserving the bag details.", "The photos load faster on mobile."),
        edit("snippet", "SEO", "Rewrite the description", 0, "Compare eight travel backpacks and find a compact bag for your next budget flight.", "The preview is clearer. The guide itself has the same information.")
      ],
      pairs: [["table", "measure", 6], ["table", "strict", 4], ["table", "answer", 3]],
      answer: ["table", "answer"],
      citation: ["table", "measure"],
      leads: ["table", "measure", "answer", "strict"]
    },
    {
      id: "bike-chain",
      site: "Spoke & Spanner",
      domain: "spokeandspanner.example",
      path: "workshop / chain troubleshooting",
      query: "how to fix a slipping bike chain",
      brief: "Help a rider identify the cause and try the right fix.",
      title: "A Few Words About Bike Chains",
      intro: "We see a lot of bike chains at our workshop. Many problems are easy to sort out with a few tools and a little patience.",
      sections: ["About our workshop", "Cleaning the chain", "Booking a repair"],
      audit: ["The guide gives one fix for several distinct symptoms.", "The first useful instruction is buried below the introduction.", "The shop has original repair photos that the page could use."],
      competitors: [
        ["Freewheel School", "Why Your Bike Chain Is Skipping", "A symptom-to-cause chart and safe first checks."],
        ["Roadside Repairs", "Fix a Skipping Chain in Four Checks", "Starts with a short diagnostic sequence."],
        ["The Workstand", "Worn Chain or Bad Shifting?", "Workshop photos demonstrate the difference."]
      ],
      base: 32,
      thresholds: [76, 65, 56, 49, 46, 42, 39, 35],
      edits: [
        edit("diagnosis", "Content", "Add a symptom-to-fix table", 13, "Map skipping under load, shifting trouble, and stiff links to separate checks.", "Readers can choose checks that match their symptoms."),
        edit("example", "Evidence", "Show an annotated repair", 11, "Use original workshop photos to show how a worn chain is identified.", "An original repair shows how the diagnosis works in practice."),
        edit("answer", "Content", "Move the quick checks up", 9, "Put a short list of first checks before the workshop introduction.", "Riders can start troubleshooting as soon as they open the guide."),
        edit("title", "SEO", "Give the guide a precise title", 7, "How to Diagnose and Fix a Slipping Bike Chain", "The title now promises a guide to the actual problem."),
        edit("steps", "Content", "Add a repair sequence", 10, "Show which symptoms call for cleaning, adjustment, replacement, or a shop visit.", "The guide now explains what to do after the first check."),
        edit("links", "SEO", "Link from the drivetrain guide", 4, "Add a descriptive link from the workshop’s drivetrain maintenance page.", "The broader maintenance guide now leads to this repair."),
        edit("snippet", "SEO", "Mention the shop in the preview", 1, "Spoke & Spanner shares workshop advice on caring for your bike chain.", "The preview names the shop and the page still needs practical guidance."),
        edit("speed", "Technical", "Optimize the repair photos", 2, "Resize large photos for mobile before serving them.", "Mobile readers now download smaller files.")
      ],
      pairs: [["diagnosis", "example", 5], ["diagnosis", "steps", 5]],
      answer: ["diagnosis", "answer"],
      citation: ["diagnosis", "example"],
      leads: ["diagnosis", "answer", "example", "steps"]
    },
    {
      id: "bread",
      site: "Crumb Notes",
      domain: "crumbnotes.example",
      path: "learn / dough troubleshooting",
      query: "why is my sourdough gummy inside",
      brief: "Give a frustrated baker a way to diagnose what happened.",
      title: "Troubleshooting Your Sourdough",
      intro: "Sourdough takes practice. Here are a few things to keep in mind when a bake comes out differently than expected.",
      sections: ["Common baking problems", "Our starter", "More sourdough recipes"],
      audit: ["The copy treats all gummy loaves as underbaked.", "Three unrelated baking problems share the same page.", "The test kitchen kept notes from several repeat bakes."],
      competitors: [
        ["The Everyday Loaf", "Gummy Sourdough: 4 Causes to Check", "Separates cooling, fermentation, and baking issues."],
        ["Bench Flour", "How to Read a Gummy Sourdough Crumb", "Photos show coarse and tight crumb patterns."],
        ["Bake Log", "Why Sourdough Turns Gummy", "Short diagnosis and a test-bake comparison."]
      ],
      base: 30,
      thresholds: [73, 63, 56, 50, 46, 42, 38, 34, 31],
      edits: [
        edit("causes", "Content", "Separate the likely causes", 13, "Give cooling, underbaking, and underfermentation their own checks.", "The page now distinguishes several causes of a gummy crumb."),
        edit("photos", "Evidence", "Compare crumb photos", 10, "Label original cross-sections from different test bakes with what changed.", "Bakers can now compare their loaf with documented examples."),
        edit("answer", "Content", "Add a quick diagnosis", 8, "Open with cues for when the loaf was sliced, how it cooled, and where the gumminess appears.", "Readers can start with a short set of checks."),
        edit("test", "Evidence", "Publish the repeat-bake notes", 9, "Show what the test kitchen observed when changing one variable at a time.", "The advice is now backed by documented bake results."),
        edit("title", "SEO", "Use a focused search title", 6, "Why Is My Sourdough Gummy Inside?", "The title names the specific problem readers are trying to solve."),
        edit("split", "SEO", "Move other problems to their own guides", 5, "Give shaping and starter issues separate pages, with links from this diagnosis.", "The main page now stays focused on gummy loaves."),
        edit("schema", "Technical", "Mark up the site logo", 0, "Add logo information to the site’s organization data.", "The organization data is clearer. The dough diagnosis is unchanged."),
        edit("speed", "Technical", "Shrink the hero photo", 2, "Replace the original-sized hero image with a responsive image.", "The guide loads a smaller image on narrow screens.")
      ],
      pairs: [["causes", "photos", 5], ["causes", "test", 5], ["causes", "answer", 2]],
      answer: ["causes", "answer"],
      citation: ["causes", "test"],
      leads: ["causes", "photos", "test", "answer"]
    },
    {
      id: "bus",
      site: "Mesa Transit",
      domain: "mesatransit.example",
      path: "routes / weekend timetables",
      query: "does the mesa harbor bus run on sundays",
      brief: "Get riders a clear answer and a timetable they can use.",
      title: "Mesa Harbor Route Information",
      intro: "The Harbor route connects the central station and the ferry terminal. Check service information before planning your trip.",
      sections: ["About the route", "Timetable image", "Contact transit"],
      audit: ["A leftover noindex tag keeps the page out of the simulated results.", "The timetable is available only as an image.", "The page never says whether Sunday service runs."],
      competitors: [
        ["Harbor Ferry", "Getting Here on Sunday", "Names the bus and points riders to a timetable."],
        ["Mesa Weekend", "Mesa Harbor Bus on Sundays", "A short answer, hours, and pickup information."],
        ["The Commuter Desk", "Mesa Harbor Route and Stops", "Text timetable and key station details."]
      ],
      base: 34,
      requires: "index",
      thresholds: [72, 63, 56, 50, 46, 42, 38],
      edits: [
        edit("index", "Technical", "Allow the page to be indexed", 0, "Remove the noindex tag left over from the timetable redesign.", "The simulator can now include the page in search results."),
        edit("answer", "Content", "Answer the Sunday question first", 12, "State that Sunday service runs and give the first and last departures.", "Riders can see Sunday availability immediately."),
        edit("schedule", "Content", "Publish the timetable as text", 12, "List Sunday departures in an accessible table with both terminals clearly labeled.", "The timetable can now be read, searched, and quoted."),
        edit("source", "Evidence", "Add the schedule’s effective date", 8, "Show the revision date and link to the official service bulletin.", "Riders can verify which timetable is in effect."),
        edit("title", "SEO", "Put Sunday hours in the title", 6, "Mesa Harbor Bus Sunday Timetable and Stops", "The result title now matches the question about Sunday service."),
        edit("stops", "Content", "Add terminal pickup details", 7, "Name the starting platforms and mark the ferry transfer point.", "The guide helps riders find both pickup points."),
        edit("link", "SEO", "Link from the weekend route index", 4, "Add a clear route link from the weekend transit directory.", "Riders have a direct path from the weekend service index."),
        edit("image", "Technical", "Optimize the timetable image", 1, "Compress the existing timetable image.", "The image loads faster and remains the same timetable.")
      ],
      pairs: [["answer", "schedule", 5], ["schedule", "source", 4]],
      answer: ["answer", "schedule"],
      citation: ["schedule", "source"],
      leads: ["index", "answer", "schedule", "source"]
    },
    {
      id: "desk",
      site: "Small Room Studio",
      domain: "smallroomstudio.example",
      path: "guides / standing desks",
      query: "standing desk for a 40 inch wide nook",
      brief: "Help someone choose a desk that will actually fit their space.",
      title: "The Standing Desks We Like Right Now",
      intro: "A standing desk can make an office more flexible. We looked at several popular models and collected our favorite options.",
      sections: ["Our favorite desks", "Materials and finishes", "Shopping links"],
      audit: ["Several recommended desks are wider than 40 inches.", "Product widths omit the space needed for cables and movement.", "Published measurements can be checked against assembled units."],
      competitors: [
        ["Room by Room", "Standing Desks That Fit Under 40 Inches", "Filters choices by actual width and clearance."],
        ["Desk Trail", "Standing Desks for Tight Spaces", "Gives sizing quick picks and cable-clearance notes."],
        ["Measure Once", "Six Compact Desks Measured", "Lists dimensions from assembled product tests."]
      ],
      base: 32,
      thresholds: [76, 64, 54, 48, 44, 40, 38, 35],
      edits: [
        edit("filter", "Content", "Remove desks that are too wide", 13, "Cut models that exceed the opening and explain how to measure it.", "The shortlist now contains desks relevant to the room width."),
        edit("measure", "Evidence", "Measure desks after assembly", 11, "Record tabletop width, base clearance, and room needed for cables.", "The guide now has original measurements for its width claims."),
        edit("fit", "Content", "Add a desk-and-clearance table", 10, "Show clear widths, cable room, and who each desk fits in one view.", "Readers can compare the desks without doing the math themselves."),
        edit("answer", "Content", "Lead with the safest fit", 8, "Start with the strongest choice for a narrow nook and give its total clearance.", "The page now opens with a useful recommendation."),
        edit("title", "SEO", "Specify the opening width", 6, "Standing Desks That Fit a 40-Inch Nook", "The title makes the guide’s sizing constraint clear."),
        edit("links", "SEO", "Link from small-office planning", 4, "Add a descriptive link from the related office layout guide.", "The layout guide now sends readers to suitable desks."),
        edit("snippet", "SEO", "Mention more finishes", 1, "Explore our standing desk picks in oak, walnut, white, and black finishes.", "The preview says more about finishes."),
        edit("speed", "Technical", "Defer below-page images", 2, "Load images in the shopping links when they approach the screen.", "Readers download fewer images during the first view.")
      ],
      pairs: [["filter", "measure", 5], ["filter", "fit", 4], ["fit", "answer", 3]],
      answer: ["fit", "answer"],
      citation: ["measure", "fit"],
      leads: ["filter", "fit", "measure", "answer"]
    },
    {
      id: "garden",
      site: "Balcony Plot",
      domain: "balconyplot.example",
      path: "plants / basil",
      query: "why are my basil leaves turning yellow in a pot",
      brief: "Help a container gardener identify the cause before changing care.",
      title: "All About Growing Basil",
      intro: "Basil deserves a place in every summer garden. It grows quickly in warm weather and is delicious in a variety of dishes.",
      sections: ["Sowing basil", "Popular varieties", "Harvesting your plants"],
      audit: ["The page describes healthy basil and has no yellow-leaf diagnosis.", "The guide mixes garden beds with containers.", "A grower documented symptoms during several container trials."],
      competitors: [
        ["Potting Bench", "Yellow Basil Leaves? Check These Four Signs", "Uses leaf patterns and soil moisture to guide diagnosis."],
        ["Windowbox Journal", "Why Potted Basil Turns Yellow", "A short answer and container-specific watering checks."],
        ["Urban Leaf Notes", "Basil Leaf Problems by Photo", "Original images compare similar symptoms side by side."]
      ],
      base: 31,
      thresholds: [75, 64, 55, 49, 44, 40, 37, 35, 33, 29],
      edits: [
        edit("symptoms", "Content", "Add a symptom checklist", 13, "Distinguish wet soil, pale new growth, and scorched leaf edges.", "The page gives readers observations they can check on their own plants."),
        edit("pot", "Content", "Focus on container conditions", 10, "Cover drainage holes, pot size, and how to check soil moisture in a container.", "The advice now fits plants grown in pots."),
        edit("photos", "Evidence", "Show original trial photos", 10, "Add dated photos from container trials with watering conditions noted.", "Original observations help readers compare similar-looking symptoms."),
        edit("answer", "Content", "Write a first-check answer", 8, "Start with an immediate soil and drainage check, then explain when to look elsewhere.", "The page now gives readers a useful first action."),
        edit("title", "SEO", "Name yellow leaves in the title", 6, "Why Potted Basil Leaves Turn Yellow", "The title now reflects the exact problem covered."),
        edit("links", "SEO", "Link to diagnosis from the basil hub", 4, "Add a descriptive link from the main basil growing guide.", "Readers can find the diagnosis from the topic hub."),
        edit("embed", "Content", "Lead with a pesto video", -4, "Put a large pesto tutorial at the top of the page to make use of a bushy, healthy plant.", "The unrelated recipe makes the leaf diagnosis harder to find."),
        edit("speed", "Technical", "Resize the garden photos", 2, "Serve mobile-sized versions of the large garden images.", "Photos require less data on a phone.")
      ],
      pairs: [["symptoms", "pot", 5], ["symptoms", "photos", 5]],
      answer: ["symptoms", "answer"],
      citation: ["symptoms", "photos"],
      leads: ["symptoms", "pot", "photos", "answer"]
    },
    {
      id: "library",
      site: "North Pier Library",
      domain: "northpierlibrary.example",
      path: "membership / visitor access",
      query: "can non residents get a north pier library card",
      brief: "Help visitors check eligibility and learn what to bring.",
      title: "Visit North Pier Library",
      intro: "Everyone is welcome to visit North Pier Library. Explore our collections, join an event, or ask about membership at the desk.",
      sections: ["Planning a visit", "Library services", "Ask at the desk"],
      audit: ["The page invites visitors without explaining borrowing eligibility.", "The fee and required documents appear in a separate policy PDF.", "Two pages use the generic title ‘Visit North Pier Library’."],
      competitors: [
        ["North Pier City Guide", "Library Cards for North Pier Visitors", "Lists eligibility, the fee, and where to apply."],
        ["Community Desk", "How to Get a Nonresident Library Card", "Short answer with a checklist of documents."],
        ["Pier County Services", "Borrowing at North Pier Library", "Links directly to the library’s current policy."]
      ],
      base: 33,
      thresholds: [76, 66, 57, 51, 47, 43, 40, 36, 32],
      edits: [
        edit("answer", "Content", "Give a direct eligibility answer", 12, "State who can apply for a paid nonresident card and whether there are exemptions.", "Visitors can now tell whether they qualify."),
        edit("checklist", "Content", "Add a fee and document checklist", 12, "List the current fee, acceptable ID, proof of address, and where to apply.", "The page now tells a visitor how to complete the application."),
        edit("policy", "Evidence", "Cite the current membership policy", 9, "Link the official policy and show the date the fee and conditions were checked.", "The eligibility and fee claims are traceable to an official policy."),
        edit("exceptions", "Content", "Explain student and worker exemptions", 8, "Describe which applicants can qualify for a fee waiver and what proof to bring.", "Readers can distinguish standard rules from exceptions."),
        edit("title", "SEO", "Give eligibility its own title", 6, "North Pier Library Cards for Nonresidents", "The membership result has a distinct, descriptive title."),
        edit("links", "SEO", "Link from the membership hub", 4, "Add an explicit nonresident card link from the membership homepage.", "The relevant membership page is easier to discover."),
        edit("photos", "Content", "Lead with a reading room gallery", -5, "Put a large photo gallery before the membership information.", "The photo gallery pushes the membership details farther down the page."),
        edit("speed", "Technical", "Optimize the visitor banner", 2, "Use a smaller banner file on mobile.", "The page uses less data on smaller screens.")
      ],
      pairs: [["answer", "checklist", 5], ["checklist", "policy", 4]],
      answer: ["answer", "checklist"],
      citation: ["checklist", "policy"],
      leads: ["answer", "checklist", "policy", "exceptions"]
    }
  ];

  const practice = {
    id: "practice-coffee",
    site: "The First Cup",
    domain: "thefirstcup.example",
    path: "brewing / french press",
    query: "how much coffee for a 1 liter french press",
    brief: "Give a home brewer a usable starting ratio and a quick way to adjust it.",
    title: "Some Tips for French Press Coffee",
    intro: "French press is one of our favorite ways to brew. A few tweaks can help you make a cup that tastes better.",
    sections: ["Choosing beans", "Grinding coffee", "Cleaning a press"],
    audit: ["The guide never gives a quantity for a one-liter press.", "The page lists scoop sizes without a weight in grams.", "The team tested its recipes with several different ratios."],
    competitors: [
      ["Coffee Counter", "French Press Ratios by Size", "A ratio table in grams and liters."],
      ["Kitchen Scale", "How Much Coffee for a 1 L French Press?", "A quick starting answer with adjustment tips."],
      ["Brew Sheet", "A Simple French Press Guide", "Measured trials document how stronger ratios taste."]
    ],
    base: 35,
    thresholds: [72, 61, 54, 49, 46, 43, 39, 37],
    edits: [
      edit("answer", "Content", "Give a one-liter starting amount", 13, "Lead with a starting recipe and give both coffee and water in grams.", "A brewer can see the starting amount immediately."),
      edit("table", "Content", "Add a ratio table", 11, "Compare mild, standard, and strong starting ratios for one liter.", "The table gives readers a way to adjust strength."),
      edit("test", "Evidence", "Show a side-by-side brew test", 9, "Record measured recipes and describe what changed in each cup.", "Original brew results back up the ratio recommendations."),
      edit("guide", "Content", "Explain how to adjust the recipe", 8, "Help readers adjust coffee amounts for their own tastes and press capacity.", "The starting recipe now includes a practical way to adapt it."),
      edit("title", "SEO", "Name the press size in the title", 6, "How Much Coffee for a 1-Liter French Press?", "The title now matches the sizing question."),
      edit("link", "SEO", "Link from the brewing hub", 4, "Add a descriptive link from the site’s coffee brewing index.", "Readers can find the guide from the brewing hub."),
      edit("speed", "Technical", "Compress the coffee photo", 2, "Reduce the size of the header image on phones.", "The image loads faster."),
      edit("snippet", "SEO", "Polish the search description", 0, "Get tips from The First Cup on choosing, grinding, and brewing coffee for a French press.", "The search preview is clearer.")
    ],
    pairs: [["answer", "table", 5], ["table", "test", 4]],
    answer: ["answer", "table"],
    citation: ["table", "test"],
    leads: ["answer", "table", "test", "guide"]
  };

  globalThis.RankOnePuzzles = { puzzles, practice };
})();
