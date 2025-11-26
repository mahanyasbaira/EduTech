import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

interface AIEngineConfig {
  baseURL: string;
  apiKey?: string;
  timeout: number;
  maxRetries: number;
  retryDelay: number;
}

interface RetryConfig {
  retries: number;
  delay: number;
}

class AIClient {
  private client: AxiosInstance;
  private config: AIEngineConfig;
  private healthCheckInterval: NodeJS.Timeout | null = null;
  private isHealthy: boolean = false;

  constructor(config?: Partial<AIEngineConfig>) {
    this.config = {
      baseURL: process.env.AI_ENGINE_URL || 'http://localhost:8000',
      apiKey: process.env.AI_ENGINE_API_KEY,
      timeout: parseInt(process.env.AI_ENGINE_TIMEOUT || '30000'),
      maxRetries: 3,
      retryDelay: 1000,
      ...config,
    };

    this.client = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        ...(this.config.apiKey && { 'X-API-Key': this.config.apiKey }),
      },
    });

    // Request interceptor for logging
    this.client.interceptors.request.use(
      (config) => {
        console.log(`[AI Client] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[AI Client] Request error:', error.message);
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: number };

        if (!originalRequest._retry) {
          originalRequest._retry = 0;
        }

        // Retry logic for network errors and 5xx errors
        if (
          originalRequest._retry < this.config.maxRetries &&
          (error.code === 'ECONNREFUSED' ||
            error.code === 'ETIMEDOUT' ||
            (error.response && error.response.status >= 500))
        ) {
          originalRequest._retry++;
          
          console.warn(
            `[AI Client] Retrying request (${originalRequest._retry}/${this.config.maxRetries})...`
          );

          await this.delay(this.config.retryDelay * originalRequest._retry);

          return this.client(originalRequest);
        }

        return Promise.reject(error);
      }
    );

    // Start health check monitoring
    this.startHealthCheck();
  }

  /**
   * Delay utility for retry logic
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Start periodic health checks
   */
  private startHealthCheck(): void {
    this.checkHealth(); // Initial check
    
    this.healthCheckInterval = setInterval(() => {
      this.checkHealth();
    }, 30000); // Check every 30 seconds
  }

  /**
   * Stop health check monitoring
   */
  public stopHealthCheck(): void {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
      this.healthCheckInterval = null;
    }
  }

  /**
   * Check if AI Engine is healthy
   */
  public async checkHealth(): Promise<boolean> {
    try {
      const response = await this.client.get('/health', { timeout: 5000 });
      this.isHealthy = response.status === 200 && response.data?.status === 'ok';
      
      if (this.isHealthy) {
        console.log('[AI Client] Health check passed');
      } else {
        console.warn('[AI Client] Health check failed: unexpected response');
      }
      
      return this.isHealthy;
    } catch (error) {
      this.isHealthy = false;
      console.error('[AI Client] Health check failed:', (error as Error).message);
      return false;
    }
  }

  /**
   * Get current health status
   */
  public getHealthStatus(): boolean {
    return this.isHealthy;
  }

  /**
   * Personality prediction
   */
  public async predictPersonality(data: {
    answers: number[];
    student_id: string;
  }): Promise<any> {
    try {
      const response = await this.client.post('/personality/predict', data);
      return response.data;
    } catch (error) {
      this.handleError('Personality prediction', error);
      throw error;
    }
  }

  /**
   * Career prediction
   */
  public async predictCareer(data: {
    interests: string[];
    skills: string[];
    personality_traits: string[];
    academic_scores: Record<string, number>;
  }): Promise<any> {
    try {
      const response = await this.client.post('/career/predict', data);
      return response.data;
    } catch (error) {
      this.handleError('Career prediction', error);
      throw error;
    }
  }

  /**
   * Course recommendations
   */
  public async recommendCourses(data: {
    student_id: string;
    career_goal: string;
    current_skills: string[];
    budget?: string;
    time_available?: string;
  }): Promise<any> {
    try {
      const response = await this.client.post('/recommend/courses', data);
      return response.data;
    } catch (error) {
      this.handleError('Course recommendation', error);
      throw error;
    }
  }

  /**
   * Skill gap analysis
   */
  public async analyzeSkillGap(data: {
    student_id: string;
    target_role: string;
    current_skills: string[];
  }): Promise<any> {
    try {
      const response = await this.client.post('/recommend/skill-gap', data);
      return response.data;
    } catch (error) {
      this.handleError('Skill gap analysis', error);
      throw error;
    }
  }

  /**
   * Generate learning roadmap
   */
  public async generateRoadmap(data: {
    student_id: string;
    career_goal: string;
    timeline: string;
    learning_style?: string;
  }): Promise<any> {
    try {
      const response = await this.client.post('/recommend/roadmap', data);
      return response.data;
    } catch (error) {
      this.handleError('Roadmap generation', error);
      throw error;
    }
  }

  /**
   * Chat with AI assistant
   */
  public async chat(data: {
    student_id: string;
    message: string;
    context?: Record<string, any>;
  }): Promise<any> {
    try {
      const response = await this.client.post('/chat/message', data);
      return response.data;
    } catch (error) {
      this.handleError('Chat', error);
      throw error;
    }
  }

  /**
   * Get chat history
   */
  public async getChatHistory(studentId: string): Promise<any> {
    try {
      const response = await this.client.get(`/chat/history/${studentId}`);
      return response.data;
    } catch (error) {
      this.handleError('Get chat history', error);
      throw error;
    }
  }

  /**
   * Analyze emotion from text
   */
  public async analyzeEmotionFromText(data: {
    text: string;
    student_id: string;
  }): Promise<any> {
    try {
      const response = await this.client.post('/emotion/analyze-text', data);
      return response.data;
    } catch (error) {
      this.handleError('Emotion analysis', error);
      throw error;
    }
  }

  /**
   * Generic request method for custom endpoints
   */
  public async request<T = any>(
    method: 'get' | 'post' | 'put' | 'delete',
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.request({
        method,
        url: endpoint,
        data,
        ...config,
      });
      return response.data;
    } catch (error) {
      this.handleError(`${method.toUpperCase()} ${endpoint}`, error);
      throw error;
    }
  }

  /**
   * Handle and log errors
   */
  private handleError(operation: string, error: any): void {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        console.error(
          `[AI Client] ${operation} failed:`,
          error.response.status,
          error.response.data
        );
      } else if (error.request) {
        console.error(
          `[AI Client] ${operation} failed: No response received`,
          error.message
        );
      } else {
        console.error(`[AI Client] ${operation} failed:`, error.message);
      }
    } else {
      console.error(`[AI Client] ${operation} failed:`, error);
    }
  }

  /**
   * Graceful shutdown
   */
  public shutdown(): void {
    console.log('[AI Client] Shutting down...');
    this.stopHealthCheck();
  }
}

// Export singleton instance
export const aiClient = new AIClient();

// Export class for custom instances
export default AIClient;
