const keywordCategoryMap = {
  mental: 'Mental Health',
  therapy: 'Mental Health',
  anxiety: 'Mental Health',
  depression: 'Mental Health',
  career: 'Career',
  job: 'Career',
  resume: 'Career',
  interview: 'Career',
  study: 'Education',
  assignment: 'Education',
  exam: 'Education',
  health: 'Health',
  fitness: 'Health',
  nutrition: 'Health',
  coding: 'Tech',
  programming: 'Tech',
  bug: 'Tech',
  design: 'Product',
  marketing: 'Business',
  finance: 'Business',
  legal: 'Legal',
};

const tagKeywords = {
  urgent: ['urgent', 'immediate', 'soon', 'asap'],
  mentalHealth: ['therapy', 'anxiety', 'depression', 'stress'],
  career: ['career', 'job', 'promotion', 'interview', 'resume'],
  education: ['study', 'exam', 'assignment', 'course'],
  technology: ['code', 'bug', 'backend', 'frontend', 'javascript', 'node'],
  health: ['health', 'fitness', 'wellness', 'diet'],
};

const urgencyKeywords = {
  Critical: ['critical', 'emergency', 'urgent', 'immediately', 'asap'],
  High: ['high priority', 'important', 'soon', 'priority'],
  Medium: ['medium', 'normal', 'whenever', 'standard'],
  Low: ['low', 'later', 'whenever', 'not urgent'],
};

const textToWords = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
};

const autoCategorize = (title, description) => {
  const text = `${title} ${description}`;
  const words = textToWords(text);

  const categoryCount = Object.entries(keywordCategoryMap).reduce((acc, [keyword, category]) => {
    if (words.includes(keyword)) {
      acc[category] = (acc[category] || 0) + 1;
    }
    return acc;
  }, {});

  const sorted = Object.entries(categoryCount).sort((a, b) => b[1] - a[1]);
  return sorted.length > 0 ? sorted[0][0] : 'General Support';
};

const suggestTags = (title, description) => {
  const text = `${title} ${description}`;
  const words = new Set(textToWords(text));
  const tags = new Set();

  Object.values(tagKeywords).forEach((keywords) => {
    keywords.forEach((keyword) => {
      if (words.has(keyword)) {
        tags.add(keyword);
      }
    });
  });

  if (tags.size === 0) {
    return ['support', 'community', 'help'];
  }

  return Array.from(tags).slice(0, 6);
};

const detectUrgency = (title, description) => {
  const text = `${title} ${description}`;
  const words = textToWords(text);

  for (const [level, keywords] of Object.entries(urgencyKeywords)) {
    if (keywords.some((keyword) => words.includes(keyword))) {
      return level;
    }
  }

  return 'Medium';
};

const summaryRequest = (title, description) => {
  const words = description.split(/\s+/).slice(0, 30);
  const shortDescription = words.join(' ');
  return `Request Summary: ${title}. ${shortDescription}${words.length >= 30 ? '...' : ''}`;
};

const enhanceRequestAI = ({ title, description, category, urgency }) => {
  const autoCategory = autoCategorize(title, description);
  const suggestedTags = suggestTags(title, description);
  const urgencyValue = detectUrgency(title, description);
  const summary = summaryRequest(title, description);

  return {
    autoCategory,
    suggestedTags,
    urgencyScore: urgencyValue === 'Critical' ? 100 : urgencyValue === 'High' ? 80 : urgencyValue === 'Medium' ? 50 : 20,
    summary,
    category: category || autoCategory,
    urgency: urgency || urgencyValue,
  };
};

module.exports = {
  autoCategorize,
  suggestTags,
  detectUrgency,
  summaryRequest,
  enhanceRequestAI,
};
