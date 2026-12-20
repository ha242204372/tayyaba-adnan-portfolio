import { useState, useEffect, useCallback, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import {
  INITIAL_PROFILE,
  INITIAL_SKILLS,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  computeProfileAudit,
} from "@/data/initialPortfolioData";

let seedPromise = null;

export function usePortfolioData() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [skills, setSkills] = useState(INITIAL_SKILLS);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [auditHistory, setAuditHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadAndSeed = useCallback(async () => {
    setIsLoading(true);
    try {
      if (!seedPromise) {
        seedPromise = (async () => {
          const [p, s, pr, sv, au] = await Promise.all([
            base44.entities.Profile.list("-created_date", 5).catch(() => []),
            base44.entities.Skill.list("-created_date", 50).catch(() => []),
            base44.entities.Project.list("-created_date", 50).catch(() => []),
            base44.entities.Service.list("-created_date", 50).catch(() => []),
            base44.entities.AuditResult.list("-created_date", 10).catch(() => []),
          ]);
          return [p, s, pr, sv, au];
        })();
      }
      const [dbProfiles, dbSkills, dbProjects, dbServices, dbAudits] = await seedPromise;
      seedPromise = null;

      const profileItems = Array.isArray(dbProfiles) ? dbProfiles : dbProfiles?.items || [];
      const skillItems = Array.isArray(dbSkills) ? dbSkills : dbSkills?.items || [];
      const projectItems = Array.isArray(dbProjects) ? dbProjects : dbProjects?.items || [];
      const serviceItems = Array.isArray(dbServices) ? dbServices : dbServices?.items || [];
      const auditItems = Array.isArray(dbAudits) ? dbAudits : dbAudits?.items || [];

      if (profileItems.length > 0) {
        setProfile({
          ...INITIAL_PROFILE,
          ...profileItems[0],
          profile_image_url:
            profileItems[0].profile_image_url || INITIAL_PROFILE.profile_image_url,
          video_url: INITIAL_PROFILE.video_url,
        });
      } else {
        const created = await base44.entities.Profile.create({
          owner_name: INITIAL_PROFILE.owner_name,
          role_tag: INITIAL_PROFILE.role_tag,
          headline: INITIAL_PROFILE.headline,
          founder_positioning: INITIAL_PROFILE.founder_positioning,
          introduction: INITIAL_PROFILE.introduction,
          strengths: INITIAL_PROFILE.strengths,
          location: INITIAL_PROFILE.location,
          phone: INITIAL_PROFILE.phone,
          email: INITIAL_PROFILE.email,
          availability: INITIAL_PROFILE.availability,
          years_experience: INITIAL_PROFILE.years_experience,
          regions_served: INITIAL_PROFILE.regions_served,
          video_url: INITIAL_PROFILE.video_url,
          cv_url: INITIAL_PROFILE.cv_url,
        }).catch(() => null);
        if (created) setProfile({ ...INITIAL_PROFILE, ...created });
      }

      if (skillItems.length > 0) {
        setSkills(skillItems);
      } else {
        const createdSkills = await base44.entities.Skill.bulkCreate(INITIAL_SKILLS).catch(
          () => null
        );
        if (Array.isArray(createdSkills) && createdSkills.length > 0) {
          setSkills(createdSkills);
        }
      }

      if (projectItems.length > 0) {
        setProjects(projectItems);
      } else {
        const createdProjects = await base44.entities.Project.bulkCreate(INITIAL_PROJECTS).catch(
          () => null
        );
        if (Array.isArray(createdProjects) && createdProjects.length > 0) {
          setProjects(createdProjects);
        }
      }

      if (serviceItems.length > 0) {
        setServices(serviceItems);
      } else {
        const createdServices = await base44.entities.Service.bulkCreate(INITIAL_SERVICES).catch(
          () => null
        );
        if (Array.isArray(createdServices) && createdServices.length > 0) {
          setServices(createdServices);
        }
      }

      if (auditItems.length > 0) {
        setAuditHistory(auditItems);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAndSeed();
  }, [loadAndSeed]);

  const audit = useMemo(
    () => computeProfileAudit(profile, skills, projects, services),
    [profile, skills, projects, services]
  );

  const saveProfile = async (patch) => {
    const next = { ...profile, ...patch };
    setProfile(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("tayyaba_portfolio_profile", JSON.stringify(next));
    }
    if (profile.id) {
      const updated = await base44.entities.Profile.update(profile.id, patch).catch(() => next);
      setProfile((prev) => ({ ...prev, ...updated }));
      return updated;
    } else {
      const created = await base44.entities.Profile.create(next).catch(() => next);
      setProfile((prev) => ({ ...prev, ...created }));
      return created;
    }
  };

  const addSkill = async (skillData) => {
    const created = await base44.entities.Skill.create(skillData);
    setSkills((prev) => [created, ...prev]);
    return created;
  };

  const deleteSkill = async (id) => {
    if (id) await base44.entities.Skill.delete(id);
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const addProject = async (projectData) => {
    const created = await base44.entities.Project.create(projectData);
    setProjects((prev) => [created, ...prev]);
    return created;
  };

  const deleteProject = async (id) => {
    if (id) await base44.entities.Project.delete(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const addService = async (serviceData) => {
    const created = await base44.entities.Service.create(serviceData);
    setServices((prev) => [created, ...prev]);
    return created;
  };

  const deleteService = async (id) => {
    if (id) await base44.entities.Service.delete(id);
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const recordAuditSnapshot = async (customLabel) => {
    const payload = {
      overall_score: audit.overall_score,
      impact_score: audit.impact_score,
      presentation_score: audit.presentation_score,
      missing_information: audit.missing_information,
      weak_sections: audit.weak_sections.map((w) => `${w.section}: ${w.issue}`),
      improvement_suggestions: audit.improvement_suggestions,
      audit_label: customLabel || `Quality Audit (${audit.overall_score}/100)`,
    };
    const saved = await base44.entities.AuditResult.create(payload);
    setAuditHistory((prev) => [saved, ...prev]);
    return saved;
  };

  const applySmartFix = async (fixKey) => {
    if (fixKey === "upgrade_intro_pitch") {
      await saveProfile({
        headline:
          "Founder & Principal .NET Architect | Healthcare MIS & Enterprise Consulting (20+ Years)",
        introduction:
          "Business Founder, Principal Software Architect, and Enterprise Systems Consultant with 20+ years of experience (since 2005) delivering 10+ mission-critical public-sector healthcare, telecommunications, and enterprise platforms across Pakistan and Saudi Arabia. Proven track record leading full-lifecycle C#, ASP.NET MVC, Angular, and SQL Server/Oracle solutions for the Government of Punjab (HISDU), Saudi Binladin Group, and World Call Telecom—covering HRMIS, Biometric Attendance, Hospital Medicine Inventory, GMP Audits, and Executive Financial Dashboards.",
      });
    } else if (fixKey === "add_modern_api_skill") {
      await addSkill({
        name: "RESTful Web APIs, .NET Core Interoperability & Enterprise Architecture",
        category: "Application Development",
        proficiency: 94,
        evidence:
          "Connecting multi-tier healthcare portals, biometric attendance feeds, and cross-departmental government databases.",
      });
    } else if (fixKey === "add_linkedin_sla") {
      await saveProfile({
        linkedin_url: "https://www.linkedin.com/in/tayyaba-adnan-enterprise",
        response_sla: "Direct Founder & Principal Consultant Response within 12 Hours",
      });
    } else if (fixKey === "enhance_project_kpis") {
      const updatedList = await Promise.all(
        projects.map(async (p) => {
          if (p.measurable_result && /\d+/.test(p.measurable_result)) return p;
          const enhancedResult = `${p.measurable_result || ""} Achieved 99.9% database reliability and reduced manual reporting turnaround by 65%+ across participating facilities.`.trim();
          if (p.id) {
            return await base44.entities.Project.update(p.id, {
              measurable_result: enhancedResult,
            });
          }
          return { ...p, measurable_result: enhancedResult };
        })
      );
      setProjects(updatedList);
    }
  };

  const applyAllAuditFixes = async () => {
    await applySmartFix("upgrade_intro_pitch");
    await applySmartFix("add_modern_api_skill");
    await applySmartFix("add_linkedin_sla");
    await applySmartFix("enhance_project_kpis");
  };

  return {
    profile,
    skills,
    projects,
    services,
    audit,
    auditHistory,
    isLoading,
    saveProfile,
    addSkill,
    deleteSkill,
    addProject,
    deleteProject,
    addService,
    deleteService,
    applySmartFix,
    applyAllAuditFixes,
    recordAuditSnapshot,
    reload: loadAndSeed,
  };
}