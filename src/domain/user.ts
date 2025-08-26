// User domain model with validation
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// User validation and mapping utilities
export class UserModel {
  static fromApiResponse(data: any): User {
    return {
      id: data.id,
      name: data.name,
      username: data.username,
      email: data.email,
      address: data.address,
      phone: data.phone,
      website: data.website,
      company: data.company,
    };
  }

  static validateUser(user: any): boolean {
    return (
      typeof user.id === 'number' &&
      typeof user.name === 'string' &&
      typeof user.username === 'string' &&
      typeof user.email === 'string' &&
      typeof user.address.city === 'string'
    );
  }
}
