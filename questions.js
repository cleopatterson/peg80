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
        prompt: "What is Peggie like in the moments only you get to see?",
        maxWords: 200,
      },
      {
        id: "q3",
        prompt: "What is something Peggie has taught you over your 53 years together?",
        maxWords: 200,
      },
      {
        id: "q4",
        prompt: "Is there a moment with Peggie you can still picture clearly? Describe it for us, like a photograph.",
        maxWords: 200,
      },
      {
        id: "q5",
        prompt: "If you had to sum Peggie up in three words, what would they be?",
        maxWords: 20,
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
        prompt: "What is one memory from the Toronto house, from before everything else? A specific moment you still remember.",
        maxWords: 250,
      },
      {
        id: "q2",
        prompt: "What was Peggie like growing up, as the middle one of the three of you?",
        maxWords: 200,
      },
      {
        id: "q3",
        prompt: "Could you tell us about your Mum and Dad, Alicia and Russell? What were they like? Any stories or memories — we'd love to weave your words about them into the book.",
        maxWords: 350,
      },
      {
        id: "q4",
        prompt: "What about Peggie's life now do you think would surprise the 18-year-old version of her?",
        maxWords: 200,
      },
      {
        id: "q5",
        prompt: "If you had to sum Peggie up in three words, what would they be?",
        maxWords: 20,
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
        prompt: "What kind of Mum was she when you were five? When you were fifteen? When you were twenty-five?",
        maxWords: 250,
      },
      {
        id: "q2",
        prompt: "What is a piece of Mum's advice you've carried into your own life?",
        maxWords: 200,
      },
      {
        id: "q3",
        prompt: "Is there a phrase or saying of Mum's that has stuck in your head? What is it?",
        maxWords: 100,
      },
      {
        id: "q4",
        prompt: "Is there a moment with Mum you can still picture clearly? Describe it for us, like a photograph.",
        maxWords: 250,
      },
      {
        id: "q5",
        prompt: "If you had to sum Mum up in three words, what would they be?",
        maxWords: 20,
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
        prompt: "What is something Grandma has said to you that you will always remember?",
        maxWords: 100,
      },
      {
        id: "q3",
        prompt: "Finish this sentence: “Grandma is the kind of person who…”",
        maxWords: 60,
      },
    ],
  },
};
