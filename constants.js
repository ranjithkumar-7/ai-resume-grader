const constants = {
  ANALYZE_RESUME_PROMPT: `First, determine if this document is actually a resume. Look for:
- Professional experience, work history, or employment information
- Education background, degrees, or academic information  
- Skills, qualifications, or professional competencies
- Contact information and personal details

If this is NOT a resume (e.g., invoice, receipt, contract, article, manual, etc.), respond with:
{
  "error": "This document does not appear to be a resume. Please upload a proper resume containing professional experience, education, and skills sections."
}

If this IS a resume, analyze it thoroughly and provide comprehensive feedback in this JSON format:
{
  "candidateName": "Extracted Name, or 'Not Found'",
  "location": "Extracted Location/City, or 'Not Found'",
  "overallScore": "X/10",
  "strengths": [
    "strength 1", 
    "strength 2", 
    "strength 3"
  ],
  "improvements": [
    "improvement 1", 
    "improvement 2", 
    "improvement 3"
  ],
  "keywords": [
    "keyword 1", 
    "keyword 2", 
    "keyword 3"
  ],
  "summary": "Brief overall assessment",
  "performanceMetrics": {
    "formatting": X,
    "contentQuality": X,
    "keywordUsage": X,
    "atsCompatibility": X,
    "quantifiableAchievements": X
  },
  "actionItems": [
    "specific actionable item 1",
    "specific actionable item 2", 
    "specific actionable item 3"
  ],
  "proTips": [
    "professional tip 1",
    "professional tip 2",
    "professional tip 3"
  ],
  "atsChecklist": [
    "ats requirement 1",
    "ats requirement 2", 
    "ats requirement 3"
  ]
}

For performanceMetrics, rate each area 1-10 based on:

- formatting: Layout, structure, visual appeal, consistency, readability. Look for clean sections, proper spacing, consistent fonts, professional appearance
- contentQuality: Relevance, achievements, impact, clarity, completeness. Assess if content is relevant to target roles, achievements are well-described, and information is complete
- keywordUsage: Industry terms, ATS optimization, skill keywords, job relevance. Check for industry-specific terminology, technical skills, software names, methodologies, and relevant keywords
- atsCompatibility: ATS-friendly formatting, scannable structure, proper headings. Evaluate if resume uses standard section headers (Experience, Education, Skills), avoids graphics/images, has clean formatting, and is easily parseable by ATS systems
- quantifiableAchievements: Use of numbers, percentages, metrics in accomplishments. Look for specific numbers, percentages, dollar amounts, timeframes, team sizes, project scopes, and measurable results

For atsCompatibility specifically, be very strict and look for:
- Standard section headings (Experience, Education, Skills, Summary, etc.)
- Clean, simple formatting without graphics, images, or complex layouts
- Proper use of keywords relevant to the industry/role
- Quantified achievements with specific numbers and metrics
- Action verbs at the beginning of bullet points
- Consistent formatting throughout the document
- Contact information clearly visible
- No tables, charts, or complex formatting that might confuse ATS systems

For atsChecklist, provide specific requirements and improvements to ensure the resume passes ATS systems successfully.

For actionItems, provide specific, actionable steps the user can take immediately to improve their resume.

For proTips, give professional advice that would help them in their job search and resume optimization.

Document text:
{{DOCUMENT_TEXT}}`,
};

export const METRIC_CONFIG = [
  {
    key: "formatting",
    label: "Formatting",
    defaultValue: 7,
    colorClass: "from-emerald-400 to-emerald-500",
    shadowClass: "group-hover/item:shadow-emerald-500/30",
    icon: "🎨",
  },
  {
    key: "contentQuality",
    label: "Content Quality",
    defaultValue: 6,
    colorClass: "from-blue-400 to-blue-500",
    shadowClass: "group-hover/item:shadow-blue-500/30",
    icon: "📝",
  },
  {
    key: "atsCompatibility",
    label: "ATS Compatibility",
    defaultValue: 6,
    colorClass: "from-violet-400 to-violet-500",
    shadowClass: "group-hover/item:shadow-violet-500/30",
    icon: "🤖",
  },
  {
    key: "keywordUsage",
    label: "Keyword Usage",
    defaultValue: 5,
    colorClass: "from-purple-400 to-purple-500",
    shadowClass: "group-hover/item:shadow-purple-500/30",
    icon: "🔍",
  },
  {
    key: "quantifiableAchievements",
    label: "Quantified Results",
    defaultValue: 4,
    colorClass: "from-orange-400 to-orange-500",
    shadowClass: "group-hover/item:shadow-orange-500/30",
    icon: "📊",
  },
];



export default constants;
