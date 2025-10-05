export const POSTS = [
  {
    id: 1,
    title: "The Future of Cloud-Native Architecture: Trends for 2025",
    date: "December 15, 2024",
    excerpt: "Explore the emerging patterns in cloud-native development and how organizations can prepare for the next wave of innovation.",
    slug: "cloud-native-architecture-2025",
  },
  {
    id: 2,
    title: "Building Resilient Systems: A Guide to Chaos Engineering",
    date: "December 10, 2024",
    excerpt: "Learn how chaos engineering principles can help you build more reliable and fault-tolerant systems in production.",
    slug: "chaos-engineering-guide",
  },
  {
    id: 3,
    title: "Microservices vs. Monoliths: Making the Right Choice in 2024",
    date: "December 5, 2024",
    excerpt: "A practical framework for deciding between microservices and monolithic architectures based on your organization's needs.",
    slug: "microservices-vs-monoliths",
  },
];

export type Post = typeof POSTS[0];