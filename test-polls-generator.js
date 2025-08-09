// Test Polls Generator - Run this in browser console
// This script will help you create multiple test polls for testing

const testPolls = [
  {
    title: "Employee Satisfaction Survey",
    summary:
      "Help us understand how satisfied you are with your work environment and company culture.",
    startsAt: "2024-01-15",
    endsAt: "2024-12-31",
    questions: [
      {
        content: "How satisfied are you with your current role?",
        answers: [
          "Very Satisfied",
          "Satisfied",
          "Neutral",
          "Dissatisfied",
          "Very Dissatisfied",
        ],
      },
      {
        content: "How would you rate the work-life balance?",
        answers: ["Excellent", "Good", "Fair", "Poor", "Very Poor"],
      },
      {
        content: "What is your preferred communication method?",
        answers: [
          "Email",
          "Slack",
          "Video Calls",
          "In-person Meetings",
          "Phone Calls",
        ],
      },
    ],
  },
  {
    title: "Team Building Preferences",
    summary:
      "Let us know your preferences for team building activities and events.",
    startsAt: "2024-01-10",
    endsAt: "2024-06-30",
    questions: [
      {
        content: "What type of team building activity do you prefer?",
        answers: [
          "Outdoor Activities",
          "Indoor Games",
          "Workshops",
          "Social Events",
          "Sports",
        ],
      },
      {
        content: "How often would you like team building events?",
        answers: ["Weekly", "Monthly", "Quarterly", "Bi-annually", "Annually"],
      },
      {
        content: "What is your budget preference for team events?",
        answers: [
          "$0-50 per person",
          "$50-100 per person",
          "$100-200 per person",
          "$200+ per person",
        ],
      },
    ],
  },
  {
    title: "Technology Stack Preferences",
    summary: "Help us choose the best technology stack for our next project.",
    startsAt: "2024-01-01",
    endsAt: "2024-03-31",
    questions: [
      {
        content: "Which frontend framework do you prefer?",
        answers: ["React", "Angular", "Vue.js", "Svelte", "Vanilla JavaScript"],
      },
      {
        content: "Which backend technology do you recommend?",
        answers: [
          "Node.js",
          "Python/Django",
          "C#/.NET",
          "Java/Spring",
          "PHP/Laravel",
        ],
      },
      {
        content: "What database would you choose?",
        answers: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server", "SQLite"],
      },
      {
        content: "Which cloud platform do you prefer?",
        answers: ["AWS", "Azure", "Google Cloud", "DigitalOcean", "Heroku"],
      },
    ],
  },
  {
    title: "Office Environment Survey",
    summary: "Help us improve the office environment and facilities.",
    startsAt: "2024-01-05",
    endsAt: "2024-02-29",
    questions: [
      {
        content: "How would you rate the office temperature?",
        answers: ["Too Cold", "Cold", "Perfect", "Warm", "Too Hot"],
      },
      {
        content: "What type of workspace do you prefer?",
        answers: [
          "Private Office",
          "Open Plan",
          "Cubicles",
          "Hot Desking",
          "Remote",
        ],
      },
      {
        content: "Which office amenity is most important to you?",
        answers: [
          "Kitchen/Cafeteria",
          "Meeting Rooms",
          "Quiet Spaces",
          "Recreation Area",
          "Parking",
        ],
      },
    ],
  },
  {
    title: "Project Management Preferences",
    summary:
      "Share your preferences for project management methodologies and tools.",
    startsAt: "2024-01-20",
    endsAt: "2024-04-30",
    questions: [
      {
        content: "Which project management methodology do you prefer?",
        answers: ["Agile/Scrum", "Kanban", "Waterfall", "Lean", "Hybrid"],
      },
      {
        content: "What project management tool do you find most effective?",
        answers: ["Jira", "Trello", "Asana", "Monday.com", "Microsoft Project"],
      },
      {
        content: "How often should team meetings be held?",
        answers: ["Daily", "Twice a week", "Weekly", "Bi-weekly", "Monthly"],
      },
      {
        content: "What is your preferred meeting duration?",
        answers: [
          "15 minutes",
          "30 minutes",
          "45 minutes",
          "1 hour",
          "1.5 hours",
        ],
      },
    ],
  },
  {
    title: "Learning and Development",
    summary:
      "Help us understand your learning preferences and development goals.",
    startsAt: "2024-02-01",
    endsAt: "2024-05-31",
    questions: [
      {
        content: "What type of learning do you prefer?",
        answers: [
          "Online Courses",
          "In-person Training",
          "Mentoring",
          "Conferences",
          "Self-study",
        ],
      },
      {
        content: "Which skill would you like to develop most?",
        answers: [
          "Technical Skills",
          "Leadership",
          "Communication",
          "Project Management",
          "Design",
        ],
      },
      {
        content: "How much time can you dedicate to learning weekly?",
        answers: [
          "1-2 hours",
          "3-5 hours",
          "5-10 hours",
          "10+ hours",
          "As needed",
        ],
      },
    ],
  },
  {
    title: "Remote Work Preferences",
    summary:
      "Share your experience and preferences for remote work arrangements.",
    startsAt: "2024-01-01",
    endsAt: "2024-12-31",
    questions: [
      {
        content: "What is your preferred work arrangement?",
        answers: [
          "Fully Remote",
          "Hybrid (2-3 days office)",
          "Hybrid (1 day office)",
          "Fully Office",
          "Flexible",
        ],
      },
      {
        content: "What is your biggest challenge with remote work?",
        answers: [
          "Communication",
          "Distractions",
          "Work-life balance",
          "Technical issues",
          "Isolation",
        ],
      },
      {
        content: "Which remote work tool is most essential?",
        answers: [
          "Video Conferencing",
          "Project Management",
          "Chat/Messaging",
          "File Sharing",
          "Time Tracking",
        ],
      },
    ],
  },
  {
    title: "Company Culture Assessment",
    summary: "Help us understand and improve our company culture.",
    startsAt: "2024-01-15",
    endsAt: "2024-03-31",
    questions: [
      {
        content: "How would you describe our company culture?",
        answers: [
          "Very Collaborative",
          "Competitive",
          "Relaxed",
          "Fast-paced",
          "Traditional",
        ],
      },
      {
        content: "What value is most important to you in a company?",
        answers: [
          "Innovation",
          "Stability",
          "Growth",
          "Work-life balance",
          "Social impact",
        ],
      },
      {
        content: "How well do you feel your voice is heard?",
        answers: ["Very Well", "Well", "Sometimes", "Rarely", "Not at all"],
      },
    ],
  },
];

// Function to create a poll programmatically
async function createTestPoll(pollData) {
  try {
    // Create the poll
    const pollResponse = await fetch("https://localhost:7170/api/Polls", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: pollData.title,
        summary: pollData.summary,
        startsAt: pollData.startsAt,
        endsAt: pollData.endsAt,
      }),
    });

    const pollResult = await pollResponse.json();

    if (!pollResult.isSuccess) {
      console.error(
        `Failed to create poll "${pollData.title}":`,
        pollResult.error
      );
      return;
    }

    const pollId = pollResult.value.id;
    console.log(`✅ Created poll "${pollData.title}" with ID: ${pollId}`);

    // Add questions
    for (const question of pollData.questions) {
      const questionResponse = await fetch(
        `https://localhost:7170/api/polls/${pollId}/Questions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            content: question.content,
            answers: question.answers,
          }),
        }
      );

      const questionResult = await questionResponse.json();

      if (questionResult.isSuccess) {
        console.log(`  ✅ Added question: "${question.content}"`);
      } else {
        console.error(
          `  ❌ Failed to add question: "${question.content}"`,
          questionResult.error
        );
      }
    }

    console.log(`🎉 Poll "${pollData.title}" created successfully!\n`);
  } catch (error) {
    console.error(`❌ Error creating poll "${pollData.title}":`, error);
  }
}

// Function to create all test polls
async function createAllTestPolls() {
  console.log("🚀 Starting to create test polls...\n");

  for (const poll of testPolls) {
    await createTestPoll(poll);
    // Add a small delay between polls to avoid overwhelming the server
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log("✨ All test polls creation completed!");
}

// Function to create a single poll by index
async function createSingleTestPoll(index) {
  if (index >= 0 && index < testPolls.length) {
    await createTestPoll(testPolls[index]);
  } else {
    console.error(
      "Invalid poll index. Available polls: 0-" + (testPolls.length - 1)
    );
  }
}

// Export functions to global scope
window.createAllTestPolls = createAllTestPolls;
window.createSingleTestPoll = createSingleTestPoll;
window.testPolls = testPolls;

console.log(`
📋 Test Polls Generator Loaded!

Available commands:
- createAllTestPolls() - Creates all test polls
- createSingleTestPoll(index) - Creates a specific poll (0-${
  testPolls.length - 1
})
- testPolls - View all test poll data

Test Polls Available:
${testPolls.map((poll, index) => `${index}: ${poll.title}`).join("\n")}

Run createAllTestPolls() to create all polls, or createSingleTestPoll(0) to create a specific poll.
`);
