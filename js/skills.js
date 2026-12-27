export function initSkills() {
  const skillItems = document.querySelectorAll('.skill-item');
  const sandbox = document.getElementById('skillSandbox');
  const sandboxTitle = document.getElementById('sandboxTitle');
  const sandboxContent = document.getElementById('sandboxContent');

  if (!skillItems.length || !sandbox) return;

  const skillSnippets = {
    'React': {
      lang: 'jsx',
      code: `function AgentDashboard() {
  const [status, setStatus] = useState('idle');
  
  useEffect(() => {
    // Connect to multi-agent websocket
    const ws = new WebSocket(process.env.WS_URL);
    ws.onmessage = (e) => setStatus(e.data);
    return () => ws.close();
  }, []);

  return <StatusIndicator current={status} />;
}`
    },
    'Next.js': {
      lang: 'tsx',
      code: `export async function GET(req: Request) {
  // Edge runtime route handler
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q');
  
  const res = await ai.generateText({
    model: gemini('gemini-1.5-pro'),
    prompt: query
  });
  
  return NextResponse.json(res);
}`
    },
    'Python': {
      lang: 'python',
      code: `def run_autonomous_agent(task: str):
    agent = ToolCallingAgent(
        tools=[fetch_data, run_sql, analyze_sentiment],
        llm=ChatGemini(model="gemini-pro")
    )
    
    executor = AgentExecutor(agent=agent)
    result = executor.invoke({"input": task})
    
    return result["output"]`
    },
    'TypeScript': {
      lang: 'typescript',
      code: `interface IAgent {
  id: string;
  capabilities: string[];
  executeTask(task: Task): Promise<Result>;
}

class Orchestrator {
  private agents: Map<string, IAgent> = new Map();
  
  async dispatch(task: Task) {
    const bestAgent = this.routeTask(task);
    return await bestAgent.executeTask(task);
  }
}`
    },
    'Node.js': {
      lang: 'javascript',
      code: `const express = require('express');
const { createClient } = require('redis');

const app = express();
const redis = createClient();

app.post('/api/predict', async (req, res) => {
  const cached = await redis.get(req.body.id);
  if (cached) return res.json(JSON.parse(cached));
  
  const prediction = await mlService.predict(req.body);
  await redis.set(req.body.id, JSON.stringify(prediction), 'EX', 3600);
  
  res.json(prediction);
});`
    },
    'PyTorch': {
      lang: 'python',
      code: `class TransformerPredictor(nn.Module):
    def __init__(self, input_dim, hidden_dim):
        super().__init__()
        self.encoder = nn.TransformerEncoderLayer(
            d_model=input_dim, 
            nhead=8
        )
        self.fc = nn.Linear(input_dim, hidden_dim)
        
    def forward(self, x):
        features = self.encoder(x)
        return torch.relu(self.fc(features))`
    },
    'Gemini API': {
      lang: 'javascript',
      code: `import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.API_KEY);
const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-pro-latest" 
});

const result = await model.generateContent([
  "Analyze this system architecture diagram:",
  {
    inlineData: {
      data: Buffer.from(image).toString("base64"),
      mimeType: "image/jpeg"
    }
  }
]);`
    },
    'SQL': {
      lang: 'sql',
      code: `WITH active_users AS (
  SELECT user_id, COUNT(*) as query_count
  FROM api_logs
  WHERE created_at > NOW() - INTERVAL '30 days'
  GROUP BY user_id
  HAVING COUNT(*) > 100
)
SELECT u.name, u.email, a.query_count
FROM users u
JOIN active_users a ON u.id = a.user_id
ORDER BY a.query_count DESC;`
    }
  };

  const defaultCode = `// Click a skill to view a code snippet
console.log("Waiting for interaction...");`;

  skillItems.forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      // Highlight active skill
      skillItems.forEach(i => i.style.color = '');
      item.style.color = 'var(--primary)';

      const skillName = item.querySelector('span').textContent;
      const snippet = skillSnippets[skillName] || { lang: 'text', code: defaultCode };
      
      sandboxTitle.textContent = `Snippet: ${skillName}`;
      
      // Simple syntax highlighting classes
      const highlighted = snippet.code
        .replace(/(const|let|var|function|return|import|export|class|interface|async|await|def|class|if|else|import|from|WITH|SELECT|FROM|WHERE|GROUP BY|HAVING|JOIN|ON|ORDER BY)/g, '<span class="keyword">$1</span>')
        .replace(/('.*?'|".*?"|\`.*?\`)/g, '<span class="string">$1</span>')
        .replace(/([A-Z][a-zA-Z0-9_]*)/g, '<span class="class">$1</span>')
        .replace(/(\/\/.*|\#.*)/g, '<span class="comment">$1</span>');

      sandboxContent.innerHTML = `<pre><code class="language-${snippet.lang}">${highlighted}</code></pre>`;
      
      sandbox.style.display = 'block';
      // Smooth scroll to sandbox if needed
      sandbox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}
