const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

const farmers = [];
const experts = [
  { id: 'exp1', name: 'Dr. Reddy', email: 'reddy@example.com', district: 'Hyderabad', crops: ['rice', 'wheat'], verified: true, role: 'expert' },
  { id: 'exp2', name: 'Ms. Priya', email: 'priya@example.com', district: 'Amaravati', crops: ['maize', 'sugarcane'], verified: true, role: 'expert' }
];
const problems = [
  {
    id: 'problem-1',
    farmerId: 'farmer-1',
    district: 'Hyderabad',
    cropType: 'rice',
    soilType: 'loamy',
    areaSize: '2',
    description: 'Leaves are yellow and wilting in patches.',
    mediaUrl: 'photo-rice.jpg',
    mediaType: 'image',
    urgency: 'high',
    status: 'open',
    responses: [],
    createdAt: new Date().toISOString()
  }
];
const stories = [
  {
    id: 'story1',
    farmerName: 'Ramesh',
    title: 'Organic Wheat Success',
    language: 'English',
    summary: 'Switched to organic fertilizer and improved yield by 20%.',
    likes: 12,
    comments: 3
  }
];

const aiRules = [
  { pattern: /yellow/i, suggestion: 'Looks like nitrogen deficiency. Consider a nitrogen-rich fertilizer.' },
  { pattern: /brown spots/i, suggestion: 'Leaf spot disease may be present. Remove affected leaves and use a fungicide.' },
  { pattern: /stunted/i, suggestion: 'Soil may be compacted or lacking nutrients. Test your soil and add compost.' }
];

function normalize(value = '') {
  return String(value).trim().toLowerCase();
}

function matchExperts(problem) {
  return experts.filter((expert) => {
    const sameDistrict = normalize(expert.district) === normalize(problem.district);
    const cropMatch = expert.crops.includes(normalize(problem.cropType));
    return sameDistrict && cropMatch;
  });
}

function findSimilarProblems(problem) {
  return problems
    .filter((item) => item.id !== problem.id && item.farmerId !== problem.farmerId)
    .filter((item) => {
      const sameCrop = normalize(item.cropType) === normalize(problem.cropType);
      const sameDistrict = normalize(item.district) === normalize(problem.district);
      const sameSoil = normalize(item.soilType) === normalize(problem.soilType);
      const sameUrgency = item.urgency === problem.urgency;
      const descriptionOverlap = item.description && problem.description && item.description.toLowerCase().split(/\W+/).some((word) => word && problem.description.toLowerCase().includes(word));
      return sameCrop && sameDistrict && (sameSoil || sameUrgency || descriptionOverlap);
    })
    .slice(0, 5);
}

app.post('/auth/login-farmer', (req, res) => {
  const { mobile, language } = req.body;
  if (!mobile) {
    return res.status(400).json({ error: 'Mobile number is required.' });
  }
  let farmer = farmers.find((f) => f.mobile === mobile);
  if (!farmer) {
    farmer = { id: `farmer-${farmers.length + 1}`, mobile, language, role: 'farmer' };
    farmers.push(farmer);
  } else {
    farmer.language = language; // update language if changed
  }
  res.json({ farmer, otpSent: true });
});

app.post('/auth/login-expert', (req, res) => {
  const { name, email, district, crops, kycId } = req.body;
  if (!name || !email || !district) {
    return res.status(400).json({ error: 'Name, email, and district are required.' });
  }
  let expert = experts.find((e) => e.email === email);
  if (!expert) {
    expert = {
      id: `expert-${experts.length + 1}`,
      name,
      email,
      district,
      crops: (crops || []).map(normalize),
      verified: Boolean(kycId),
      kycId,
      role: 'expert'
    };
    experts.push(expert);
  } else {
    // update if needed
    expert.name = name;
    expert.district = district;
    expert.crops = (crops || []).map(normalize);
    expert.verified = Boolean(kycId);
    expert.kycId = kycId;
  }
  res.json({ expert });
});

app.get('/experts', (req, res) => {
  const { district, crop } = req.query;
  let result = experts;
  if (district) {
    result = result.filter((e) => normalize(e.district) === normalize(district));
  }
  if (crop) {
    result = result.filter((e) => e.crops.includes(normalize(crop)));
  }
  res.json(result);
});

app.get('/farmers/:id', (req, res) => {
  const farmer = farmers.find((f) => f.id === req.params.id);
  if (!farmer) {
    return res.status(404).json({ error: 'Farmer not found.' });
  }
  res.json(farmer);
});

app.get('/experts/:id', (req, res) => {
  const expert = experts.find((e) => e.id === req.params.id);
  if (!expert) {
    return res.status(404).json({ error: 'Expert not found.' });
  }
  res.json(expert);
});

app.post('/problems', upload.single('media'), (req, res) => {
  const {
    farmerId,
    district,
    cropType,
    soilType,
    areaSize,
    description,
    urgency
  } = req.body;

  if (!farmerId || !district || !cropType || !soilType || !description) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  const mediaUrl = req.file ? `/uploads/${req.file.filename}` : '';
  const mediaType = req.file ? (req.file.mimetype.startsWith('image/') ? 'image' : req.file.mimetype.startsWith('video/') ? 'video' : 'audio') : 'text';

  const problem = {
    id: `problem-${problems.length + 1}`,
    farmerId,
    district,
    cropType,
    soilType,
    areaSize,
    description,
    mediaUrl,
    mediaType,
    urgency: urgency || 'normal',
    status: 'open',
    responses: [],
    createdAt: new Date().toISOString()
  };

  problems.push(problem);
  res.json({ problem, matchedExperts: matchExperts(problem), similarProblems: findSimilarProblems(problem) });
});

app.get('/problems', (req, res) => {
  const { district, cropType, status, urgency, farmerId } = req.query;
  let result = problems;
  if (district) {
    result = result.filter((item) => normalize(item.district) === normalize(district));
  }
  if (cropType) {
    result = result.filter((item) => normalize(item.cropType) === normalize(cropType));
  }
  if (status) {
    result = result.filter((item) => item.status === status);
  }
  if (urgency) {
    result = result.filter((item) => item.urgency === urgency);
  }
  if (farmerId) {
    result = result.filter((item) => item.farmerId === farmerId);
  }
  res.json(result);
});

app.get('/problems/:id', (req, res) => {
  const problem = problems.find((item) => item.id === req.params.id);
  if (!problem) {
    return res.status(404).json({ error: 'Problem not found.' });
  }
  res.json(problem);
});

app.post('/problems/:id/respond', upload.single('media'), (req, res) => {
  const { id } = req.params;
  const { expertId, replyText } = req.body;
  const problem = problems.find((item) => item.id === id);
  if (!problem) {
    return res.status(404).json({ error: 'Problem not found.' });
  }
  const expert = experts.find((item) => item.id === expertId);
  if (!expert) {
    return res.status(404).json({ error: 'Expert not found.' });
  }
  const replyMediaUrl = req.file ? `/uploads/${req.file.filename}` : '';
  const replyType = req.file ? (req.file.mimetype.startsWith('image/') ? 'image' : req.file.mimetype.startsWith('video/') ? 'video' : 'audio') : 'text';
  const response = { expertId, replyText, replyMediaUrl, replyType, createdAt: new Date().toISOString() };
  problem.responses.push(response);
  problem.status = 'answered';
  res.json({ problem });
});

app.post('/feedback', (req, res) => {
  const { problemId, rating, comment } = req.body;
  const problem = problems.find((item) => item.id === problemId);
  if (!problem) {
    return res.status(404).json({ error: 'Problem not found.' });
  }
  problem.feedback = { rating, comment };
  res.json({ message: 'Feedback recorded.' });
});

app.get('/stories', (req, res) => {
  res.json(stories);
});

app.post('/stories', (req, res) => {
  const { farmerName, title, summary, language } = req.body;
  if (!farmerName || !title || !summary) {
    return res.status(400).json({ error: 'All story fields are required.' });
  }
  const story = {
    id: `story-${stories.length + 1}`,
    farmerName,
    title,
    summary,
    language: language || 'English',
    likes: 0,
    comments: 0
  };
  stories.unshift(story);
  res.json(story);
});

app.post('/stories/:id/like', (req, res) => {
  const story = stories.find((item) => item.id === req.params.id);
  if (!story) {
    return res.status(404).json({ error: 'Story not found.' });
  }
  story.likes += 1;
  res.json(story);
});

app.post('/stories/:id/comment', (req, res) => {
  const story = stories.find((item) => item.id === req.params.id);
  if (!story) {
    return res.status(404).json({ error: 'Story not found.' });
  }
  story.comments += 1;
  res.json(story);
});

app.post('/suggest', (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text is required.' });
  }
  const rule = aiRules.find((ruleItem) => ruleItem.pattern.test(text));
  const suggestion = rule ? rule.suggestion : 'Try describing the issue in more detail. A local soil test is also recommended.';
  res.json({ suggestion });
});

app.listen(4000, () => {
  console.log('FarmAssist server running on http://localhost:4000');
});
