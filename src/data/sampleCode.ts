export interface CodeFile {
  id: string;
  name: string;
  language: string;
  content: string;
  lastModified: Date;
  createdBy: string;
}

export const sampleFiles: CodeFile[] = [
  {
    id: "file1",
    name: "App.tsx",
    language: "typescript",
    content: `import React, { useState, useEffect } from 'react';
  import { motion, AnimatePresence } from 'framer-motion';
  import { FiCode, FiSettings, FiUser, FiGlobe } from 'react-icons/fi';
  
  interface AppProps {
    theme: 'light' | 'dark';
  }
  
  const App: React.FC<AppProps> = ({ theme }) => {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [data, setData] = useState<any[]>([]);
  
    useEffect(() => {
      // Simulate data loading
      const fetchData = async () => {
        try {
          // Artificial delay to simulate network request
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          const mockData = [
            { id: 1, name: 'Project Alpha', status: 'active' },
            { id: 2, name: 'Project Beta', status: 'pending' },
            { id: 3, name: 'Project Gamma', status: 'completed' },
          ];
          
          setData(mockData);
          setIsLoading(false);
        } catch (error) {
          console.error('Error fetching data:', error);
          setIsLoading(false);
        }
      };
  
      fetchData();
    }, []);
  
    return (
      <div className="app-container">
        <header className="app-header">
          <h1>Futuristic Dashboard</h1>
          <div className="user-profile">
            <FiUser />
            <span>John Doe</span>
          </div>
        </header>
  
        <main>
          {isLoading ? (
            <div className="loading-container">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="loading-indicator"
              />
              <p>Loading data...</p>
            </div>
          ) : (
            <div className="data-grid">
              <AnimatePresence>
                {data.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className="data-card"
                  >
                    <h3>{item.name}</h3>
                    <span className={\`status \${item.status}\`}>{item.status}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>
  
        <footer>
          <p>&copy; 2025 Futuristic Inc.</p>
        </footer>
      </div>
    );
  };
  
  export default App;`,
    lastModified: new Date("2025-03-28T14:32:41"),
    createdBy: "Sarah",
  },
  {
    id: "file2",
    name: "theme.css",
    language: "css",
    content: `/* Future Theme CSS Variables */
  :root {
    --primary-color: #6d28d9;
    --secondary-color: #db2777;
    --dark-bg: #141419;
    --panel-bg: #1c1c24;
    --text-primary: #e2e8f0;
    --text-secondary: #94a3b8;
    --accent-color: #a855f7;
    --success-color: #10b981;
    --warning-color: #f59e0b;
    --error-color: #ef4444;
    --border-radius: 0.5rem;
    --transition-speed: 0.3s;
  }
  
  /* Global Styles */
  body {
    background-color: var(--dark-bg);
    color: var(--text-primary);
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 0;
    transition: background-color var(--transition-speed) ease;
  }
  
  /* Glassmorphism Panel */
  .glass-panel {
    background: rgba(28, 28, 36, 0.7);
    backdrop-filter: blur(12px);
    border-radius: var(--border-radius);
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 1.5rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  }
  
  /* Animated Gradient Button */
  .gradient-button {
    background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
    background-size: 200% auto;
    color: white;
    border: none;
    border-radius: var(--border-radius);
    padding: 0.75rem 1.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    animation: gradient-shift 3s ease infinite;
  }
  
  .gradient-button:hover {
    background-position: right center;
    box-shadow: 0 0 15px rgba(var(--primary-color), 0.5);
    transform: translateY(-2px);
  }
  
  @keyframes gradient-shift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  /* Status Indicators */
  .status {
    padding: 0.25rem 0.75rem;
    border-radius: 1rem;
    font-size: 0.875rem;
    font-weight: 500;
  }
  
  .status.active {
    background-color: rgba(16, 185, 129, 0.2);
    color: var(--success-color);
    border: 1px solid var(--success-color);
  }
  
  .status.pending {
    background-color: rgba(245, 158, 11, 0.2);
    color: var(--warning-color);
    border: 1px solid var(--warning-color);
  }
  
  .status.completed {
    background-color: rgba(139, 92, 246, 0.2);
    color: var(--accent-color);
    border: 1px solid var(--accent-color);
  }
  
  /* Animation Keyframes */
  @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
    100% { transform: translateY(0px); }
  }
  
  @keyframes glow {
    0% { box-shadow: 0 0 5px rgba(168, 85, 247, 0.5); }
    100% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.8); }
  }
  
  /* Responsive Grid */
  .grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
    padding: 1.5rem;
  }
  
  /* Loading Animation */
  .loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
  }
  
  .loading-indicator {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    border: 3px solid var(--panel-bg);
    border-top-color: var(--accent-color);
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }`,
    lastModified: new Date("2025-03-27T09:15:22"),
    createdBy: "Mike",
  },
  {
    id: "file3",
    name: "api.ts",
    language: "typescript",
    content: `import axios from 'axios';
  
  // API Configuration
  const API_URL = 'https://api.futurecode.dev/v1';
  const API_KEY = process.env.API_KEY || 'demo_key_12345';
  
  // Create axios instance with default config
  const api = axios.create({
    baseURL: API_URL,
    headers: {
      'Authorization': \`Bearer \${API_KEY}\`,
      'Content-Type': 'application/json',
    },
    timeout: 10000,
  });
  
  // Interface for API responses
  interface ApiResponse<T> {
    data: T;
    status: number;
    message: string;
    timestamp: string;
  }
  
  // Error handling
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const errorMessage = error.response?.data?.message || 'Unknown error occurred';
      console.error(\`API Error: \${errorMessage}\`);
      return Promise.reject(error);
    }
  );
  
  // User endpoints
  export const userApi = {
    async getCurrentUser() {
      const response = await api.get<ApiResponse<User>>('/users/me');
      return response.data;
    },
    
    async updateProfile(userData: Partial<User>) {
      const response = await api.patch<ApiResponse<User>>('/users/me', userData);
      return response.data;
    },
    
    async getUserProjects(userId: string) {
      const response = await api.get<ApiResponse<Project[]>>(\`/users/\${userId}/projects\`);
      return response.data;
    }
  };
  
  // Project endpoints
  export const projectApi = {
    async getAllProjects(page = 1, limit = 10) {
      const response = await api.get<ApiResponse<Project[]>>('/projects', {
        params: { page, limit }
      });
      return response.data;
    },
    
    async getProjectById(id: string) {
      const response = await api.get<ApiResponse<Project>>(\`/projects/\${id}\`);
      return response.data;
    },
    
    async createProject(projectData: NewProject) {
      const response = await api.post<ApiResponse<Project>>('/projects', projectData);
      return response.data;
    },
    
    async updateProject(id: string, projectData: Partial<Project>) {
      const response = await api.patch<ApiResponse<Project>>(\`/projects/\${id}\`, projectData);
      return response.data;
    },
    
    async deleteProject(id: string) {
      const response = await api.delete<ApiResponse<null>>(\`/projects/\${id}\`);
      return response.data;
    }
  };
  
  // Types
  export interface User {
    id: string;
    username: string;
    email: string;
    name: string;
    avatar: string;
    role: 'user' | 'admin' | 'developer';
    createdAt: string;
    updatedAt: string;
  }
  
  export interface Project {
    id: string;
    name: string;
    description: string;
    status: 'active' | 'pending' | 'completed' | 'archived';
    owner: User;
    contributors: User[];
    createdAt: string;
    updatedAt: string;
  }
  
  export type NewProject = Omit<Project, 'id' | 'createdAt' | 'updatedAt'>;
  
  export default api;`,
    lastModified: new Date("2025-03-29T11:42:15"),
    createdBy: "Alex",
  },
  {
    id: "file4",
    name: "index.html",
    language: "html",
    content: `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Futuristic UI Dashboard</title>
    <link rel="stylesheet" href="theme.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <script src="https://unpkg.com/feather-icons"></script>
  </head>
  <body>
    <div id="app" class="app-container">
      <header class="app-header glass-panel">
        <div class="logo">
          <i data-feather="codesandbox"></i>
          <h1>CodeCraft</h1>
        </div>
        
        <nav class="main-nav">
          <ul>
            <li><a href="#" class="active"><i data-feather="home"></i> Dashboard</a></li>
            <li><a href="#"><i data-feather="code"></i> Projects</a></li>
            <li><a href="#"><i data-feather="users"></i> Team</a></li>
            <li><a href="#"><i data-feather="settings"></i> Settings</a></li>
          </ul>
        </nav>
        
        <div class="user-profile">
          <div class="notification-badge">
            <i data-feather="bell"></i>
            <span class="badge">3</span>
          </div>
          <div class="user-avatar">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User avatar">
          </div>
        </div>
      </header>
      
      <main class="dashboard">
        <section class="welcome-section">
          <div class="glass-panel">
            <h2>Welcome back, <span class="highlighted">Sarah!</span></h2>
            <p>Here's what's happening with your projects today.</p>
            
            <div class="stats-container">
              <div class="stat-card">
                <i data-feather="code"></i>
                <h3>12</h3>
                <p>Active Projects</p>
              </div>
              <div class="stat-card">
                <i data-feather="git-pull-request"></i>
                <h3>5</h3>
                <p>Pending Reviews</p>
              </div>
              <div class="stat-card">
                <i data-feather="check-circle"></i>
                <h3>7</h3>
                <p>Completed Tasks</p>
              </div>
              <div class="stat-card">
                <i data-feather="users"></i>
                <h3>4</h3>
                <p>Team Members</p>
              </div>
            </div>
          </div>
        </section>
        
        <section class="projects-section">
          <div class="section-header">
            <h2>Recent Projects</h2>
            <button class="gradient-button">
              <i data-feather="plus"></i> New Project
            </button>
          </div>
          
          <div class="grid-container">
            <div class="project-card glass-panel">
              <div class="project-header">
                <h3>Quantum UI Framework</h3>
                <span class="status active">Active</span>
              </div>
              <p>A next-generation UI framework for building futuristic web applications.</p>
              <div class="project-footer">
                <div class="team-members">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Team member">
                  <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Team member">
                  <img src="https://randomuser.me/api/portraits/men/46.jpg" alt="Team member">
                  <span class="more-members">+2</span>
                </div>
                <div class="project-progress">
                  <div class="progress-bar">
                    <div class="progress" style="width: 75%"></div>
                  </div>
                  <span>75%</span>
                </div>
              </div>
            </div>
            
            <!-- More project cards would be here -->
          </div>
        </section>
      </main>
      
      <footer class="app-footer">
        <p>&copy; 2025 CodeCraft. All rights reserved.</p>
      </footer>
    </div>
    
    <script>
      // Initialize Feather icons
      document.addEventListener('DOMContentLoaded', () => {
        feather.replace();
      });
    </script>
  </body>
  </html>`,
    lastModified: new Date("2025-03-26T16:30:40"),
    createdBy: "Sarah",
  },
  {
    id: "file5",
    name: "algorithm.py",
    language: "python",
    content: `import numpy as np
  import pandas as pd
  from sklearn.model_selection import train_test_split
  from sklearn.ensemble import RandomForestClassifier
  from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
  import matplotlib.pyplot as plt
  import seaborn as sns
  
  # Define a class for our advanced AI algorithm
  class QuantumMachineLearning:
      """
      A simulated quantum-inspired machine learning algorithm for
      high-dimensional data classification.
      """
      
      def __init__(self, n_estimators=100, max_depth=None, random_state=42):
          """Initialize the QuantumML algorithm with hyperparameters."""
          self.model = RandomForestClassifier(
              n_estimators=n_estimators,
              max_depth=max_depth,
              random_state=random_state
          )
          self.feature_importances_ = None
          self.is_fitted = False
          
      def preprocess_data(self, X, quantum_encoding=True):
          """Apply quantum-inspired preprocessing to input features."""
          if quantum_encoding:
              # Simulate quantum encoding with advanced feature transformation
              # (In a real quantum algorithm, this would use quantum gates)
              X_encoded = np.cos(X * np.pi) + np.sin(X * np.pi/2)
              return X_encoded
          return X
          
      def fit(self, X, y):
          """Train the model on the provided dataset."""
          print("Starting quantum-inspired training procedure...")
          
          # Preprocess data with simulated quantum encoding
          X_quantum = self.preprocess_data(X)
          
          # Train the underlying model
          self.model.fit(X_quantum, y)
          
          # Store feature importances
          self.feature_importances_ = self.model.feature_importances_
          self.is_fitted = True
          
          print("Model training completed successfully.")
          return self
      
      def predict(self, X):
          """Make predictions on new data."""
          if not self.is_fitted:
              raise ValueError("Model has not been fitted yet. Call 'fit' first.")
              
          # Apply same quantum encoding to test data
          X_quantum = self.preprocess_data(X)
          
          # Make predictions
          return self.model.predict(X_quantum)
      
      def evaluate(self, X_test, y_test):
          """Evaluate model performance on test data."""
          y_pred = self.predict(X_test)
          
          # Calculate performance metrics
          accuracy = accuracy_score(y_test, y_pred)
          precision = precision_score(y_test, y_pred, average='weighted')
          recall = recall_score(y_test, y_pred, average='weighted')
          f1 = f1_score(y_test, y_pred, average='weighted')
          
          results = {
              'accuracy': accuracy,
              'precision': precision,
              'recall': recall,
              'f1_score': f1
          }
          
          print(f"Model Evaluation Results:")
          for metric, value in results.items():
              print(f"- {metric}: {value:.4f}")
              
          return results
      
      def visualize_feature_importance(self, feature_names=None, top_n=10):
          """Visualize the most important features."""
          if not self.is_fitted:
              raise ValueError("Model has not been fitted yet.")
              
          if feature_names is None:
              feature_names = [f"Feature {i}" for i in range(len(self.feature_importances_))]
              
          # Sort features by importance
          indices = np.argsort(self.feature_importances_)[::-1]
          top_indices = indices[:top_n]
          
          # Plot feature importance
          plt.figure(figsize=(10, 6))
          sns.barplot(
              x=[self.feature_importances_[i] for i in top_indices],
              y=[feature_names[i] for i in top_indices],
              palette="viridis"
          )
          plt.title("Top Feature Importances")
          plt.xlabel("Importance")
          plt.tight_layout()
          plt.show()
  
  # Example usage
  if __name__ == "__main__":
      # Load sample dataset (in real usage, this would be your actual data)
      from sklearn.datasets import load_iris
      data = load_iris()
      X, y = data.data, data.target
      
      # Split data into train and test sets
      X_train, X_test, y_train, y_test = train_test_split(
          X, y, test_size=0.3, random_state=42
      )
      
      # Initialize and train the model
      qml = QuantumMachineLearning(n_estimators=150)
      qml.fit(X_train, y_train)
      
      # Evaluate the model
      evaluation = qml.evaluate(X_test, y_test)
      
      # Visualize feature importance
      qml.visualize_feature_importance(feature_names=data.feature_names)`,
    lastModified: new Date("2025-03-30T08:55:33"),
    createdBy: "Alex",
  },
  {
    id: "file6",
    name: "README.md",
    language: "markdown",
    content: `# CodeCraft Editor - Future of Coding
  
  ## Overview
  
  CodeCraft Editor is a next-generation code editor designed for the future of development. With its sleek, futuristic UI and advanced features, it provides an immersive coding experience like no other.
  
  ## Key Features
  
  ### ✨ Advanced Syntax Highlighting
  - Dynamic, context-aware syntax highlighting
  - AI-powered code suggestions
  - Error detection and performance analysis
  
  ### 🌐 Real-time Collaboration
  - See teammates' cursors and changes in real-time
  - Integrated messaging and code review tools
  - Session history and playback
  
  ### 🤖 AI Assistant
  - Intelligent code completion
  - Code explanation and documentation generation
  - Bug detection and automated fixes
  
  ### 🔧 Customization
  - Futuristic themes with customizable gradients
  - Personalized keyboard shortcuts
  - Extensible plugin architecture
  
  ## Getting Started
  
  ### Installation
  
  \`\`\`bash
  npm install codecraft-editor
  \`\`\`
  
  ### Basic Usage
  
  \`\`\`javascript
  import { CodeCraftEditor } from 'codecraft-editor';
  
  const editor = new CodeCraftEditor({
    container: document.getElementById('editor'),
    theme: 'quantum-dark',
    language: 'typescript',
    collaborationEnabled: true
  });
  
  editor.loadFile('path/to/file.ts');
  \`\`\`
  
  ## Configuration Options
  
  | Option | Type | Default | Description |
  |--------|------|---------|-------------|
  | theme | string | 'quantum-dark' | Editor theme |
  | language | string | 'javascript' | Default language |
  | fontSize | number | 14 | Font size in pixels |
  | lineHeight | number | 1.5 | Line height multiplier |
  | tabSize | number | 2 | Number of spaces per tab |
  | minimap | boolean | true | Show/hide minimap |
  | liveCollaboration | boolean | true | Enable/disable live collaboration |
  | aiAssistant | boolean | true | Enable/disable AI assistance |
  
  ## Keyboard Shortcuts
  
  | Action | Windows/Linux | macOS |
  |--------|--------------|-------|
  | Save | Ctrl+S | Cmd+S |
  | Find | Ctrl+F | Cmd+F |
  | Replace | Ctrl+H | Cmd+H |
  | Format Document | Shift+Alt+F | Shift+Option+F |
  | Toggle Terminal | Ctrl+\` | Cmd+\` |
  | Toggle Sidebar | Ctrl+B | Cmd+B |
  | AI Suggestion | Ctrl+Space | Cmd+Space |
  
  ## Contributing
  
  We welcome contributions to CodeCraft Editor! Please see our [CONTRIBUTING.md](./CONTRIBUTING.md) guide for more information.
  
  ## License
  
  This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
  
  ---
  
  Designed with ❤️ for the developers of tomorrow.`,
    lastModified: new Date("2025-03-25T10:12:19"),
    createdBy: "David",
  },
];

// Sample collaborators for the simulation
export interface Collaborator {
  id: string;
  name: string;
  color: string;
  avatar: string;
  isActive: boolean;
  lastSeen?: Date;
}

export const collaborators: Collaborator[] = [
  {
    id: "user1",
    name: "Sarah",
    color: "#A855F7", // Purple
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    isActive: true,
  },
  {
    id: "user2",
    name: "David",
    color: "#EC4899", // Pink
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    isActive: true,
  },
  {
    id: "user3",
    name: "Alex",
    color: "#3B82F6", // Blue
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    isActive: false,
    lastSeen: new Date("2025-03-30T10:14:36"),
  },
  {
    id: "user4",
    name: "Mike",
    color: "#10B981", // Green
    avatar: "https://randomuser.me/api/portraits/men/55.jpg",
    isActive: true,
  },
  {
    id: "user5",
    name: "Jasmine",
    color: "#F59E0B", // Amber
    avatar: "https://randomuser.me/api/portraits/women/17.jpg",
    isActive: false,
    lastSeen: new Date("2025-03-29T18:22:51"),
  },
];

// Sample project structure for the sidebar
export interface FileNode {
  id: string;
  name: string;
  type: "file" | "folder";
  icon?: string;
  language?: string;
  children?: FileNode[];
}

export const projectStructure: FileNode[] = [
  {
    id: "folder1",
    name: "src",
    type: "folder",
    children: [
      {
        id: "folder2",
        name: "components",
        type: "folder",
        children: [
          {
            id: "file1",
            name: "App.tsx",
            type: "file",
            language: "typescript",
          },
          {
            id: "file7",
            name: "Header.tsx",
            type: "file",
            language: "typescript",
          },
          {
            id: "file8",
            name: "Dashboard.tsx",
            type: "file",
            language: "typescript",
          },
          {
            id: "file9",
            name: "Sidebar.tsx",
            type: "file",
            language: "typescript",
          },
        ],
      },
      {
        id: "folder3",
        name: "api",
        type: "folder",
        children: [
          { id: "file3", name: "api.ts", type: "file", language: "typescript" },
          {
            id: "file10",
            name: "auth.ts",
            type: "file",
            language: "typescript",
          },
        ],
      },
      {
        id: "folder4",
        name: "styles",
        type: "folder",
        children: [
          { id: "file2", name: "theme.css", type: "file", language: "css" },
          {
            id: "file11",
            name: "components.css",
            type: "file",
            language: "css",
          },
        ],
      },
      {
        id: "folder5",
        name: "utils",
        type: "folder",
        children: [
          {
            id: "file12",
            name: "helpers.ts",
            type: "file",
            language: "typescript",
          },
          {
            id: "file13",
            name: "constants.ts",
            type: "file",
            language: "typescript",
          },
        ],
      },
    ],
  },
  {
    id: "folder6",
    name: "public",
    type: "folder",
    children: [
      { id: "file4", name: "index.html", type: "file", language: "html" },
      { id: "file14", name: "favicon.ico", type: "file", language: "binary" },
    ],
  },
  {
    id: "folder7",
    name: "scripts",
    type: "folder",
    children: [
      { id: "file5", name: "algorithm.py", type: "file", language: "python" },
      { id: "file15", name: "deploy.sh", type: "file", language: "bash" },
    ],
  },
  { id: "file6", name: "README.md", type: "file", language: "markdown" },
  { id: "file16", name: "package.json", type: "file", language: "json" },
  { id: "file17", name: "tsconfig.json", type: "file", language: "json" },
];
