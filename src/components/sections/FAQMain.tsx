"use client";

import { useState } from "react";
import {
  Box,
  Grid,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Link as MuiLink,
} from "@mui/material";
import {
  Search,
  Users,
  CalendarDays,
  GraduationCap,
  Award,
  Briefcase,
  HelpCircle,
  Plus,
  Minus,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  questions: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "registration",
    title: "Registration & Eligibility",
    subtitle:
      "Everything you need to know about who can participate and how to register.",
    icon: Users,
    color: "#0B5CAD",
    bgColor: "rgba(11, 92, 173, 0.1)",
    questions: [
      {
        question: "Who can participate in ABDSC?",
        answer:
          "ABDSC is open to all secondary school students in Anambra State. Students must be currently enrolled in a registered secondary school (JSS 1 to SSS 3) and nominated by their school administration.",
      },
      {
        question: "How do schools register for the challenge?",
        answer:
          "Schools can register online through the ABDSC portal by completing the registration form, providing school details, and nominating 5–10 outstanding students. School administrators will receive a confirmation email with next steps once the registration is verified.",
      },
      {
        question: "Is there a registration fee?",
        answer:
          "No, ABDSC is completely free for schools and students. The programme is fully sponsored to ensure every eligible student in Anambra State has equal access to digital skills training and opportunities.",
      },
      {
        question: "Can a school register multiple teams?",
        answer:
          "Yes, larger schools can register up to two teams depending on student population. Each team should consist of 5–10 students. Contact our support team for guidance if your school wishes to register additional teams.",
      },
    ],
  },
  {
    id: "programme",
    title: "Programme & Timeline",
    subtitle:
      "Learn about the journey, key dates and what to expect at each stage.",
    icon: CalendarDays,
    color: "#0B5CAD",
    bgColor: "rgba(11, 92, 173, 0.08)",
    questions: [
      {
        question: "How long does the ABDSC programme last?",
        answer:
          "The full ABDSC programme runs for approximately 7 months: from School Registration in April through to Empowerment in November of the same year. The intensive training phase is 6 months long.",
      },
      {
        question: "What are the key dates I should know?",
        answer:
          "Key dates include School Registration (April–May), Student Selection (June–July), Digital Assessment (August), Intensive Training (September–March), Final Examination & Capstone (April), and Empowerment & Awards (May). All dates are communicated to registered schools in advance.",
      },
      {
        question: "Can students join the programme midway?",
        answer:
          "For a consistent cohort experience, students must join during the official registration window. Late registrations may be considered on a case-by-case basis depending on availability and the stage of the programme.",
      },
      {
        question: "What happens if a school or student misses a phase?",
        answer:
          "Schools and students are expected to complete each phase of the programme. If a student misses an assessment or training phase due to a valid reason, please contact our support team as soon as possible to discuss alternatives.",
      },
    ],
  },
  {
    id: "tracks",
    title: "Tracks & Learning",
    subtitle:
      "Details about the digital tracks, training and mentorship.",
    icon: GraduationCap,
    color: "#6D28D9",
    bgColor: "rgba(109, 40, 217, 0.08)",
    questions: [
      {
        question: "What digital tracks are available?",
        answer:
          "ABDSC offers 8 specialised tracks: Software Development, AI & Emerging Technology, UI/UX Design, Cybersecurity, Digital Marketing, Data & Analytics, Graphics & Creative Design, and Entrepreneurship. Students are placed into tracks based on their digital assessment results and interests.",
      },
      {
        question: "How is the training delivered?",
        answer:
          "Training combines live virtual classes, self-paced learning modules, hands-on projects, and mentorship sessions with industry professionals. Students receive structured learning materials and access to digital tools and platforms at no cost.",
      },
      {
        question: "Can students choose more than one track?",
        answer:
          "Each student follows one primary track to ensure depth of learning. However, students receive cross-cutting foundational digital skills and can explore introductory modules from other tracks as supplementary content.",
      },
      {
        question: "Do students receive mentorship?",
        answer:
          "Yes. Every student is paired with an industry mentor who provides guidance, career advice, and technical support throughout the programme. Mentors are professionals from leading tech companies and organisations.",
      },
    ],
  },
  {
    id: "assessment",
    title: "Assessment & Certification",
    subtitle:
      "How students are assessed and how certification works.",
    icon: Award,
    color: "#059669",
    bgColor: "rgba(5, 150, 105, 0.08)",
    questions: [
      {
        question: "How are students assessed during the programme?",
        answer:
          "Students are assessed through continuous practical quizzes, project submissions, peer reviews, and participation metrics during the training phase. The final assessment combines a written examination and a capstone project presentation.",
      },
      {
        question: "What type of certification do students receive?",
        answer:
          "Students who successfully complete their training and pass the final examination receive an ABDSC Digital Skills Certificate co-signed by the Anambra State Government and our industry partners. Top performers receive additional distinction awards.",
      },
      {
        question: "Is the certification recognised?",
        answer:
          "Yes. The ABDSC certificate is recognised by educational institutions and technology employers across Nigeria and beyond. Students also build a portfolio of real projects that they can showcase to universities and employers.",
      },
      {
        question: "What happens if a student does not pass the final exam?",
        answer:
          "Students who do not meet the passing criteria have one opportunity for a re-sit examination. They also receive additional support from their mentors to prepare. We are committed to every student succeeding.",
      },
    ],
  },
  {
    id: "opportunities",
    title: "Opportunities & Next Steps",
    subtitle:
      "Internships, career support and what happens after the programme.",
    icon: Briefcase,
    color: "#F59E0B",
    bgColor: "rgba(245, 158, 11, 0.08)",
    questions: [
      {
        question: "What opportunities are available after ABDSC?",
        answer:
          "Top performers gain access to internships with our partner companies, university scholarship connections, freelance project opportunities, and invitation to the ABDSC Digital Fellowship programme for long-term career support.",
      },
      {
        question: "How does the Digital Fellowship work?",
        answer:
          "The ABDSC Digital Fellowship is an elite programme for the best-performing students. Fellows receive advanced training, mentorship from senior industry leaders, paid internship placements, and support for innovation projects and startups.",
      },
      {
        question: "Do students get internship placements?",
        answer:
          "Yes. Through our extensive partner network, qualifying students are matched with internship opportunities at leading technology companies, government agencies, and innovative startups across Anambra State and Nigeria.",
      },
      {
        question: "Can students use their projects for university applications?",
        answer:
          "Absolutely. Students own every project they build during ABDSC. Their portfolios can be used for university admissions, scholarship applications, and to demonstrate practical skills to prospective employers.",
      },
    ],
  },
  {
    id: "technical",
    title: "Technical & Other Questions",
    subtitle:
      "Get answers to technical, platform and general inquiries.",
    icon: HelpCircle,
    color: "#EC4899",
    bgColor: "rgba(236, 72, 153, 0.08)",
    questions: [
      {
        question: "What technical equipment do students need?",
        answer:
          "Students need access to a laptop or desktop computer with a stable internet connection. Where this is a challenge, schools can apply for device support through our School Empowerment Scheme. Please contact us for details.",
      },
      {
        question: "What learning platform does ABDSC use?",
        answer:
          "ABDSC uses a custom Learning Management System (LMS) that hosts all course materials, live sessions, assessments, project submissions, and community forums. Login credentials are provided to students upon selection.",
      },
      {
        question: "How can parents stay involved?",
        answer:
          "Parents receive regular progress updates, are invited to virtual parent information sessions, and can attend showcase events where students present their projects. Parents also have dedicated support contacts for any concerns.",
      },
      {
        question: "Who can I contact for more help?",
        answer:
          "Our dedicated support team is available Monday to Saturday via email at info@abdschallenge.ng, by phone at +234 XXX XXX XXXX, or in writing to the ABDSC Secretariat, Anambra State, Nigeria. We typically respond within 24 hours.",
      },
    ],
  },
];

export default function FAQMain() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    "registration"
  );
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(
    "registration-0"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const handleCategoryChange =
    (id: string) =>
    (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpandedCategory(isExpanded ? id : null);
      if (isExpanded) {
        setExpandedQuestion(null);
      }
    };

  const handleQuestionChange =
    (id: string) =>
    (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpandedQuestion(isExpanded ? id : null);
    };

  return (
    <section id="faq-main" style={{ background: "#F4F8FC" }}>
      <SectionContainer
        sx={{
          py: { xs: 8, md: 12 },
        }}
      >
        <Reveal>
          <Typography
            sx={{
              color: "#0B5CAD",
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontSize: { xs: 11, md: 12.5 },
              mb: 1.5,
            }}
          >
            GENERAL QUESTIONS
          </Typography>
        </Reveal>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "flex-end" },
            gap: 3,
            mb: 5,
          }}
        >
          <Box sx={{ maxWidth: { md: 500 } }}>
            <Reveal delay={0.05}>
              <Typography
                sx={{
                  fontWeight: 800,
                  color: "#03264A",
                  fontSize: {
                    xs: "1.8rem",
                    sm: "2.2rem",
                    md: "2.5rem",
                  },
                  lineHeight: 1.1,
                  mb: 2,
                }}
              >
                Frequently Asked Questions
              </Typography>
            </Reveal>
            <Reveal delay={0.1}>
              <Typography
                sx={{
                  color: "#062B55",
                  opacity: 0.78,
                  fontSize: { xs: 15, md: 16 },
                  lineHeight: 1.7,
                }}
              >
                Everything you need to know about ABDSC — from registration to
                certification and beyond.
              </Typography>
            </Reveal>
          </Box>
          <Reveal delay={0.15}>
            <TextField
              placeholder="Search for a question..."
              fullWidth
              sx={{
                width: { xs: "100%", md: 380 },
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#FFFFFF",
                  borderRadius: "14px",
                  borderColor: "rgba(3, 38, 74, 0.12)",
                  transition: "all 0.2s ease",
                  "& fieldset": {
                    borderColor: "rgba(3, 38, 74, 0.12)",
                    borderWidth: 1.5,
                  },
                  "&:hover fieldset": {
                    borderColor: "rgba(11, 92, 173, 0.4)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#0B5CAD",
                    borderWidth: 1.5,
                  },
                  "& input": {
                    py: 1.7,
                    fontSize: 14.5,
                    color: "#03264A",
                  },
                  "& input::placeholder": {
                    color: "rgba(3, 38, 74, 0.45)",
                    opacity: 1,
                  },
                },
              }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ ml: 0.5 }}>
                    <Search
                      size={18}
                      style={{ color: "#0B5CAD", opacity: 0.8 }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Reveal>
        </Box>

        <Grid container spacing={{ xs: 4, lg: 7 }}>
          <Grid item xs={12} lg={8}>
            <Stack spacing={2.5}>
              {faqCategories.map((category, catIdx) => {
                const Icon = category.icon;
                const isCategoryExpanded = expandedCategory === category.id;
                return (
                  <Reveal key={category.id} delay={0.05 * catIdx}>
                    <Box
                      sx={{
                        bgcolor: "#FFFFFF",
                        borderRadius: "16px",
                        border: "1px solid rgba(3, 38, 74, 0.08)",
                        boxShadow: "0 2px 10px rgba(3, 38, 74, 0.04)",
                        transition: "all 0.25s ease",
                        "&:hover": {
                          boxShadow: "0 6px 24px rgba(3, 38, 74, 0.08)",
                          transform: "translateY(-1px)",
                        },
                      }}
                    >
                      <Accordion
                        disableGutters
                        elevation={0}
                        expanded={isCategoryExpanded}
                        onChange={handleCategoryChange(category.id)}
                        sx={{
                          bgcolor: "transparent",
                          borderRadius: "16px !important",
                          "&:before": { display: "none" },
                        }}
                      >
                        <AccordionSummary
                          expandIcon={
                            <Box
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#062B55",
                              }}
                            >
                              {isCategoryExpanded ? (
                                <Minus size={16} strokeWidth={2.5} />
                              ) : (
                                <Plus size={16} strokeWidth={2.5} />
                              )}
                            </Box>
                          }
                          sx={{
                            px: { xs: 2.5, md: 3.5 },
                            py: 2.8,
                            borderRadius: "16px",
                            "& .MuiAccordionSummary-content": {
                              mr: 1,
                            },
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2.25,
                              width: "100%",
                            }}
                          >
                            <Box
                              sx={{
                                width: 50,
                                height: 50,
                                borderRadius: "14px",
                                bgcolor: category.bgColor,
                                color: category.color,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                              }}
                            >
                              <Icon size={22} strokeWidth={2} />
                            </Box>
                            <Box minWidth={0} flex={1}>
                              <Typography
                                sx={{
                                  fontWeight: 800,
                                  fontSize: { xs: 15.5, md: 16.5 },
                                  color: "#03264A",
                                  mb: 0.5,
                                }}
                              >
                                {category.title}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: { xs: 13, md: 13.5 },
                                  color: "#062B55",
                                  opacity: 0.65,
                                  lineHeight: 1.5,
                                }}
                              >
                                {category.subtitle}
                              </Typography>
                            </Box>
                          </Box>
                        </AccordionSummary>
                        <AccordionDetails
                          sx={{
                            px: { xs: 2.5, md: 3.5 },
                            pb: 3,
                            pt: 0.5,
                          }}
                        >
                          <Stack
                            sx={{
                              border: "1px solid rgba(11, 92, 173, 0.15)",
                              borderRadius: "14px",
                              overflow: "hidden",
                              bgcolor: "rgba(244, 248, 252, 0.5)",
                            }}
                          >
                            {category.questions.map((item, qIdx) => {
                              const qId = `${category.id}-${qIdx}`;
                              const isQExpanded = expandedQuestion === qId;
                              return (
                                <Accordion
                                  key={qId}
                                  disableGutters
                                  elevation={0}
                                  expanded={isQExpanded}
                                  onChange={handleQuestionChange(qId)}
                                  sx={{
                                    bgcolor: "transparent",
                                    "&:before": {
                                      display: qIdx === 0 ? "none" : "block",
                                      bgcolor: "rgba(11, 92, 173, 0.12)",
                                      height: 1,
                                      left: 0,
                                      right: 0,
                                    },
                                  }}
                                >
                                  <AccordionSummary
                                    expandIcon={
                                      <Box
                                        sx={{
                                          width: 24,
                                          height: 24,
                                          borderRadius: "6px",
                                          border: isQExpanded
                                            ? "1px solid transparent"
                                            : "1.5px solid rgba(3, 38, 74, 0.25)",
                                          bgcolor: isQExpanded
                                            ? "#0B5CAD"
                                            : "transparent",
                                          color: isQExpanded
                                            ? "#fff"
                                            : "#062B55",
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                          transition: "all 0.2s ease",
                                        }}
                                      >
                                        {isQExpanded ? (
                                          <Minus size={14} strokeWidth={2.5} />
                                        ) : (
                                          <Plus size={14} strokeWidth={2.5} />
                                        )}
                                      </Box>
                                    }
                                    sx={{
                                      px: { xs: 2, md: 3 },
                                      py: 2,
                                      bgcolor: isQExpanded
                                        ? "rgba(11, 92, 173, 0.06)"
                                        : "transparent",
                                      transition: "all 0.2s ease",
                                      "& .MuiAccordionSummary-content": {
                                        mr: 1,
                                      },
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontWeight: 650,
                                        fontSize: { xs: 14, md: 14.5 },
                                        color: "#03264A",
                                        lineHeight: 1.5,
                                      }}
                                    >
                                      {item.question}
                                    </Typography>
                                  </AccordionSummary>
                                  <AccordionDetails
                                    sx={{
                                      px: { xs: 2, md: 3 },
                                      pb: 2.5,
                                      pt: 0.5,
                                      bgcolor: isQExpanded
                                        ? "rgba(11, 92, 173, 0.06)"
                                        : "transparent",
                                      transition: "all 0.2s ease",
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        color: "#062B55",
                                        opacity: 0.82,
                                        fontSize: { xs: 13.5, md: 14.5 },
                                        lineHeight: 1.75,
                                      }}
                                    >
                                      {item.answer}
                                    </Typography>
                                  </AccordionDetails>
                                </Accordion>
                              );
                            })}
                          </Stack>
                        </AccordionDetails>
                      </Accordion>
                    </Box>
                  </Reveal>
                );
              })}
            </Stack>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Stack spacing={3} id="support">
              <Reveal delay={0.15}>
                <Box
                  sx={{
                    bgcolor: "#FFFFFF",
                    borderRadius: "16px",
                    border: "1px solid rgba(3, 38, 74, 0.08)",
                    boxShadow: "0 2px 14px rgba(3, 38, 74, 0.05)",
                    p: { xs: 3, md: 4 },
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#03264A",
                      fontSize: { xs: 20, md: 22 },
                      mb: 1.25,
                    }}
                  >
                    Still Have Questions?
                  </Typography>
                  <Typography
                    sx={{
                      color: "#062B55",
                      opacity: 0.75,
                      fontSize: 14.5,
                      lineHeight: 1.7,
                      mb: 3.5,
                    }}
                  >
                    Our support team is here to help. Reach out to us and
                    we&apos;ll get back to you as soon as possible.
                  </Typography>

                  <Stack spacing={2.5} sx={{ mb: 4 }}>
                    {[
                      {
                        icon: Mail,
                        label: "Email Us",
                        value: "info@abdschallenge.ng",
                        color: "#0B5CAD",
                      },
                      {
                        icon: Phone,
                        label: "Call Us",
                        value: "+234 XXX XXX XXXX",
                        color: "#059669",
                      },
                      {
                        icon: MapPin,
                        label: "Visit Us",
                        value: "Anambra State, Nigeria",
                        color: "#EC4899",
                      },
                    ].map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <Box
                          key={item.label}
                          sx={{
                            display: "flex",
                            gap: 2,
                            alignItems: "flex-start",
                          }}
                        >
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: "12px",
                              bgcolor: `${item.color}14`,
                              color: item.color,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <ItemIcon size={18} strokeWidth={2} />
                          </Box>
                          <Box minWidth={0}>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: 14,
                                color: "#03264A",
                                mb: 0.4,
                              }}
                            >
                              {item.label}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: 13.5,
                                color: "#062B55",
                                opacity: 0.8,
                                wordBreak: "break-word",
                              }}
                            >
                              {item.value}
                            </Typography>
                          </Box>
                        </Box>
                      );
                    })}
                  </Stack>

                  <PrimaryButton showArrow fullWidth href="#register">
                    Contact Support
                  </PrimaryButton>
                </Box>
              </Reveal>

              <Reveal delay={0.25}>
                <Box
                  sx={{
                    position: "relative",
                    bgcolor: "rgba(18, 184, 232, 0.07)",
                    borderRadius: "16px",
                    border: "1px solid rgba(18, 184, 232, 0.2)",
                    p: { xs: 3, md: 4 },
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: 58,
                      height: 58,
                      borderRadius: "18px",
                      bgcolor: "rgba(18, 184, 232, 0.15)",
                      color: "#0B5CAD",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2.5,
                    }}
                  >
                    <MessageSquare size={26} strokeWidth={2} />
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#03264A",
                      fontSize: 17,
                      mb: 1,
                    }}
                  >
                    Need Help Fast?
                  </Typography>
                  <Typography
                    sx={{
                      color: "#062B55",
                      opacity: 0.75,
                      fontSize: 13.5,
                      lineHeight: 1.7,
                      mb: 3,
                    }}
                  >
                    Check our quick guide for step-by-step instructions and
                    helpful resources.
                  </Typography>
                  <SecondaryButton
                    showArrow
                    fullWidth
                    sx={{
                      borderColor: "#0B5CAD",
                      color: "#0B5CAD",
                      py: 1.3,
                      fontSize: 14,
                      "&:hover": {
                        bgcolor: "#0B5CAD",
                        color: "#fff",
                        borderColor: "#0B5CAD",
                      },
                    }}
                    endIcon={<BookOpen size={16} />}
                    onClick={() => {}}
                  >
                    View Quick Guide
                  </SecondaryButton>

                  <Box
                    sx={{
                      position: "absolute",
                      right: { md: 16, lg: 24 },
                      bottom: { md: 18, lg: 24 },
                      display: { xs: "none", md: "block" },
                      opacity: 0.1,
                      color: "#0B5CAD",
                      pointerEvents: "none",
                    }}
                  >
                    <BookOpen size={120} strokeWidth={1.5} />
                  </Box>
                </Box>
              </Reveal>

              <Reveal delay={0.35}>
                <Box
                  sx={{
                    border: "1.5px dashed rgba(247, 198, 47, 0.55)",
                    borderRadius: "16px",
                    bgcolor: "rgba(247, 198, 47, 0.04)",
                    px: { xs: 3, md: 4 },
                    py: { xs: 3.5, md: 4.5 },
                    textAlign: "center",
                    position: "relative",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily:
                        "'Georgia', 'Times New Roman', serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                      color: "#03264A",
                      fontSize: { xs: 22, md: 28 },
                      lineHeight: 1.15,
                      mb: 1,
                    }}
                  >
                    Your Questions
                    <br />
                    Matter
                  </Typography>
                  <Box
                    sx={{
                      width: 80,
                      height: 5,
                      borderRadius: 3,
                      background:
                        "linear-gradient(90deg, transparent 0%, #F7C62F 30%, #F7C62F 100%)",
                      transform: "skewX(-10deg)",
                      mx: "auto",
                    }}
                  />
                </Box>
              </Reveal>
            </Stack>
          </Grid>
        </Grid>
      </SectionContainer>
    </section>
  );
}
