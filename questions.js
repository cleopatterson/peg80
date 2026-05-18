// =============================================================================
// QUESTION CONFIG — edit this file to swap in your final questions.
// Re-deploy (or restart locally) after editing.
// =============================================================================

module.exports = {
  jim: {
    label: "From the husband",
    greeting: "", // Tony writes the greeting in the message
    names: ["Jim"],
    questions: [
      {
        id: "q1",
        prompt: "When did you first meet Peggie, and when did you know she was the one?",
        hint: "Paint the picture — the year, the place, what she was like.",
        maxWords: 200,
      },
      {
        id: "q2",
        prompt: "What is it about Peggie that you love — and what has she done for you across these 53 years of marriage?",
        maxWords: 300,
      },
      {
        id: "q3",
        prompt: "Finish this sentence: “Peggie is the kind of wife who…”",
        maxWords: 60,
      },
    ],
  },

  sisters: {
    label: "From the sisters",
    greeting: "",
    names: ["Suanne", "Cathie"],
    questions: [
      {
        id: "q1",
        prompt: "What is one memory of Peggie growing up — a specific moment from the Toronto house you still picture clearly?",
        maxWords: 250,
      },
      {
        id: "q2",
        prompt: "Could you tell us about your Mum and Dad, Alicia and Russell? What were they like? Any stories, phrases or memories — we'd love to weave your words about them into the book.",
        maxWords: 350,
      },
      {
        id: "q3",
        prompt: "Finish this sentence: “Peggie is the kind of sister who…”",
        maxWords: 60,
      },
    ],
  },

  kids: {
    label: "From the kids",
    greeting: "",
    names: ["Katie", "Nick", "Tony", "Libby"],
    questions: [
      {
        id: "q1",
        prompt: "Is there a moment with Mum you can still picture clearly? Describe it for us, like a photograph.",
        maxWords: 250,
      },
      {
        id: "q2",
        prompt: "What is something Mum did for you — a moment, a gesture, an act of love — that you carry with you?",
        maxWords: 200,
      },
      {
        id: "q3",
        prompt: "Finish this sentence: “Mum is the kind of mum who…”",
        maxWords: 60,
      },
    ],
  },

  grandkids: {
    label: "From the grandchildren",
    greeting: "",
    names: ["Alec", "Ryan", "Clara", "Eric", "Harriet", "Archie", "Georgia"],
    questions: [
      {
        id: "q1",
        prompt: "What is a memory of Grandma you can still picture clearly? A day, a moment, something you did together.",
        maxWords: 200,
      },
      {
        id: "q2",
        prompt: "What is something Grandma has done for you that you'll always remember?",
        maxWords: 100,
      },
      {
        id: "q3",
        prompt: "Finish this sentence: “Grandma is the kind of grandma who…”",
        maxWords: 60,
      },
    ],
  },
};
