// Comment domain model with validation
export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

// Comment validation and mapping utilities
export class CommentModel {
  static fromApiResponse(data: any): Comment {
    return {
      postId: data.postId,
      id: data.id,
      name: data.name,
      email: data.email,
      body: data.body,
    };
  }

  static validateComment(comment: any): boolean {
    return (
      typeof comment.postId === 'number' &&
      typeof comment.id === 'number' &&
      typeof comment.name === 'string' &&
      typeof comment.email === 'string' &&
      typeof comment.body === 'string'
    );
  }
}
