import { Routes, Route } from "react-router-dom";
import PublicLayout from "../components/layout/guest/PageContainer";
import Home from "../pages/public-pages/Home";
import Login from "../pages/public-pages/Login";
import Contact from "../pages/public-pages/Contact";
import About from "../pages/public-pages/About";
import Projects from "../pages/public-pages/project/Projects";
import ProjectDetail from "../pages/public-pages/project/ProjectDetail";
import Blogs from "../pages/public-pages/blog/Blogs";
import BlogDetail from "../pages/public-pages/blog/BlogDetail";

import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../components/layout/auth/PageContainer";
import Profile from "../pages/dashboard-pages/Profile";
import Dashboard from "../pages/dashboard-pages/dashboard/Dashboard";
import Taxonomy from "../pages/dashboard-pages/taxonomy/Taxonomy";
// import Tags from "../pages/dashboard-pages/taxonomy/tag/tags";
import TagForm from "../pages/dashboard-pages/taxonomy/tag/TagForm";
// import Categories from "../pages/dashboard-pages/taxonomy/sections/CategoryTable";
import CategoryForm from "../pages/dashboard-pages/taxonomy/category/CategoryForm";
import Skills from "../pages/dashboard-pages/skills/Skills";
import SkillForm from "../pages/dashboard-pages/skills/SkillForm";
import ProjectsDashboard from "../pages/dashboard-pages/projects/Projects";
import ProjectFormDashboard from "../pages/dashboard-pages/projects/ProjectForm";
import Posts from "../pages/dashboard-pages/posts/Posts";
import PostForm from "../pages/dashboard-pages/posts/PostForm";
import ContactInbox from "../pages/dashboard-pages/messages/ContactInbox";
import Experiences from "../pages/dashboard-pages/experience/Experiences";
import ExperienceForm from "../pages/dashboard-pages/experience/ExperienceForm";
import EducationList from "../pages/dashboard-pages/education/EducationList";
import EducationForm from "../pages/dashboard-pages/education/EducationForm";
import ModerationQueue from "../pages/dashboard-pages/comments/ModerationQueue";

import AdminLoginLayout from "../components/layout/admin-login/PageContainer";

export default function AppRoutes() {
  return (
    <Routes>
      {/* UNPROTECTED/GUEST ROUTES GROUP */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="contact" element={<Contact />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/:slug" element={<BlogDetail />} />
      </Route>

      {/* Admin Login Group */}
      <Route path="/" element={<AdminLoginLayout />}>
        <Route path="login" element={<Login />} />
      </Route>

      {/* PROTECTED/DASHBOARD ROUTES GROUP */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          {/* Taxonomy */}
          <Route path="taxonomy/">
            <Route index element={<Taxonomy />} />
            {/* <Route path="tags" element={<Tags />} /> */}
            <Route path="tag/new" element={<TagForm />} />
            <Route path="tag/:slug/edit" element={<TagForm />} />
            {/* <Route path="categories" element={<Categories />} /> */}
            <Route path="category/new" element={<CategoryForm />} />
            <Route path="category/:slug/edit" element={<CategoryForm />} />
          </Route>
          <Route path="skills" element={<Skills />} />
          <Route path="skill/new" element={<SkillForm />} />
          <Route path="skill/:slug/edit" element={<SkillForm />} />
          <Route path="projects" element={<ProjectsDashboard />} />
          <Route path="project/new" element={<ProjectFormDashboard />} />
          <Route path="project/:slug/edit" element={<ProjectFormDashboard />} />
          <Route path="posts" element={<Posts />} />
          <Route path="post/new" element={<PostForm />} />
          <Route path="post/:slug/edit" element={<PostForm />} />
          <Route path="contact-inbox" element={<ContactInbox />} />
          <Route path="experiences" element={<Experiences />} />
          <Route path="experience/new" element={<ExperienceForm />} />
          <Route path="experience/:id/edit" element={<ExperienceForm />} />
          <Route path="education" element={<EducationList />} />
          <Route path="education/new" element={<EducationForm />} />
          <Route path="education/:id/edit" element={<EducationForm />} />
          <Route
            path="comment/moderation-queue"
            element={<ModerationQueue />}
          />
        </Route>
      </Route>
    </Routes>
  );
}
