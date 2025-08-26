// Resource service implementation with dependency injection
import { IHttpClient, IResourceService, ILogger } from '../interfaces';
import { UserModel, PostModel, CommentModel } from '../../domain';

export class ResourceService implements IResourceService {
  private static readonly BASE_URL = 'https://jsonplaceholder.typicode.com';

  constructor(
    private readonly httpClient: IHttpClient,
    private readonly logger: ILogger
  ) {}

  async getUsers() {
    try {
      this.logger.debug('Fetching users from external API');
      const response = await this.httpClient.fetch(`${ResourceService.BASE_URL}/users`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch users: HTTP ${response.status}`);
      }
      
      const rawData = await response.json();
      const users = Array.isArray(rawData) 
        ? rawData.filter(UserModel.validateUser).map(UserModel.fromApiResponse)
        : [];
      
      this.logger.info(`Successfully fetched ${users.length} users`);
      return { users, count: users.length };
    } catch (error) {
      this.logger.error('Failed to fetch users', error as Error);
      throw error;
    }
  }

  async getPosts() {
    try {
      this.logger.debug('Fetching posts from external API');
      const response = await this.httpClient.fetch(`${ResourceService.BASE_URL}/posts`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch posts: HTTP ${response.status}`);
      }
      
      const rawData = await response.json();
      const posts = Array.isArray(rawData)
        ? rawData.filter(PostModel.validatePost).map(PostModel.fromApiResponse)
        : [];
      
      this.logger.info(`Successfully fetched ${posts.length} posts`);
      return { posts, count: posts.length };
    } catch (error) {
      this.logger.error('Failed to fetch posts', error as Error);
      throw error;
    }
  }

  async getComments(postId?: number) {
    try {
      this.logger.debug('Fetching comments from external API', { postId });
      const response = await this.httpClient.fetch(`${ResourceService.BASE_URL}/comments`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch comments: HTTP ${response.status}`);
      }
      
      const rawData = await response.json();
      let comments = Array.isArray(rawData)
        ? rawData.filter(CommentModel.validateComment).map(CommentModel.fromApiResponse)
        : [];
      
      // Filter by postId if provided
      if (postId && !isNaN(postId)) {
        comments = comments.filter(comment => comment.postId === postId);
        this.logger.info(`Filtered comments by postId ${postId}, found ${comments.length} comments`);
      } else {
        this.logger.info(`Successfully fetched ${comments.length} comments`);
      }
      
      return { 
        comments, 
        count: comments.length,
        filtered: postId ? true : false,
        postId: postId || null
      };
    } catch (error) {
      this.logger.error('Failed to fetch comments', error as Error);
      throw error;
    }
  }
}
