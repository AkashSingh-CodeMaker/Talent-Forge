"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  FolderOpen,
  GitBranch,
  GraduationCap,
  Languages,
  Layers,
  Mic,
  Star,
  Target,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UserAvatar } from "@/components/shared/user-avatar";
import { formatDate } from "@/lib/format";
import type { FreelancerProfile } from "@/types";
import { ProfileSection } from "./profile-section";

const achievementIcons: Record<string, LucideIcon> = {
  Trophy,
  Target,
  GitBranch,
  Mic,
  Award,
};

interface ProfileContentProps {
  profile: FreelancerProfile;
}

export function ProfileContent({ profile }: ProfileContentProps) {
  return (
    <div className="space-y-6">
      {/* Professional Summary */}
      <ProfileSection title="Professional Summary" icon={BookOpen} id="summary">
        <p className="whitespace-pre-line text-body-md leading-relaxed text-foreground/90">
          {profile.summary}
        </p>
      </ProfileSection>

      {/* Skills */}
      <ProfileSection
        title="Skills & Expertise"
        description={`${profile.skills.length} verified skills`}
        icon={Layers}
        id="skills"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border-subtle bg-surface/50 p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-body-sm font-medium">{skill.name}</span>
                <span className="text-body-xs text-muted-foreground">
                  {skill.yearsOfExperience} yrs
                </span>
              </div>
              <Progress value={skill.level} className="h-2" />
              <p className="mt-1 text-right text-caption text-muted-foreground">
                {skill.level}% proficiency
              </p>
            </motion.div>
          ))}
        </div>
      </ProfileSection>

      {/* Experience Timeline */}
      <ProfileSection
        title="Experience"
        description={`${profile.experience.length} positions`}
        icon={Briefcase}
        id="experience"
      >
        <div className="relative space-y-0">
          {profile.experience.map((exp, i) => (
            <div key={exp.id} className="relative flex gap-4 pb-8 last:pb-0">
              {i < profile.experience.length - 1 && (
                <div className="absolute left-[19px] top-10 h-[calc(100%-2rem)] w-px bg-border-subtle" />
              )}
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-purple-500/30 bg-brand-subtle">
                <Briefcase className="h-4 w-4 text-brand-purple-400" />
              </div>
              <div className="min-w-0 flex-1 pt-1">
                <h3 className="text-heading-sm">{exp.role}</h3>
                <p className="text-body-sm font-medium text-brand-purple-400">
                  {exp.company}
                </p>
                <p className="text-body-xs text-muted-foreground">
                  {formatDate(exp.startDate)} —{" "}
                  {exp.endDate ? formatDate(exp.endDate) : "Present"}
                </p>
                <p className="mt-2 text-body-sm text-muted-foreground">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ProfileSection>

      {/* Portfolio */}
      {profile.portfolio.length > 0 && (
        <ProfileSection
          title="Portfolio"
          description="Selected work samples"
          icon={FolderOpen}
          id="portfolio"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.portfolio.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-xl border border-border-subtle transition-normal hover:border-brand-purple-500/30 hover-lift"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-normal group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-caption text-muted-foreground">
                    {item.year}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-heading-sm group-hover:text-brand-purple-400 transition-colors">
                      {item.title}
                    </h3>
                    {item.url && (
                      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-body-sm text-muted-foreground">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-caption">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ProfileSection>
      )}

      {/* Case Studies */}
      {profile.caseStudies.length > 0 && (
        <ProfileSection
          title="Case Studies"
          description="In-depth project breakdowns"
          icon={Target}
          id="case-studies"
        >
          <div className="space-y-6">
            {profile.caseStudies.map((study) => (
              <div
                key={study.id}
                className="rounded-xl border border-border-subtle bg-surface/30 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-heading-sm">{study.title}</h3>
                    <p className="text-body-sm text-brand-purple-400">
                      {study.client} · {study.industry}
                    </p>
                  </div>
                  <Badge variant="outline">{study.duration}</Badge>
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <div>
                    <p className="text-label text-muted-foreground">Challenge</p>
                    <p className="mt-1 text-body-sm">{study.challenge}</p>
                  </div>
                  <div>
                    <p className="text-label text-muted-foreground">Solution</p>
                    <p className="mt-1 text-body-sm">{study.solution}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {study.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg bg-brand-subtle px-4 py-2 text-center"
                    >
                      <p className="text-heading-sm font-bold text-gradient-brand">
                        {m.value}
                      </p>
                      <p className="text-caption text-muted-foreground">{m.label}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-4 space-y-1">
                  {study.results.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-body-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                      {r}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1">
                  {study.technologies.map((t) => (
                    <Badge key={t} variant="secondary" className="text-caption">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ProfileSection>
      )}

      {/* Certifications */}
      {profile.certifications.length > 0 && (
        <ProfileSection
          title="Certifications"
          icon={Award}
          id="certifications"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex gap-3 rounded-xl border border-border-subtle p-4"
              >
                {cert.logo && (
                  <img
                    src={cert.logo}
                    alt={cert.issuer}
                    className="h-10 w-10 shrink-0 rounded-lg"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="truncate text-body-sm font-medium">{cert.name}</h3>
                  <p className="text-body-xs text-muted-foreground">{cert.issuer}</p>
                  <p className="mt-1 text-caption text-muted-foreground">
                    Issued {formatDate(cert.issuedDate)}
                  </p>
                  {cert.credentialId && (
                    <p className="text-caption text-muted-foreground">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ProfileSection>
      )}

      {/* Reviews */}
      {profile.reviews.length > 0 && (
        <ProfileSection
          title="Client Reviews"
          description={`${profile.reviewCount} total reviews · ${profile.rating} avg`}
          icon={Star}
          id="reviews"
        >
          <div className="space-y-4">
            {profile.reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl border border-border-subtle p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <UserAvatar name={review.clientName} size="md" />
                    <div>
                      <p className="text-body-sm font-medium">{review.clientName}</p>
                      <p className="text-body-xs text-muted-foreground">
                        {review.clientRole} · {review.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-body-md">&ldquo;{review.comment}&rdquo;</p>
                <div className="mt-3 flex items-center justify-between text-body-xs text-muted-foreground">
                  <span>{review.projectTitle}</span>
                  <span>{formatDate(review.date)}</span>
                </div>
              </div>
            ))}
          </div>
        </ProfileSection>
      )}

      {/* Achievements */}
      {profile.achievements.length > 0 && (
        <ProfileSection title="Achievements" icon={Trophy} id="achievements">
          <div className="grid gap-3 sm:grid-cols-2">
            {profile.achievements.map((ach) => {
              const Icon = achievementIcons[ach.icon] ?? Award;
              return (
                <div
                  key={ach.id}
                  className="flex items-start gap-3 rounded-xl bg-brand-subtle/50 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gradient">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-body-sm font-medium">{ach.title}</h3>
                    <p className="text-body-xs text-muted-foreground">
                      {ach.description}
                    </p>
                    <p className="mt-1 text-caption text-muted-foreground">
                      {formatDate(ach.date)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ProfileSection>
      )}

      {/* Languages */}
      <ProfileSection title="Languages" icon={Languages} id="languages">
        <div className="flex flex-wrap gap-3">
          {profile.languageProficiency.map((lang) => (
            <div
              key={lang.language}
              className="rounded-xl border border-border-subtle px-4 py-3"
            >
              <p className="text-body-sm font-medium">{lang.language}</p>
              <p className="text-caption capitalize text-muted-foreground">
                {lang.level}
              </p>
            </div>
          ))}
        </div>
      </ProfileSection>

      {/* Education */}
      {profile.education.length > 0 && (
        <ProfileSection title="Education" icon={GraduationCap} id="education">
          <div className="space-y-4">
            {profile.education.map((edu) => (
              <div
                key={edu.id}
                className="flex gap-4 rounded-xl border border-border-subtle p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-subtle">
                  <GraduationCap className="h-6 w-6 text-brand-purple-400" />
                </div>
                <div>
                  <h3 className="text-heading-sm">{edu.institution}</h3>
                  <p className="text-body-sm text-brand-purple-400">
                    {edu.degree} in {edu.field}
                  </p>
                  <p className="text-body-xs text-muted-foreground">
                    {edu.startYear} — {edu.endYear}
                  </p>
                  {edu.description && (
                    <p className="mt-2 text-body-sm text-muted-foreground">
                      {edu.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ProfileSection>
      )}

      {/* Mobile Hire CTA */}
      <div className="glass-card elevation-glow-brand p-6 lg:hidden">
        <h3 className="text-heading-sm">Interested in working together?</h3>
        <p className="mt-1 text-body-sm text-muted-foreground">
          Get started with a free intro call
        </p>
        <div className="mt-4 flex gap-3">
          <Button className="flex-1" size="lg">
            Hire {profile.firstName}
          </Button>
          <Button variant="outline" className="flex-1 glass">
            Message
          </Button>
        </div>
      </div>
    </div>
  );
}
