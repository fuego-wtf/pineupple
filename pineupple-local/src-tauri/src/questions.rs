use rand::seq::SliceRandom;
use rand::thread_rng;

use crate::models::QuestionPayload;

#[derive(Clone)]
struct Question {
    text: &'static str,
    category: &'static str,
    difficulty: &'static str,
    follow_ups: &'static [&'static str],
}

const QUESTIONS: &[Question] = &[
    Question {
        text: "What truth about yourself are you currently avoiding?",
        category: "self_awareness",
        difficulty: "hard",
        follow_ups: &[
            "Why do you think you are avoiding it?",
            "What changes if you face it this week?",
        ],
    },
    Question {
        text: "What pattern keeps repeating even when you know better?",
        category: "self_awareness",
        difficulty: "medium",
        follow_ups: &[
            "What usually triggers it?",
            "What need is that pattern trying to protect?",
        ],
    },
    Question {
        text: "Who do you need to be more honest with right now?",
        category: "relationships",
        difficulty: "medium",
        follow_ups: &[
            "What are you afraid will happen if you speak clearly?",
            "What is the kind version of that truth?",
        ],
    },
    Question {
        text: "What are you carrying that is no longer yours to carry?",
        category: "relationships",
        difficulty: "hard",
        follow_ups: &[
            "Who taught you to carry it?",
            "What boundary would release some weight?",
        ],
    },
    Question {
        text: "What failure taught you the most this year?",
        category: "growth",
        difficulty: "easy",
        follow_ups: &[
            "What changed in your behavior after it?",
            "What lesson do you still resist?",
        ],
    },
    Question {
        text: "Where are you pretending to be okay?",
        category: "growth",
        difficulty: "medium",
        follow_ups: &[
            "What would being honest look like in one sentence?",
            "What support would make honesty easier?",
        ],
    },
    Question {
        text: "When did you last compromise your values?",
        category: "values",
        difficulty: "hard",
        follow_ups: &[
            "What pressure made compromise feel necessary?",
            "What would repair look like now?",
        ],
    },
    Question {
        text: "What are you optimizing for that does not matter anymore?",
        category: "values",
        difficulty: "medium",
        follow_ups: &[
            "Who benefits from that optimization?",
            "What would matter more instead?",
        ],
    },
    Question {
        text: "If this month mattered, what would you stop postponing?",
        category: "purpose",
        difficulty: "medium",
        follow_ups: &[
            "What is the first non-theoretical step?",
            "What friction can you remove today?",
        ],
    },
    Question {
        text: "What would your future self thank you for doing this week?",
        category: "purpose",
        difficulty: "easy",
        follow_ups: &[
            "What is the smallest version of that action?",
            "What deadline makes it real?",
        ],
    },
];

pub fn next_question(category: Option<&str>, difficulty: Option<&str>) -> QuestionPayload {
    let mut candidates = QUESTIONS.to_vec();

    if let Some(category_filter) = category {
        let filtered: Vec<Question> = candidates
            .iter()
            .cloned()
            .filter(|q| q.category == category_filter)
            .collect();
        if !filtered.is_empty() {
            candidates = filtered;
        } else {
            candidates = QUESTIONS.to_vec();
        }
    }

    if let Some(difficulty_filter) = difficulty {
        let filtered: Vec<Question> = candidates
            .iter()
            .cloned()
            .filter(|q| q.difficulty == difficulty_filter)
            .collect();
        if !filtered.is_empty() {
            candidates = filtered;
        }
    }

    let mut rng = thread_rng();
    let chosen = candidates
        .choose(&mut rng)
        .unwrap_or(&QUESTIONS[0]);

    QuestionPayload {
        text: chosen.text.to_string(),
        category: chosen.category.to_string(),
        difficulty: chosen.difficulty.to_string(),
        follow_ups: chosen.follow_ups.iter().map(|s| s.to_string()).collect(),
    }
}
