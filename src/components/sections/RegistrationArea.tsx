"use client";

import { useState, useCallback } from "react";
import {
  Box,
  Grid,
  Stack,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Link as MuiLink,
  OutlinedInput,
  SelectChangeEvent,
} from "@mui/material";
import {
  Building2,
  UserCircle2,
  FileText,
  GraduationCap,
  Users,
  TrendingUp,
  Award,
  Headphones,
  ArrowRight,
  Send,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import SectionContainer from "@/components/ui/SectionContainer";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import Reveal from "@/components/ui/Reveal";
import { registerSidebarImage } from "@/data/images";

interface FormData {
  schoolName: string;
  schoolType: string;
  state: string;
  lga: string;
  schoolAddress: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  positionRole: string;
  numberOfStudents: string;
  schoolWebsite: string;
  whyJoin: string;
  termsAccepted: boolean;
}

interface FormErrors {
  [key: string]: string;
}

const schoolTypes = [
  "Public Secondary School",
  "Private Secondary School",
  "Government College",
  "Missionary School",
  "Co-educational School",
  "Boys Only School",
  "Girls Only School",
];

const nigerianStates = [
  "Anambra State",
  "Abia State",
  "Adamawa State",
  "Akwa Ibom State",
  "Bauchi State",
  "Bayelsa State",
  "Benue State",
  "Borno State",
  "Cross River State",
  "Delta State",
  "Ebonyi State",
  "Edo State",
  "Ekiti State",
  "Enugu State",
  "FCT Abuja",
  "Gombe State",
  "Imo State",
  "Jigawa State",
  "Kaduna State",
  "Kano State",
  "Katsina State",
  "Kebbi State",
  "Kogi State",
  "Kwara State",
  "Lagos State",
  "Nasarawa State",
  "Niger State",
  "Ogun State",
  "Ondo State",
  "Osun State",
  "Oyo State",
  "Plateau State",
  "Rivers State",
  "Sokoto State",
  "Taraba State",
  "Yobe State",
  "Zamfara State",
];

const anambraLGAs = [
  "Awka South",
  "Awka North",
  "Onitsha South",
  "Onitsha North",
  "Idemili South",
  "Idemili North",
  "Oyi",
  "Dunukofia",
  "Njikoka",
  "Anaocha",
  "Nnewi South",
  "Nnewi North",
  "Orumba South",
  "Orumba North",
  "Ekwusigo",
  "Ayamelum",
  "Ogbaru",
  "Ihiala",
  "Aguata",
  "Anambra East",
  "Anambra West",
];

const studentRanges = [
  "Less than 100",
  "100 - 300",
  "300 - 500",
  "500 - 1,000",
  "1,000 - 2,000",
  "2,000 - 5,000",
  "More than 5,000",
];

const positionRoles = [
  "School Principal",
  "Vice Principal",
  "ICT Coordinator",
  "Dean of Studies",
  "Head of Department",
  "Guidance Counselor",
  "School Administrator",
  "Other",
];

const benefitCards = [
  {
    icon: GraduationCap,
    title: "Quality Digital Education",
    description:
      "Give your students access to in-demand digital skills and real-world learning.",
    accent: "#0B5CAD",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Connect with industry professionals and experienced educators.",
    accent: "#12B8E8",
  },
  {
    icon: TrendingUp,
    title: "Career Opportunities",
    description:
      "Open doors to internships, partnerships and future job opportunities.",
    accent: "#F7C62F",
  },
  {
    icon: Award,
    title: "Certificate of Completion",
    description:
      "Recognize your students' achievements with an official certificate.",
    accent: "#062B55",
  },
];

const initialFormData: FormData = {
  schoolName: "",
  schoolType: "",
  state: "",
  lga: "",
  schoolAddress: "",
  fullName: "",
  phoneNumber: "",
  email: "",
  positionRole: "",
  numberOfStudents: "",
  schoolWebsite: "",
  whyJoin: "",
  termsAccepted: false,
};

type FormStatus = "idle" | "loading" | "success" | "error";

const SectionHeader = ({
  Icon,
  title,
}: {
  Icon: typeof Building2;
  title: string;
}) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1.5,
      mb: 3,
    }}
  >
    <Box
      sx={{
        width: 36,
        height: 36,
        borderRadius: "10px",
        background:
          "linear-gradient(135deg, rgba(11,92,173,0.12) 0%, rgba(18,184,232,0.10) 100%)",
        border: "1px solid rgba(11,92,173,0.22)",
        color: "#0B5CAD",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon size={18} strokeWidth={2.2} />
    </Box>
    <Typography
      sx={{
        fontWeight: 700,
        fontSize: 15,
        color: "#03264A",
        letterSpacing: "0.01em",
      }}
    >
      {title}
    </Typography>
  </Box>
);

const RequiredLabel = ({ children }: { children: React.ReactNode }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 0.5,
      mb: 1,
    }}
  >
    <Typography
      sx={{
        fontSize: 13.5,
        fontWeight: 600,
        color: "#03264A",
      }}
    >
      {children}
    </Typography>
    <Typography sx={{ color: "#E53E3E", fontSize: 14, fontWeight: 700, lineHeight: 1 }}>
      *
    </Typography>
  </Box>
);

const textFieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    fontSize: "0.92rem",
    background: "#fff",
    transition: "all 0.2s ease",
    "& fieldset": {
      borderColor: "rgba(3,38,74,0.14)",
      borderWidth: "1.5px",
    },
    "&:hover fieldset": {
      borderColor: "rgba(11,92,173,0.45)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#0B5CAD",
      borderWidth: "1.5px",
    },
  },
  "& .MuiInputLabel-root": {
    fontSize: "0.9rem",
    color: "rgba(3,38,74,0.48)",
  },
};

const selectFieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    fontSize: "0.92rem",
    background: "#fff",
    transition: "all 0.2s ease",
    "& fieldset": {
      borderColor: "rgba(3,38,74,0.14)",
      borderWidth: "1.5px",
    },
    "&:hover fieldset": {
      borderColor: "rgba(11,92,173,0.45)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#0B5CAD",
      borderWidth: "1.5px",
    },
    "& .MuiSelect-select": {
      py: 1.6,
    },
  },
  "& .MuiInputLabel-root": {
    fontSize: "0.9rem",
    color: "rgba(3,38,74,0.48)",
    transform: "translate(14px, 16px) scale(1)",
    "&.Mui-focused, &.MuiFormLabel-filled": {
      transform: "translate(14px, -9px) scale(0.75)",
    },
  },
};

export default function RegistrationArea() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const validateField = useCallback(
    (name: string, value: any, allData: FormData): string => {
      switch (name) {
        case "schoolName":
          if (!value.trim()) return "School name is required";
          if (value.trim().length < 3) return "School name is too short";
          return "";
        case "schoolType":
          if (!value) return "Please select school type";
          return "";
        case "state":
          if (!value) return "Please select a state";
          return "";
        case "lga":
          if (!value) return "Please select LGA";
          return "";
        case "schoolAddress":
          if (!value.trim()) return "School address is required";
          if (value.trim().length < 10) return "Please enter a valid address";
          return "";
        case "fullName":
          if (!value.trim()) return "Full name is required";
          if (value.trim().split(" ").length < 2) return "Please enter full name";
          return "";
        case "phoneNumber":
          if (!value.trim()) return "Phone number is required";
          if (!/^[0-9+\-\s()]{8,20}$/.test(value))
            return "Please enter a valid phone number";
          return "";
        case "email":
          if (!value.trim()) return "Email address is required";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
            return "Please enter a valid email address";
          return "";
        case "positionRole":
          if (!value) return "Please select your position";
          return "";
        case "numberOfStudents":
          if (!value) return "Please select number of students";
          return "";
        case "whyJoin":
          if (!value.trim()) return "Please tell us why your school wants to join";
          if (value.trim().length < 20)
            return "Please provide at least 20 characters";
          return "";
        case "termsAccepted":
          if (!value) return "You must accept the terms and conditions";
          return "";
        default:
          return "";
      }
    },
    []
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const newValue = type === "checkbox" ? checked : value;

    const newFormData = { ...formData, [name]: newValue };
    setFormData(newFormData);

    if (touched[name]) {
      const fieldError = validateField(name, newValue, newFormData);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleSelectChange = (
    e: SelectChangeEvent<string>
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;
    const newFormData = { ...formData, [fieldName]: value };
    setFormData(newFormData);

    if (touched[fieldName]) {
      const fieldError = validateField(fieldName, value, newFormData);
      setErrors((prev) => ({ ...prev, [fieldName]: fieldError }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value, formData);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSelectBlur = (name: keyof FormData) => () => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, formData[name], formData);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrors = {};
    const fieldsToValidate: (keyof FormData)[] = [
      "schoolName",
      "schoolType",
      "state",
      "lga",
      "schoolAddress",
      "fullName",
      "phoneNumber",
      "email",
      "positionRole",
      "numberOfStudents",
      "whyJoin",
      "termsAccepted",
    ];

    fieldsToValidate.forEach((field) => {
      const error = validateField(field, formData[field], formData);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    const allTouched: { [k: string]: boolean } = {};
    fieldsToValidate.forEach((f) => (allTouched[f] = true));
    setTouched(allTouched);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
      return;
    }

    setStatus("loading");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1800));
      setStatus("success");
      setFormData(initialFormData);
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="registration-form" style={{ background: "#F4F8FC" }}>
      <SectionContainer sx={{ py: { xs: 9, md: 12, lg: 14 } }}>
        <Reveal>
          <Box sx={{ mb: { xs: 5, md: 7 } }}>
            <Typography
              sx={{
                color: "#0B5CAD",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 800,
                fontSize: { xs: 11, md: 12.5 },
                mb: 1.5,
              }}
            >
              SCHOOL REGISTRATION
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem", lg: "2.8rem" },
                fontWeight: 800,
                color: "#03264A",
                mb: 2,
                lineHeight: 1.15,
              }}
            >
              School Registration Form
            </Typography>
            <Typography
              sx={{
                color: "rgba(3,38,74,0.68)",
                fontSize: { xs: 15, md: 16 },
                lineHeight: 1.7,
                maxWidth: 720,
              }}
            >
              Fill in the details below to register your school for the ABDSC program.
              Once submitted, our team will review your application and get in touch with you.
            </Typography>
          </Box>
        </Reveal>

        <Grid container spacing={{ xs: 4, lg: 5 }}>
          {/* LEFT: FORM */}
          <Grid item xs={12} lg={8}>
            <Reveal>
              <Card
                elevation={0}
                sx={{
                  background: "#fff",
                  borderRadius: 4,
                  border: "1px solid rgba(3,38,74,0.08)",
                  boxShadow: "0 4px 24px rgba(3,38,74,0.06)",
                  overflow: "visible",
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                  {status === "success" && (
                    <Alert
                      icon={<CheckCircle2 size={22} />}
                      severity="success"
                      sx={{
                        mb: 4,
                        borderRadius: 3,
                        py: 1.5,
                        background: "rgba(16,185,129,0.08)",
                        border: "1px solid rgba(16,185,129,0.25)",
                        color: "#065f46",
                        fontWeight: 500,
                        "& .MuiAlert-icon": { color: "#10b981", fontSize: 24 },
                      }}
                    >
                      Registration submitted successfully! Our team will review your
                      application and contact you within 3–5 business days.
                    </Alert>
                  )}

                  {status === "error" && Object.keys(errors).length > 0 && (
                    <Alert
                      icon={<XCircle size={22} />}
                      severity="error"
                      sx={{
                        mb: 4,
                        borderRadius: 3,
                        py: 1.5,
                        background: "rgba(239,68,68,0.06)",
                        border: "1px solid rgba(239,68,68,0.2)",
                        color: "#991b1b",
                        fontWeight: 500,
                        "& .MuiAlert-icon": { color: "#ef4444", fontSize: 24 },
                      }}
                    >
                      Please fix the highlighted fields and try again.
                    </Alert>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    {/* SCHOOL INFORMATION */}
                    <SectionHeader Icon={Building2} title="School Information" />

                    <Grid container spacing={2.5} sx={{ mb: 5 }}>
                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>School Name</RequiredLabel>
                        <TextField
                          name="schoolName"
                          value={formData.schoolName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter your school name"
                          fullWidth
                          error={!!errors.schoolName}
                          helperText={errors.schoolName}
                          sx={{
                            ...textFieldSx,
                            "& .MuiFormHelperText-root": {
                              color: "#E53E3E",
                              mx: 0,
                              mt: 0.75,
                              fontSize: 12.5,
                            },
                          }}
                        />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>School Type</RequiredLabel>
                        <FormControl fullWidth error={!!errors.schoolType}>
                          <InputLabel id="school-type-label">
                            Select school type
                          </InputLabel>
                          <Select
                            labelId="school-type-label"
                            name="schoolType"
                            value={formData.schoolType}
                            onChange={handleSelectChange}
                            onBlur={handleSelectBlur("schoolType")}
                            label="Select school type"
                            sx={{
                              ...selectFieldSx,
                            }}
                          >
                            {schoolTypes.map((t) => (
                              <MenuItem key={t} value={t}>
                                {t}
                              </MenuItem>
                            ))}
                          </Select>
                          {errors.schoolType && (
                            <FormHelperText
                              sx={{ color: "#E53E3E", mx: 0, mt: 0.75, fontSize: 12.5 }}
                            >
                              {errors.schoolType}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>State</RequiredLabel>
                        <FormControl fullWidth error={!!errors.state}>
                          <InputLabel id="state-label">Select state</InputLabel>
                          <Select
                            labelId="state-label"
                            name="state"
                            value={formData.state}
                            onChange={handleSelectChange}
                            onBlur={handleSelectBlur("state")}
                            label="Select state"
                            sx={selectFieldSx}
                          >
                            {nigerianStates.map((s) => (
                              <MenuItem key={s} value={s}>
                                {s}
                              </MenuItem>
                            ))}
                          </Select>
                          {errors.state && (
                            <FormHelperText
                              sx={{ color: "#E53E3E", mx: 0, mt: 0.75, fontSize: 12.5 }}
                            >
                              {errors.state}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>LGA</RequiredLabel>
                        <FormControl fullWidth error={!!errors.lga}>
                          <InputLabel id="lga-label">Select LGA</InputLabel>
                          <Select
                            labelId="lga-label"
                            name="lga"
                            value={formData.lga}
                            onChange={handleSelectChange}
                            onBlur={handleSelectBlur("lga")}
                            label="Select LGA"
                            sx={selectFieldSx}
                          >
                            {anambraLGAs.map((l) => (
                              <MenuItem key={l} value={l}>
                                {l}
                              </MenuItem>
                            ))}
                          </Select>
                          {errors.lga && (
                            <FormHelperText
                              sx={{ color: "#E53E3E", mx: 0, mt: 0.75, fontSize: 12.5 }}
                            >
                              {errors.lga}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12}>
                        <RequiredLabel>School Address</RequiredLabel>
                        <TextField
                          name="schoolAddress"
                          value={formData.schoolAddress}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter full school address"
                          fullWidth
                          multiline
                          rows={2}
                          error={!!errors.schoolAddress}
                          helperText={errors.schoolAddress}
                          sx={{
                            ...textFieldSx,
                            "& .MuiFormHelperText-root": {
                              color: "#E53E3E",
                              mx: 0,
                              mt: 0.75,
                              fontSize: 12.5,
                            },
                          }}
                        />
                      </Grid>
                    </Grid>

                    {/* CONTACT PERSON */}
                    <SectionHeader Icon={UserCircle2} title="Contact Person" />

                    <Grid container spacing={2.5} sx={{ mb: 5 }}>
                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>Full Name</RequiredLabel>
                        <TextField
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter your full name"
                          fullWidth
                          error={!!errors.fullName}
                          helperText={errors.fullName}
                          sx={{
                            ...textFieldSx,
                            "& .MuiFormHelperText-root": {
                              color: "#E53E3E",
                              mx: 0,
                              mt: 0.75,
                              fontSize: 12.5,
                            },
                          }}
                        />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>Phone Number</RequiredLabel>
                        <FormControl fullWidth error={!!errors.phoneNumber}>
                          <OutlinedInput
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Phone number"
                            startAdornment={
                              <InputAdornment
                                position="start"
                                sx={{
                                  color: "#03264A",
                                  fontWeight: 500,
                                  fontSize: "0.92rem",
                                  mr: 0.5,
                                }}
                              >
                                +234
                              </InputAdornment>
                            }
                            sx={{
                              ...selectFieldSx,
                              borderRadius: 2.5,
                            }}
                          />
                          {errors.phoneNumber && (
                            <FormHelperText
                              sx={{ color: "#E53E3E", mx: 0, mt: 0.75, fontSize: 12.5 }}
                            >
                              {errors.phoneNumber}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>Email Address</RequiredLabel>
                        <TextField
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter your email address"
                          fullWidth
                          error={!!errors.email}
                          helperText={errors.email}
                          sx={{
                            ...textFieldSx,
                            "& .MuiFormHelperText-root": {
                              color: "#E53E3E",
                              mx: 0,
                              mt: 0.75,
                              fontSize: 12.5,
                            },
                          }}
                        />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>Position/Role</RequiredLabel>
                        <FormControl fullWidth error={!!errors.positionRole}>
                          <InputLabel id="position-label">
                            Select your position
                          </InputLabel>
                          <Select
                            labelId="position-label"
                            name="positionRole"
                            value={formData.positionRole}
                            onChange={handleSelectChange}
                            onBlur={handleSelectBlur("positionRole")}
                            label="Select your position"
                            sx={selectFieldSx}
                          >
                            {positionRoles.map((p) => (
                              <MenuItem key={p} value={p}>
                                {p}
                              </MenuItem>
                            ))}
                          </Select>
                          {errors.positionRole && (
                            <FormHelperText
                              sx={{ color: "#E53E3E", mx: 0, mt: 0.75, fontSize: 12.5 }}
                            >
                              {errors.positionRole}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>
                    </Grid>

                    {/* ADDITIONAL INFORMATION */}
                    <SectionHeader Icon={FileText} title="Additional Information" />

                    <Grid container spacing={2.5} sx={{ mb: 4 }}>
                      <Grid item xs={12} sm={6}>
                        <RequiredLabel>Number of Students</RequiredLabel>
                        <FormControl fullWidth error={!!errors.numberOfStudents}>
                          <InputLabel id="students-label">
                            Select number of students
                          </InputLabel>
                          <Select
                            labelId="students-label"
                            name="numberOfStudents"
                            value={formData.numberOfStudents}
                            onChange={handleSelectChange}
                            onBlur={handleSelectBlur("numberOfStudents")}
                            label="Select number of students"
                            sx={selectFieldSx}
                          >
                            {studentRanges.map((r) => (
                              <MenuItem key={r} value={r}>
                                {r}
                              </MenuItem>
                            ))}
                          </Select>
                          {errors.numberOfStudents && (
                            <FormHelperText
                              sx={{ color: "#E53E3E", mx: 0, mt: 0.75, fontSize: 12.5 }}
                            >
                              {errors.numberOfStudents}
                            </FormHelperText>
                          )}
                        </FormControl>
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                            mb: 1,
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: 13.5,
                              fontWeight: 600,
                              color: "#03264A",
                            }}
                          >
                            School Website
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: 12.5,
                              color: "rgba(3,38,74,0.45)",
                              fontWeight: 500,
                            }}
                          >
                            (Optional)
                          </Typography>
                        </Box>
                        <TextField
                          name="schoolWebsite"
                          value={formData.schoolWebsite}
                          onChange={handleChange}
                          placeholder="e.g. https://www.yourschool.edu.ng"
                          fullWidth
                          sx={textFieldSx}
                        />
                      </Grid>

                      <Grid item xs={12}>
                        <RequiredLabel>
                          Why does your school want to join ABDSC?
                        </RequiredLabel>
                        <TextField
                          name="whyJoin"
                          value={formData.whyJoin}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Tell us how your school will benefit from this program..."
                          fullWidth
                          multiline
                          rows={4}
                          error={!!errors.whyJoin}
                          helperText={errors.whyJoin}
                          sx={{
                            ...textFieldSx,
                            "& .MuiFormHelperText-root": {
                              color: "#E53E3E",
                              mx: 0,
                              mt: 0.75,
                              fontSize: 12.5,
                            },
                          }}
                        />
                      </Grid>
                    </Grid>

                    {/* TERMS & CONDITIONS */}
                    <Box sx={{ mb: 4 }}>
                      <FormControl error={!!errors.termsAccepted}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              name="termsAccepted"
                              checked={formData.termsAccepted}
                              onChange={handleChange}
                              sx={{
                                color: "rgba(3,38,74,0.4)",
                                "&.Mui-checked": {
                                  color: "#0B5CAD",
                                },
                              }}
                            />
                          }
                          label={
                            <Typography
                              sx={{
                                fontSize: 14,
                                color: "#03264A",
                                lineHeight: 1.5,
                              }}
                            >
                              I agree to the{" "}
                              <MuiLink
                                href="#"
                                underline="always"
                                sx={{
                                  color: "#0B5CAD",
                                  fontWeight: 600,
                                  "&:hover": { color: "#03264A" },
                                }}
                              >
                                Terms and Conditions
                              </MuiLink>{" "}
                              and{" "}
                              <MuiLink
                                href="#"
                                underline="always"
                                sx={{
                                  color: "#0B5CAD",
                                  fontWeight: 600,
                                  "&:hover": { color: "#03264A" },
                                }}
                              >
                                Privacy Policy
                              </MuiLink>
                            </Typography>
                          }
                        />
                        {errors.termsAccepted && (
                          <FormHelperText
                            sx={{ color: "#E53E3E", ml: 4.5, fontSize: 12.5 }}
                          >
                            {errors.termsAccepted}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Box>

                    {/* SUBMIT BUTTON */}
                    <PrimaryButton
                      type="submit"
                      fullWidth
                      showArrow
                      disabled={status === "loading"}
                      startIcon={
                        status === "loading" ? (
                          <CircularProgress
                            size={20}
                            thickness={5}
                            sx={{ color: "#03264A", mr: 1 }}
                          />
                        ) : (
                          <Send size={18} />
                        )
                      }
                      sx={{
                        py: 2,
                        fontSize: "1.02rem",
                        fontWeight: 800,
                        borderRadius: 3,
                        "&.Mui-disabled": {
                          bgcolor: "rgba(247,198,47,0.6)",
                          color: "#03264A",
                        },
                      }}
                    >
                      {status === "loading"
                        ? "Submitting..."
                        : "Submit Registration"}
                    </PrimaryButton>
                  </form>
                </CardContent>
              </Card>
            </Reveal>
          </Grid>

          {/* RIGHT: SIDEBAR */}
          <Grid item xs={12} lg={4}>
            <Reveal delay={0.1}>
              <Stack spacing={3} sx={{ position: "sticky", top: 100 }}>
                {/* SIDEBAR IMAGE */}
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: 3.5,
                    overflow: "hidden",
                    border: "1px solid rgba(3,38,74,0.08)",
                    boxShadow: "0 8px 32px rgba(3,38,74,0.12)",
                  }}
                >
                  <Box
                    component="img"
                    src={registerSidebarImage}
                    alt="Nigerian secondary school student"
                    sx={{
                      width: "100%",
                      height: 240,
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(135deg, rgba(3,38,74,0) 30%, rgba(3,38,74,0.72) 100%)",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 20,
                      right: 20,
                      left: 20,
                      textAlign: "right",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 22,
                        lineHeight: 1.25,
                        color: "#fff",
                        fontStyle: "italic",
                        textShadow: "0 6px 20px rgba(3,38,74,0.6)",
                      }}
                    >
                      Great Schools
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 22,
                        lineHeight: 1.25,
                        color: "#fff",
                        fontStyle: "italic",
                        textShadow: "0 6px 20px rgba(3,38,74,0.6)",
                      }}
                    >
                      Build
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 22,
                        lineHeight: 1.25,
                        color: "#F7C62F",
                        fontStyle: "italic",
                        letterSpacing: "0.01em",
                        textShadow: "0 6px 20px rgba(3,38,74,0.6)",
                        "&::after": {
                          content: '""',
                          display: "block",
                          width: 110,
                          ml: "auto",
                          height: 3,
                          bgcolor: "#F7C62F",
                          borderRadius: 2,
                          mt: 0.5,
                          transform: "skewX(-8deg)",
                        },
                      }}
                    >
                      Great Futures
                    </Typography>
                  </Box>
                </Box>

                {/* WHY REGISTER */}
                <Box id="benefits">
                  <Typography
                    sx={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: "#03264A",
                      mb: 2.5,
                    }}
                  >
                    Why Register Your School?
                  </Typography>
                  <Stack spacing={2}>
                    {benefitCards.map((b, idx) => (
                      <Reveal key={b.title} delay={0.06 * idx}>
                        <Box
                          sx={{
                            background: "#fff",
                            borderRadius: 3,
                            p: 2.5,
                            border: "1px solid rgba(3,38,74,0.08)",
                            display: "flex",
                            gap: 2,
                            alignItems: "flex-start",
                            transition: "all 0.25s ease",
                            "&:hover": {
                              transform: "translateY(-3px)",
                              borderColor: "rgba(11,92,173,0.22)",
                              boxShadow:
                                "0 12px 32px rgba(3,38,74,0.08)",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: "11px",
                              background: `${b.accent}14`,
                              border: `1px solid ${b.accent}22`,
                              color: b.accent,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <b.icon size={20} strokeWidth={2.2} />
                          </Box>
                          <Box>
                            <Typography
                              sx={{
                                fontSize: 14,
                                fontWeight: 700,
                                color: "#03264A",
                                mb: 0.5,
                              }}
                            >
                              {b.title}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: 13,
                                color: "rgba(3,38,74,0.65)",
                                lineHeight: 1.55,
                              }}
                            >
                              {b.description}
                            </Typography>
                          </Box>
                        </Box>
                      </Reveal>
                    ))}
                  </Stack>
                </Box>

                {/* NEED HELP */}
                <Reveal delay={0.3}>
                  <Box
                    sx={{
                      background:
                        "linear-gradient(135deg, rgba(18,184,232,0.08) 0%, rgba(11,92,173,0.06) 100%)",
                      borderRadius: 3.5,
                      p: 3,
                      border: "1px solid rgba(18,184,232,0.2)",
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "12px",
                        background: "rgba(11,92,173,0.10)",
                        border: "1px solid rgba(11,92,173,0.22)",
                        color: "#0B5CAD",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <Headphones size={20} strokeWidth={2.2} />
                    </Box>
                    <Typography
                      sx={{
                        fontSize: 16,
                        fontWeight: 800,
                        color: "#03264A",
                        mb: 1,
                      }}
                    >
                      Need Help?
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 14,
                        color: "rgba(3,38,74,0.68)",
                        lineHeight: 1.6,
                        mb: 2.5,
                      }}
                    >
                      Our support team is ready to assist you with your
                      registration or any inquiries.
                    </Typography>
                    <SecondaryButton
                      size="small"
                      fullWidth
                      showArrow
                      href="mailto:info@abdsc.ng"
                      sx={{
                        py: 1.2,
                        fontSize: 14,
                        fontWeight: 700,
                        borderRadius: 2.5,
                        borderColor: "#0B5CAD",
                        color: "#0B5CAD",
                        "&:hover": {
                          bgcolor: "#0B5CAD",
                          color: "#fff",
                          borderColor: "#0B5CAD",
                        },
                        "& .MuiButton-endIcon": { ml: 0.25 },
                      }}
                      endIcon={<ArrowRight size={16} />}
                    >
                      Contact Support
                    </SecondaryButton>
                  </Box>
                </Reveal>
              </Stack>
            </Reveal>
          </Grid>
        </Grid>
      </SectionContainer>
    </section>
  );
}
