import { Container, Section } from '@/shared/primitives';
import './blogsSection.scss';
import PostsGrid from '@/entities/post/ui/PostGrid/PostsGrid';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { selectPosts, selectPostsError, selectPostsHasLoaded, selectPostsLoading } from '@/entities/post/model/postSelector';
import { useEffect, useMemo, useState } from 'react';
import { fetchPosts } from '@/entities/post/model/postThunk';
import { Pagination, SpinnerDefault, Title } from '@/shared/ui';
import { ErrorMessage, WarningMessage } from '@/shared/ui/Messages';
import { useTranslation } from 'react-i18next';
import PostsToolbar from '@/widgets/posts/PostsToolbar/PostsToolbar';
import { initialPostFilters, PostFilters } from '@/features/post/filter-posts/model/filterPosts.types';
import filterPosts from '@/features/post/filter-posts/lib/filterPosts';
import { useSearchParams } from 'react-router';


interface BlogsSectionProps {
  className?: string;

  currentPage: number;
  onChagePage: (page: number) => void;
  itemsPerPage?: number;
}

function BlogsSection({
  currentPage,
  onChagePage,
  itemsPerPage = 0,
  className = ''
}: BlogsSectionProps): React.JSX.Element {
  const blogsSection = 'blogs-section';

  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const posts = useAppSelector(selectPosts);
  const postsLoading = useAppSelector(selectPostsLoading);
  const postsError = useAppSelector(selectPostsError);
  const isLoaded = useAppSelector(selectPostsHasLoaded);

  const [filters, setFilters] = useState<PostFilters>(initialPostFilters);

  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get('search') ?? '';

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const filtersWithSearch = useMemo(
    () => ({
      ...filters,
      search: searchQuery
    }),
    [filters, searchQuery]
  );

  const filteredPosts = useMemo(
    () => filterPosts(posts, filtersWithSearch),
    [posts, filtersWithSearch]
  );

  useEffect(() => {
    onChagePage(1);
  }, [searchQuery, onChagePage]);

  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const visiblePosts = filteredPosts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleSearchChange = (value: string): void => {
    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set('search', value);
    } else {
      params.delete('search');
    }

    setSearchParams(params);
  };

  const handleFiltersChange = (newFilters: PostFilters): void => {
    setFilters({
      ...newFilters,
      search: searchQuery
    });

    onChagePage(1);
  };

  if (postsLoading || !isLoaded) {
    return (
      <div className={`${blogsSection}__loading`}>
        <SpinnerDefault size='large' />
      </div>
    );
  }

  if (postsError) {
    return <ErrorMessage message={postsError} />;
  }

  return (
    <Section className={`${blogsSection} ${className}`}>
      <Container className={`${blogsSection}__container`}>
        <Title
          label={t('labels.ourBlog')}
          variant='centered'
          className={`${blogsSection}__title`}
        >
          {t('titles.createxSchoolJournal')}
        </Title>

        <PostsToolbar
          filters={filtersWithSearch}
          onFiltersChange={(newFilters) => {
            if (newFilters.search !== searchQuery) {
              handleSearchChange(newFilters.search);
              return;
            }

            handleFiltersChange(newFilters);
          }}
        />

        {posts.length === 0 ? (
          <WarningMessage message='Posts are not found.' />
        ) : visiblePosts.length > 0 ? (
          <PostsGrid
            posts={visiblePosts}
            className={`${blogsSection}__grid`}
          />
        ) : (
          <WarningMessage message='No posts match your filters.' />
        )}

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            onPageChange={onChagePage}
            totalPages={totalPages}
          />
        )}
      </Container>
    </Section>
  );
}

export default BlogsSection



// {
//   "blogPosts": {
//     "post-1": {
//       "title": "How to Build a Marketing Strategy That Actually Works",
//       "description": "Discover the essential steps for creating a marketing strategy that attracts customers and drives sustainable business growth.",
//       "paragraphs": [
//         "A successful marketing strategy starts with understanding your audience. Before choosing advertising channels or creating content, you need to know who your customers are, what problems they face, and what motivates their decisions.",
//         "The next step is defining clear and measurable goals. Whether you want to increase brand awareness, generate leads, or improve sales, every marketing activity should support a specific business objective.",
//         "Consistency is another important factor. A strong strategy requires regular communication, relevant content, and continuous performance analysis. Marketing is not a one-time activity but an ongoing process of learning and improvement."
//       ],
//       "quote": "Good marketing makes the company look smart. Great marketing makes the customer feel smart.",
//       "section": {
//         "intro": "A practical marketing strategy should include several essential elements:",
//         "items": [
//           "Define your target audience and create detailed customer profiles.",
//           "Set measurable goals and establish realistic deadlines.",
//           "Choose marketing channels that match your audience's behavior.",
//           "Track performance and adjust your strategy based on real data."
//         ],
//         "outro": "When these elements work together, marketing becomes a predictable process rather than a series of random activities."
//       }
//     },
//     "post-2": {
//       "title": "Why Content Marketing Is Essential for Modern Businesses",
//       "description": "Learn how valuable content helps businesses build trust, attract audiences, and develop long-term customer relationships.",
//       "paragraphs": [
//         "Customers rarely make purchasing decisions after seeing a single advertisement. They research products, compare alternatives, and look for information that helps them make confident choices.",
//         "Content marketing allows businesses to become a valuable source of information. Articles, videos, guides, and educational resources can answer customer questions while demonstrating industry expertise.",
//         "The greatest advantage of content marketing is its long-term value. A useful article can attract visitors months after publication and continue supporting your business without requiring constant advertising investment."
//       ],
//       "quote": "Content is the reason search began in the first place.",
//       "section": {
//         "intro": "An effective content marketing approach should focus on:",
//         "items": [
//           "Publishing useful and relevant information consistently.",
//           "Understanding the questions your audience wants answered.",
//           "Using different content formats to reach different audiences.",
//           "Measuring engagement, traffic, and conversion performance."
//         ],
//         "outro": "The goal is not to publish more content but to create content that genuinely helps people."
//       }
//     },
//     "post-3": {
//       "title": "The Power of Social Media in Building a Strong Brand",
//       "description": "Explore how social media platforms can strengthen brand identity and create meaningful connections with customers.",
//       "paragraphs": [
//         "Social media has transformed the relationship between businesses and their customers. Companies can now communicate directly with their audiences, receive immediate feedback, and build communities around their products.",
//         "However, having accounts on every platform does not guarantee success. Businesses should identify where their audiences spend time and develop content that fits each platform's communication style.",
//         "A recognizable brand requires consistency. Visual identity, tone of voice, and messaging should communicate the same values across every interaction."
//       ],
//       "quote": "People don't buy what you do; they buy why you do it.",
//       "section": {
//         "intro": "To build a stronger social media presence:",
//         "items": [
//           "Choose platforms that match your target audience.",
//           "Develop a recognizable visual identity and communication style.",
//           "Share educational, entertaining, and informative content.",
//           "Respond to comments and encourage meaningful conversations."
//         ],
//         "outro": "Strong social media communities are built through genuine communication, not simply through follower numbers."
//       }
//     },
//     "post-4": {
//       "title": "How to Turn Customer Feedback into Business Growth",
//       "description": "Understand how customer feedback can reveal opportunities and help businesses improve their products and services.",
//       "paragraphs": [
//         "Customer feedback provides valuable information about how people experience your products and services. It can reveal problems that internal teams might overlook.",
//         "Collecting feedback is only the first step. Businesses must organize responses, identify recurring patterns, and understand which improvements will create the greatest value.",
//         "Customers appreciate knowing that their opinions matter. When companies communicate the changes made in response to feedback, they strengthen trust and encourage long-term relationships."
//       ],
//       "quote": "Your most unhappy customers are your greatest source of learning.",
//       "section": {
//         "intro": "A useful feedback process includes:",
//         "items": [
//           "Collecting feedback through surveys, reviews, and conversations.",
//           "Identifying recurring complaints and customer expectations.",
//           "Prioritizing improvements based on impact and resources.",
//           "Communicating changes and measuring their results."
//         ],
//         "outro": "Listening to customers is not simply good service; it is an important part of business development."
//       }
//     },
//     "post-5": {
//       "title": "Five Leadership Skills Every Modern Manager Needs",
//       "description": "Discover the leadership skills that help managers build productive teams and navigate changing business environments.",
//       "paragraphs": [
//         "Modern leadership requires much more than assigning tasks and monitoring deadlines. Managers must create an environment where people understand their responsibilities and feel confident contributing ideas.",
//         "Communication is one of the most important leadership skills. Clear expectations, constructive feedback, and active listening help prevent misunderstandings and improve collaboration.",
//         "Great leaders also understand that different people need different types of support. Adaptability allows managers to recognize individual strengths and help team members develop professionally."
//       ],
//       "quote": "Leadership is not about being in charge. It is about taking care of those in your charge.",
//       "section": {
//         "intro": "Every effective manager should continuously develop these skills:",
//         "items": [
//           "Communication and active listening.",
//           "Decision-making and problem-solving.",
//           "Delegation and trust-building.",
//           "Emotional intelligence and adaptability."
//         ],
//         "outro": "Leadership is a continuous learning process that develops through experience, reflection, and communication."
//       }
//     },
//     "post-6": {
//       "title": "How to Improve Team Productivity Without Increasing Pressure",
//       "description": "Learn practical ways to improve team productivity by creating better workflows and supporting employee well-being.",
//       "paragraphs": [
//         "Productivity is not about keeping employees busy every minute. It is about helping people focus on meaningful tasks and complete them efficiently.",
//         "Unclear priorities, unnecessary meetings, and constant interruptions can reduce team performance. Managers should regularly review workflows and remove obstacles that prevent employees from doing their best work.",
//         "A healthy working environment also plays an important role. Reasonable workloads, clear communication, and sufficient recovery time help employees maintain consistent performance."
//       ],
//       "quote": "Efficiency is doing things right; effectiveness is doing the right things.",
//       "section": {
//         "intro": "Teams can improve productivity by:",
//         "items": [
//           "Setting clear priorities and realistic deadlines.",
//           "Reducing unnecessary meetings and interruptions.",
//           "Using tools that simplify collaboration and communication.",
//           "Encouraging regular breaks and sustainable workloads."
//         ],
//         "outro": "Sustainable productivity comes from better systems, not from constantly asking people to work harder."
//       }
//     },
//     "post-7": {
//       "title": "Why Emotional Intelligence Matters in Leadership",
//       "description": "Explore how emotional intelligence helps leaders communicate effectively and build stronger professional relationships.",
//       "paragraphs": [
//         "Leadership involves working with people who have different personalities, expectations, and emotional responses. Understanding these differences helps managers navigate challenging situations.",
//         "Emotional intelligence begins with self-awareness. Leaders who recognize their own reactions can make more thoughtful decisions instead of responding impulsively under pressure.",
//         "Empathy is equally important. Understanding another person's perspective does not mean agreeing with every opinion, but it helps create respectful communication and stronger cooperation."
//       ],
//       "quote": "The greatest ability in business is to get along with others and to influence their actions.",
//       "section": {
//         "intro": "Emotional intelligence can be developed through:",
//         "items": [
//           "Recognizing personal emotions and behavioral patterns.",
//           "Practicing active listening without interrupting.",
//           "Considering different perspectives before making decisions.",
//           "Responding to conflict with respect and constructive communication."
//         ],
//         "outro": "Emotionally intelligent leaders create environments where people feel heard, respected, and motivated."
//       }
//     },
//     "post-8": {
//       "title": "The Importance of Strategic Planning for Business Success",
//       "description": "Find out how strategic planning helps organizations set priorities and prepare for future challenges.",
//       "paragraphs": [
//         "Every business needs a clear direction. Without strategic planning, teams may spend valuable resources on activities that do not contribute to long-term objectives.",
//         "Strategic planning connects the company's vision with practical actions. It helps leaders understand available resources, evaluate potential risks, and establish realistic priorities.",
//         "A strategy should remain flexible. Markets change, customer expectations evolve, and unexpected challenges appear. Regular reviews allow businesses to adapt without losing sight of their main goals."
//       ],
//       "quote": "Plans are nothing; planning is everything.",
//       "section": {
//         "intro": "A strong strategic planning process includes:",
//         "items": [
//           "Defining a clear vision and measurable objectives.",
//           "Evaluating available resources and potential risks.",
//           "Creating an actionable roadmap with responsibilities.",
//           "Reviewing progress and adjusting priorities regularly."
//         ],
//         "outro": "Strategic planning gives businesses direction while providing enough flexibility to respond to change."
//       }
//     },
//     "post-9": {
//       "title": "How to Create a Positive Employee Experience",
//       "description": "Learn how organizations can improve employee satisfaction through communication, development, and workplace culture.",
//       "paragraphs": [
//         "Employee experience includes every interaction people have with an organization, from the recruitment process to their final working day. Each interaction influences how employees perceive their workplace.",
//         "A positive experience begins with clear expectations and respectful communication. Employees should understand their responsibilities, have access to the necessary resources, and know where to find support.",
//         "Professional development also matters. Opportunities to learn new skills and take on meaningful responsibilities help employees feel valued and see a future within the organization."
//       ],
//       "quote": "Take care of your employees and they will take care of your business.",
//       "section": {
//         "intro": "Organizations can improve employee experience by:",
//         "items": [
//           "Creating a transparent and welcoming onboarding process.",
//           "Providing regular feedback and recognition.",
//           "Offering opportunities for learning and career development.",
//           "Building an inclusive and respectful workplace culture."
//         ],
//         "outro": "A positive employee experience benefits both individuals and the organization as a whole."
//       }
//     },
//     "post-10": {
//       "title": "Why Continuous Learning Is Important for Career Development",
//       "description": "Discover how continuous learning helps professionals remain adaptable and build successful careers.",
//       "paragraphs": [
//         "Professional skills can become outdated as industries introduce new technologies, tools, and working methods. Continuous learning helps people remain competitive and confident in their abilities.",
//         "Learning does not always require formal education. Online courses, practical projects, professional communities, and everyday work experiences can all contribute to personal development.",
//         "The most effective approach is consistent progress. Small learning goals, regular practice, and reflection help turn new information into practical skills."
//       ],
//       "quote": "Live as if you were to die tomorrow. Learn as if you were to live forever.",
//       "section": {
//         "intro": "A sustainable learning routine can include:",
//         "items": [
//           "Setting realistic and specific learning goals.",
//           "Practicing new skills through real-world projects.",
//           "Seeking feedback from experienced professionals.",
//           "Reviewing progress and identifying knowledge gaps."
//         ],
//         "outro": "Continuous learning is not about knowing everything. It is about remaining curious and willing to improve."
//       }
//     },
//     "post-11": {
//       "title": "How Great Design Improves the User Experience",
//       "description": "Explore how thoughtful design makes digital products easier to understand, navigate, and use.",
//       "paragraphs": [
//         "Good design is not simply about creating attractive interfaces. It is about helping users understand a product and complete their tasks without unnecessary effort.",
//         "Visual hierarchy plays a major role in usability. Typography, spacing, contrast, and consistent components help users identify important information and understand how an interface is organized.",
//         "The best design decisions are supported by user research and testing. Observing how people interact with a product reveals usability problems that designers might not notice themselves."
//       ],
//       "quote": "Design is not just what it looks like and feels like. Design is how it works.",
//       "section": {
//         "intro": "A user-friendly interface should provide:",
//         "items": [
//           "Clear navigation and understandable information structure.",
//           "Consistent visual elements and predictable interactions.",
//           "Accessible colors, typography, and interactive controls.",
//           "Responsive layouts for different devices and screen sizes."
//         ],
//         "outro": "Effective design makes technology feel natural by reducing friction between users and their goals."
//       }
//     },
//     "post-12": {
//       "title": "The Role of Typography in Modern Web Design",
//       "description": "Learn how typography influences readability, visual hierarchy, and the overall personality of digital products.",
//       "paragraphs": [
//         "Typography is one of the most influential elements of web design. Font choices affect how users perceive information and how comfortably they can read content.",
//         "A clear typographic hierarchy helps visitors scan a page. Headings, subtitles, body text, and captions should have distinct visual roles without creating unnecessary complexity.",
//         "Responsive typography is equally important. Text should remain readable across different screen sizes, with appropriate font sizes, line heights, and spacing."
//       ],
//       "quote": "Typography is the craft of endowing human language with a durable visual form.",
//       "section": {
//         "intro": "When choosing typography, designers should consider:",
//         "items": [
//           "Readability across different screen sizes.",
//           "Consistent heading and paragraph hierarchy.",
//           "Appropriate line height and text spacing.",
//           "Accessibility and sufficient visual contrast."
//         ],
//         "outro": "Thoughtful typography improves communication and gives digital products a recognizable visual identity."
//       }
//     },
//     "post-13": {
//       "title": "Why Accessibility Should Be Part of Every Design Process",
//       "description": "Understand why accessible design creates better digital experiences for people with different abilities and needs.",
//       "paragraphs": [
//         "Accessibility ensures that digital products can be used by people with different abilities, devices, and interaction preferences. It should be considered from the beginning rather than treated as a final improvement.",
//         "Small design decisions can make a significant difference. Sufficient color contrast, readable text, clear labels, and visible focus indicators help more people navigate websites successfully.",
//         "Accessible design often improves usability for everyone. Clear navigation, meaningful structure, and predictable interactions benefit all users, not only those with specific accessibility requirements."
//       ],
//       "quote": "The power of the Web is in its universality. Access by everyone regardless of disability is an essential aspect.",
//       "section": {
//         "intro": "Important accessibility practices include:",
//         "items": [
//           "Using semantic HTML elements correctly.",
//           "Providing meaningful labels and alternative text.",
//           "Supporting keyboard navigation and visible focus states.",
//           "Maintaining sufficient color contrast and readable typography."
//         ],
//         "outro": "Accessibility is an essential part of responsible design and quality web development."
//       }
//     },
//     "post-14": {
//       "title": "How to Build a Strong Foundation in Front-End Development",
//       "description": "Explore the core technologies and practical habits that help beginners become confident front-end developers.",
//       "paragraphs": [
//         "Front-end development combines programming, design principles, and problem-solving. Beginners should first understand how websites are structured before moving to complex frameworks and tools.",
//         "HTML provides the structure of a page, CSS controls its appearance, and JavaScript adds interactivity. Understanding these fundamentals makes it easier to learn modern libraries and frameworks.",
//         "Practical experience is essential. Building small projects, debugging problems, and reviewing existing code helps developers transform theoretical knowledge into real skills."
//       ],
//       "quote": "Great developers are not born knowing everything. They become great through practice and curiosity.",
//       "section": {
//         "intro": "A strong learning foundation should include:",
//         "items": [
//           "Semantic HTML and accessible page structure.",
//           "CSS layouts, responsive design, and reusable styles.",
//           "JavaScript fundamentals, asynchronous code, and DOM manipulation.",
//           "Git, debugging, and building practical projects."
//         ],
//         "outro": "Mastering the fundamentals creates a strong foundation for learning React, TypeScript, and other modern technologies."
//       }
//     },
//     "post-15": {
//       "title": "Understanding React Components and Reusable Architecture",
//       "description": "Learn how reusable components help developers create maintainable and scalable React applications.",
//       "paragraphs": [
//         "React applications are built from components. Each component represents a reusable part of the user interface and can manage its own presentation, behavior, and data.",
//         "Component-based architecture encourages developers to divide complex interfaces into smaller and more understandable pieces. This makes code easier to maintain, test, and reuse.",
//         "Good component design requires balance. Components should have clear responsibilities and well-defined interfaces without creating unnecessary layers of abstraction."
//       ],
//       "quote": "The best code is not the most complicated code. It is the code that solves the problem clearly.",
//       "section": {
//         "intro": "When designing React components, remember to:",
//         "items": [
//           "Give each component a clear and focused responsibility.",
//           "Use TypeScript to define predictable component props.",
//           "Extract reusable logic when it genuinely improves maintainability.",
//           "Keep components readable and avoid unnecessary complexity."
//         ],
//         "outro": "A thoughtful component architecture makes applications easier to develop and evolve as requirements change."
//       }
//     },
//     "post-16": {
//       "title": "Why Clean Code Matters in Professional Software Development",
//       "description": "Discover how readable, consistent, and maintainable code improves teamwork and long-term software quality.",
//       "paragraphs": [
//         "Software development rarely happens in isolation. Developers regularly work with existing code, collaborate with teammates, and maintain features created months or years earlier.",
//         "Clean code makes these activities easier. Meaningful names, consistent formatting, small focused functions, and clear responsibilities help developers understand how an application works.",
//         "Refactoring is an important part of maintaining code quality. Improving internal structure without changing external behavior reduces complexity and makes future development more predictable."
//       ],
//       "quote": "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
//       "section": {
//         "intro": "To improve code quality, developers should:",
//         "items": [
//           "Choose descriptive names for variables, functions, and components.",
//           "Keep functions focused on a single responsibility.",
//           "Avoid duplicated logic and unnecessary abstractions.",
//           "Refactor regularly and review code before merging changes."
//         ],
//         "outro": "Clean code is an investment in the future of a project and the productivity of the entire development team."
//       }
//     }
//   }
// }