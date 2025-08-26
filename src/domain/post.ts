// Post domain model with validation
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Post validation and mapping utilities
export class PostModel {
  static fromApiResponse(data: any): Post {
    return {
      userId: data.userId,
      id: data.id,
      title: data.title,
      body: data.body,
    };
  }

  static validatePost(post: any): boolean {
    return (
      typeof post.userId === 'number' &&
      typeof post.id === 'number' &&
      typeof post.title === 'string' &&
      typeof post.body === 'string'
    );
  }
}
