import { init } from "better-auth";

// Initialize better-auth
export const auth = init({
  secret: process.env.AUTH_SECRET || "your-super-secret-key-change-in-production",
  database: {
    url: process.env.DATABASE_URL || "your_neon_db_url_here",
  },
  // Define custom fields to store user background information
  user: {
    additionalFields: {
      softwareBackground: {
        type: "string",
        required: false,
      },
      hardwareBackground: {
        type: "string",
        required: false,
      },
      experienceLevel: {
        type: "string", // "beginner", "intermediate", "advanced"
        required: false,
      },
    },
  },
  // Add authentication options
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Set to true in production
  },
  // Social providers can be added here
  socialProviders: {
    // google: {
    //   clientId: process.env.GOOGLE_CLIENT_ID!,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    // },
  },
  // Custom callbacks for handling user registration
  hooks: {
    createUser: [
      {
        run: async (user) => {
          // You can run custom logic after user creation
          console.log(`New user created: ${user.email}`);
        },
      },
    ],
  },
});