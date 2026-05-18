const Employee = require('../models/Employee');
const Activity = require('../models/Activity');
const axios = require('axios');

// Helper to log activities
const logActivity = async (action, description, req) => {
  try {
    await Activity.create({
      action,
      description,
      user: req.user._id,
      userName: req.user.name
    });
  } catch (error) {
    console.error('Error logging activity:', error);
  }
};

// Helper to call OpenRouter API
const callOpenRouter = async (prompt) => {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error('OPENROUTER_API_KEY is not set. Please add it to your .env file.');
  }

  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'openai/gpt-3.5-turbo', // You can change this to any supported model
      messages: [{ role: 'user', content: prompt }]
    },
    {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );
  return response.data.choices[0].message.content;
};

// @desc    Generate recommendation for an employee
// @route   POST /api/ai/recommend
// @access  Private
const recommendEmployeeAction = async (req, res) => {
  try {
    const { employeeId } = req.body;
    const employee = await Employee.findById(employeeId);
    
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const prompt = `
      You are an expert HR AI assistant. Analyze the following employee profile and provide a short, actionable recommendation (e.g., promotion, training, performance improvement). 
      Employee Details:
      Name: ${employee.name}
      Department: ${employee.department}
      Skills: ${employee.skills.join(', ')}
      Performance Score: ${employee.performanceScore}/100
      Years of Experience: ${employee.experience}
      
      Provide a brief analysis and 2-3 specific recommendations.
    `;

    const recommendation = await callOpenRouter(prompt);
    
    await logActivity('AI Recommendation', `Generated AI recommendation for ${employee.name}`, req);
    
    res.json({ recommendation });
  } catch (error) {
    res.status(500).json({ message: 'Error generating recommendation', error: error.message });
  }
};

// @desc    Rank employees in a department
// @route   POST /api/ai/rank
// @access  Private
const rankEmployees = async (req, res) => {
  try {
    const { department } = req.body;
    const query = department ? { department } : {};
    const employees = await Employee.find(query);

    if (employees.length === 0) {
      return res.status(404).json({ message: 'No employees found to rank.' });
    }

    const employeeData = employees.map(e => ({
      name: e.name,
      score: e.performanceScore,
      experience: e.experience,
      skills: e.skills
    }));

    const prompt = `
      You are an expert HR AI assistant. Rank the following employees from best overall candidate to least, based on their performance score, experience, and skills. Provide a short reason for the top 3.
      Employees:
      ${JSON.stringify(employeeData, null, 2)}
    `;

    const rankingResult = await callOpenRouter(prompt);
    
    await logActivity('AI Ranking', `Generated AI ranking for department: ${department || 'All'}`, req);
    
    res.json({ rankingResult });
  } catch (error) {
    res.status(500).json({ message: 'Error generating rankings', error: error.message });
  }
};

module.exports = {
  recommendEmployeeAction,
  rankEmployees
};
